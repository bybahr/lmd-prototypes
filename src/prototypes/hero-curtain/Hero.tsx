import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import Sketch, { GRID, SCREEN, VIEWBOX, box } from './Sketch'
import { copy, type Lang } from './copy'

/*
 * Approach D, "The Curtain", with a tiled screen.
 * Three stacked layers share one stage box:
 *   A. sheet: paper + the navy line drawing of the Leyard M135 (Sketch.tsx),
 *      its screen drawn as a grid of tiles
 *   B. product: flat brand grey + the real M135 (cut out of
 *      /shared/leyardme/product-m135.webp) with the client's intro video in its screen,
 *      clipped below the stepped curtain line
 *   C. cover: a second copy of the sheet, clipped to the screen tiles that are
 *      below the line but not yet revealed
 * So the stand and frame follow the line smoothly, while the screen turns real
 * tile by tile: once the line has passed a tile, its drawing slips up and away.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.7 + t * 0.3
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const TILE_MS = 320

function useMedia(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

/** Flat from the near edge, a soft step down past the middle, flat to the far edge. */
function geometry(W: number, H: number, mobile: boolean) {
  const xs = W * (mobile ? 0.5 : 0.57)
  const sw = mobile ? Math.max(90, W * 0.22) : Math.min(260, Math.max(150, W * 0.13))
  const D = mobile ? Math.max(40, H * 0.06) : Math.min(120, Math.max(60, H * 0.1))
  return { xs, sw, D }
}

const N = GRID.cols * GRID.rows

export default function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const rtl = lang === 'ar'
  const mobile = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const coverRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const lineSvgRef = useRef<SVGSVGElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const [step, setStep] = useState(reduced ? 2 : 0)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    const scene = sceneRef.current
    const cover = coverRef.current
    const stage = stageRef.current
    if (!section || !sticky || !scene || !cover || !stage) return

    // per-tile reveal progress: 0 = drawing, 1 = real
    const rev = new Float32Array(N).fill(reduced ? 1 : 0)
    let raf = 0
    let prev = 0

    const tick = (now: number) => {
      raf = 0
      const dt = prev ? Math.min(64, now - prev) : 16
      prev = now
      const W = sticky.clientWidth
      const H = sticky.clientHeight
      const rect = section.getBoundingClientRect()
      const p = reduced ? 1 : clamp(-rect.top / Math.max(1, rect.height - H))
      const origin = sticky.getBoundingClientRect()
      const st = stage.getBoundingClientRect()

      const { xs, sw, D } = geometry(W, H, mobile)
      const start = H - (mobile ? 18 : 28)
      // Desktop: the lower run travels past the top. Phone: it stops just above the product.
      const end = mobile ? st.top - origin.top - 24 : -6
      const yR = start + (end - start) * ease(clamp((p - 0.02) / 0.86))
      const yL = yR - D
      const X = (x: number) => (rtl ? W - x : x)
      const k = sw / 2
      const edge = `M ${X(-4)} ${yL} L ${X(xs)} ${yL} C ${X(xs + k)} ${yL} ${X(xs + sw - k)} ${yR} ${X(xs + sw)} ${yR} L ${X(W + 4)} ${yR}`
      lineRef.current?.setAttribute('d', edge)
      if (lineSvgRef.current) lineSvgRef.current.style.opacity = p > 0.92 ? '0' : '1'

      const yAt = (x: number) => {
        const u = rtl ? W - x : x
        if (u <= xs) return yL
        if (u >= xs + sw) return yR
        const s = (u - xs) / sw
        return yL + D * s * s * (3 - 2 * s)
      }

      // Screen tiles in sticky coordinates
      const sx = (st.width / VIEWBOX.w)
      const sy = (st.height / VIEWBOX.h)
      const left0 = st.left - origin.left + (SCREEN.x - VIEWBOX.x) * sx
      const top0 = st.top - origin.top + (SCREEN.y - VIEWBOX.y) * sy
      const tw = (SCREEN.w / GRID.cols) * sx
      const th = (SCREEN.h / GRID.rows) * sy

      // The product layer shows everything below the line, plus the whole screen:
      // the screen is governed only by the tiles (layer C), never cut by the curve.
      // Both subpaths wind the same way, so path() fills their union.
      const sw2 = SCREEN.w * sx
      const sh2 = SCREEN.h * sy
      // Mirroring for RTL flips the curtain's winding, so flip the rectangle's too.
      const screenRect = rtl
        ? `M ${left0} ${top0} V ${top0 + sh2} H ${left0 + sw2} V ${top0} Z`
        : `M ${left0} ${top0} H ${left0 + sw2} V ${top0 + sh2} H ${left0} Z`
      const below = `${edge} L ${X(W + 4)} ${H + 4} L ${X(-4)} ${H + 4} Z`
      scene.style.clipPath = p >= 0.995 ? 'none' : `path('${below} ${screenRect}')`

      let d = ''
      let moving = false
      for (let r = 0; r < GRID.rows; r++) {
        for (let c = 0; c < GRID.cols; c++) {
          const i = r * GRID.cols + c
          const x = left0 + c * tw
          const y = top0 + r * th
          // a tile turns once the line has passed most of it
          const target = yAt(x + tw / 2) < y + th * 0.3 ? 1 : 0
          if (rev[i] !== target) {
            const stepAmt = dt / TILE_MS
            rev[i] = target > rev[i] ? Math.min(1, rev[i] + stepAmt) : Math.max(0, rev[i] - stepAmt)
            moving = true
          }
          const covered = 1 - easeOut(rev[i])
          if (covered > 0.001) {
            // the drawing stays on the top part of the tile and slips upward
            const h = th * covered
            d += `M ${x} ${y} H ${x + tw} V ${y + h} H ${x} Z `
          }
        }
      }
      cover.style.clipPath = d ? `path('${d}')` : 'inset(100% 0 0 0)'
      setStep(p < 0.12 ? 0 : p < 0.86 ? 1 : 2)
      if (moving) req()
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onScroll = () => req()
    req()
    window.addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(req)
    ro.observe(sticky)
    return () => {
      window.removeEventListener('scroll', onScroll)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [mobile, rtl, reduced])

  // Same stage box in every layer, so the drawing and the product line up exactly.
  const stageStyle: CSSProperties = mobile
    ? { left: '4vw', width: '92vw', bottom: '6svh', aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}` }
    : {
        top: 'calc(50% + 24px)',
        [rtl ? 'left' : 'right']: '2.5vw',
        width: 'min(53vw, calc((100svh - 170px) * 1.19))',
        aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}`,
        transform: 'translateY(-50%)',
      }

  const side = rtl ? 'right-[max(24px,5vw)]' : 'left-[max(24px,5vw)]'
  // Height of the band under the line's left run at rest: 28px + step drop (see geometry()).
  const band = 'calc(28px + clamp(60px, 10svh, 120px))'

  const sheet = (
    <>
      <div className="absolute" style={stageStyle}>
        <Sketch compact={mobile} />
      </div>
    </>
  )

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? '100svh' : mobile ? '230svh' : '280svh' }}
      aria-label="Leyard M135, from drawing to product"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[var(--hc-paper)] text-[var(--hc-navy)]">
        {/* A. sheet */}
        {sheet}

        {/* B. product, clipped by the curtain */}
        <div ref={sceneRef} className="absolute inset-0 bg-[var(--hc-grey)]" style={{ clipPath: 'inset(100% 0 0 0)' }}>
          <div ref={stageRef} className="absolute" style={stageStyle}>
            <img
              src="/hero-curtain/m135-cutout.png"
              alt="Leyard M135 all-in-one LED video wall on its mobile stand"
              className="absolute select-none"
              style={box(80, 28, 520, 444)}
              draggable={false}
            />
            <div className="absolute overflow-hidden bg-black" style={box(86, 35, 506, 284)}>
              {/* The source video is letterboxed; scale to fill the 16:9 screen. */}
              <video className="h-full w-full scale-[1.42] object-cover" src="/shared/leyardme/intro-video.mp4" autoPlay muted loop playsInline preload="auto" />
            </div>
          </div>
        </div>

        {/* C. drawing still on the screen tiles that have not turned yet */}
        <div ref={coverRef} className="absolute inset-0 bg-[var(--hc-paper)]" style={{ clipPath: 'inset(100% 0 0 0)' }} aria-hidden>
          {sheet}
        </div>

        {/* The curtain line: flat red */}
        <svg ref={lineSvgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path ref={lineRef} fill="none" stroke="var(--hc-red)" strokeWidth="2" />
        </svg>

        {/* ---------- Copy ---------- */}
        <div dir={rtl ? 'rtl' : 'ltr'} className={rtl ? 'hc-ar' : ''}>
          {mobile ? (
            <div className="absolute inset-x-5 top-[88px] z-10">
              <h1>
                <span className="block text-[19px] font-medium">{t.h1Small}</span>
                <span className={`block text-[54px] font-bold leading-[0.95] ${rtl ? '' : 'hc-display'}`}>{t.h1Big}</span>
              </h1>
              <p className="mt-4 max-w-[36ch] text-[14px] leading-relaxed opacity-80">{t.lede}</p>
              <div className="mt-5 flex items-center gap-5">
                <a href="#contact" className="rounded-[2px] bg-[var(--hc-red)] px-4 py-3 text-[14px] font-semibold text-white">
                  {t.cta}
                </a>
                <a href="#products" className="text-[14px] font-semibold underline decoration-1 underline-offset-4">
                  {t.links[2][0]}
                </a>
              </div>
              <Caption t={t} step={step} mobile />
            </div>
          ) : (
            <>
              <div className={`absolute z-10 ${side} top-[max(116px,15svh)] w-[min(34vw,460px)]`}>
                <p className="text-[18px] leading-[1.55]">{t.lede}</p>
                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 rounded-[2px] bg-[var(--hc-red)] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#93212a]"
                >
                  {t.cta}
                  <span aria-hidden className={rtl ? 'rotate-180' : ''}>
                    →
                  </span>
                </a>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
                  {t.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="underline decoration-[var(--hc-navy)]/30 decoration-1 underline-offset-[5px] transition-colors hover:decoration-[var(--hc-red)]">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                <Caption t={t} step={step} />
              </div>

              {/* the headline rests on the curtain line */}
              <h1 className={`absolute z-10 ${side}`} style={{ bottom: `calc(${band} + 18px)` }}>
                <span className="block text-[clamp(22px,2.1vw,32px)] font-medium">{t.h1Small}</span>
                <span
                  className={`-mb-[0.12em] block font-bold leading-[0.9] ${rtl ? 'text-[clamp(64px,7vw,120px)]' : 'hc-display text-[clamp(64px,min(7vw,15svh),124px)]'}`}
                >
                  {t.h1Big}
                </span>
              </h1>

              {/* facts from the brief, in the band under the line */}
              <dl
                className={`absolute bottom-0 z-10 ${side} flex items-center`}
                style={{ height: band, width: rtl ? 'calc(43vw - max(24px,5vw) - 24px)' : 'calc(57vw - max(24px,5vw) - 24px)' }}
              >
                {t.facts.map(([k, v], i) => (
                  <div key={k} className={`min-w-0 flex-1 px-4 first:ps-0 ${i ? 'border-s border-[var(--hc-navy)]/20' : ''}`}>
                    <dt className="text-[14px] font-semibold leading-tight xl:text-[15px]">{k}</dt>
                    <dd className="mt-1 text-[12px] leading-snug opacity-70">{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Caption({ t, step, mobile }: { t: (typeof copy)[Lang]; step: number; mobile?: boolean }) {
  return (
    <div className={`${mobile ? 'mt-6' : 'mt-12'} border-t border-[var(--hc-navy)]/20 pt-4`}>
      <div className={`${mobile ? 'text-[16px]' : 'text-[22px]'} font-semibold`}>
        {t.product.name}
      </div>
      <p className={`mt-1 ${mobile ? 'text-[13px]' : 'text-[15px]'} opacity-75`}>{t.product.spec}</p>
      <p key={step} className={`hc-fade mt-3 ${mobile ? 'text-[13px]' : 'text-[14px]'} opacity-60`} style={{ ['--d' as string]: '0s' }} aria-live="polite">
        {t.stages[step]}
      </p>
    </div>
  )
}
