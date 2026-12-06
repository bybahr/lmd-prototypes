import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { COMPOSITION_ASPECT, TILES, TileSketch, inTile } from './tiles'
import { copy, type Lang } from './copy'

/*
 * Approach D, "The Curtain", with tiles.
 * Two stacked layers share one composition of four tiles:
 *   - sheet layer: paper white, each tile is its product's line drawing
 *   - product layer: flat brand grey, each tile is the real product photo
 *     (plus the client's intro video in the M135's screen)
 * The product layer is clipped below a stepped line. Scroll raises the line;
 * because the tiles sit at different heights it reveals them one by one,
 * and the caption on the left follows the tile being revealed.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.7 + t * 0.3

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

export default function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const rtl = lang === 'ar'
  const mobile = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const lineSvgRef = useRef<SVGSVGElement>(null)
  const compRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<(HTMLDivElement | null)[]>([])

  const [active, setActive] = useState(reduced ? 0 : -1)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    const scene = sceneRef.current
    if (!section || !sticky || !scene) return
    let raf = 0
    let last = -1

    const render = () => {
      raf = 0
      const W = sticky.clientWidth
      const H = sticky.clientHeight
      const rect = section.getBoundingClientRect()
      const p = reduced ? 1 : clamp(-rect.top / Math.max(1, rect.height - H))
      if (Math.abs(p - last) < 0.0005 && last !== -1) return
      last = p

      const { xs, sw, D } = geometry(W, H, mobile)
      const origin = sticky.getBoundingClientRect()
      const start = H - (mobile ? 18 : 28)
      // Desktop: the lower run travels past the top. Phone: it stops just above the tiles.
      let end = -6
      if (mobile && compRef.current) end = compRef.current.getBoundingClientRect().top - origin.top - 24
      const yR = start + (end - start) * ease(clamp((p - 0.02) / 0.86))
      const yL = yR - D

      const X = (x: number) => (rtl ? W - x : x)
      const k = sw / 2
      const edge = `M ${X(-4)} ${yL} L ${X(xs)} ${yL} C ${X(xs + k)} ${yL} ${X(xs + sw - k)} ${yR} ${X(xs + sw)} ${yR} L ${X(W + 4)} ${yR}`
      scene.style.clipPath = p >= 0.995 ? 'none' : `path('${edge} L ${X(W + 4)} ${H + 4} L ${X(-4)} ${H + 4} Z')`
      lineRef.current?.setAttribute('d', edge)
      if (lineSvgRef.current) lineSvgRef.current.style.opacity = p > 0.92 ? '0' : '1'

      // Which tile is being revealed? Line height at a given x:
      const yAt = (x: number) => {
        const u = rtl ? W - x : x
        if (u <= xs) return yL
        if (u >= xs + sw) return yR
        const s = (u - xs) / sw
        return yL + D * s * s * (3 - 2 * s)
      }
      let crossing = -1
      let crossingF = 0
      let lastDone = -1
      let lastDoneGap = Infinity
      tileRefs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const top = r.top - origin.top
        const y = yAt(r.left - origin.left + r.width / 2)
        const f = clamp((top + r.height - y) / r.height)
        if (f > 0 && f < 1 && f > crossingF) {
          crossing = i
          crossingF = f
        }
        if (f >= 1 && top - y < lastDoneGap) {
          lastDone = i
          lastDoneGap = top - y
        }
      })
      setActive(crossing >= 0 ? crossing : lastDone)
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }
    render()
    window.addEventListener('scroll', req, { passive: true })
    const ro = new ResizeObserver(() => {
      last = -1
      req()
    })
    ro.observe(sticky)
    return () => {
      window.removeEventListener('scroll', req)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [mobile, rtl, reduced])

  // The composition sits in the same place in both layers, so drawing and photo line up.
  const compStyle: CSSProperties = mobile
    ? { left: '4vw', width: '92vw', bottom: '6svh', aspectRatio: String(COMPOSITION_ASPECT) }
    : {
        top: 'calc(50% + 20px)',
        [rtl ? 'left' : 'right']: '3.5vw',
        width: `min(50vw, calc((100svh - 200px) * ${COMPOSITION_ASPECT}))`,
        aspectRatio: String(COMPOSITION_ASPECT),
        transform: 'translateY(-50%)',
      }

  const cap = active >= 0 ? t.captions[TILES[active].id] : t.idle
  const side = rtl ? 'right-[max(24px,5vw)]' : 'left-[max(24px,5vw)]'
  // Height of the band under the line's left run at rest: 28px + step drop (see geometry()).
  const band = 'calc(28px + clamp(60px, 10svh, 120px))'

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? '100svh' : mobile ? '230svh' : '280svh' }}
      aria-label="Four Leyard products, from drawing to product"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[var(--hc-paper)] text-[var(--hc-navy)]">
        {/* ---------- Sheet: line drawings ---------- */}
        <div className="absolute" style={compStyle}>
          {TILES.map((tile) => (
            <div
              key={tile.id}
              className="absolute border border-[var(--hc-navy)]/25"
              style={{ left: `${tile.at.l}%`, top: `${tile.at.t}%`, width: `${tile.at.w}%`, height: `${tile.at.h}%` }}
            >
              <TileSketch crop={tile.crop} delay={tile.delay}>
                {tile.sketch}
              </TileSketch>
            </div>
          ))}
        </div>

        {/* ---------- Product: flat grey, clipped by the curtain ---------- */}
        <div ref={sceneRef} className="absolute inset-0 bg-[var(--hc-grey)]" style={{ clipPath: 'inset(100% 0 0 0)' }}>
          <div ref={compRef} className="absolute" style={compStyle}>
            {TILES.map((tile, i) => (
              <div
                key={tile.id}
                ref={(el) => void (tileRefs.current[i] = el)}
                className="absolute overflow-hidden bg-white"
                style={{ left: `${tile.at.l}%`, top: `${tile.at.t}%`, width: `${tile.at.w}%`, height: `${tile.at.h}%` }}
              >
                <img
                  src={tile.src}
                  alt={t.captions[tile.id].name}
                  draggable={false}
                  className="absolute max-w-none select-none"
                  style={{
                    left: `${(-tile.crop.x / tile.crop.w) * 100}%`,
                    top: `${(-tile.crop.y / tile.crop.h) * 100}%`,
                    width: `${(tile.photo.w / tile.crop.w) * 100}%`,
                    height: `${(tile.photo.h / tile.crop.h) * 100}%`,
                  }}
                />
                {tile.screen && (
                  <div className="absolute overflow-hidden bg-black" style={inTile(tile.crop, tile.screen)}>
                    {/* The source video is letterboxed; scale to fill the 16:9 screen. */}
                    <video className="h-full w-full scale-[1.42] object-cover" src="/shared/leyardme/intro-video.mp4" autoPlay muted loop playsInline preload="auto" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- The curtain line: flat red ---------- */}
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
              <Caption cap={cap} active={active} mobile />
            </div>
          ) : (
            <>
              {/* top: what we do, one action, quiet links */}
              <div className={`absolute z-10 ${side} top-[max(116px,15svh)] w-[min(34vw,460px)]`}>
                <p className="text-[18px] leading-[1.55]">{t.lede}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--hc-red)] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#93212a]"
                  >
                    {t.cta}
                    <span aria-hidden className={rtl ? 'rotate-180' : ''}>
                      →
                    </span>
                  </a>
                </div>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
                  {t.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="underline decoration-[var(--hc-navy)]/30 decoration-1 underline-offset-[5px] transition-colors hover:decoration-[var(--hc-red)]">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                <Caption cap={cap} active={active} viewLabel={t.view} />
              </div>

              {/* bottom: the headline sits on the curtain line's resting height */}
              <h1 className={`absolute z-10 ${side}`} style={{ bottom: `calc(${band} + 18px)` }}>
                <span className="block text-[clamp(22px,2.1vw,32px)] font-medium">{t.h1Small}</span>
                <span
                  className={`-mb-[0.12em] block font-bold leading-[0.9] ${rtl ? 'text-[clamp(64px,7vw,120px)]' : 'hc-display text-[clamp(64px,min(7vw,15svh),124px)]'}`}
                >
                  {t.h1Big}
                </span>
              </h1>

              {/* facts, in the band under the line's left run */}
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

function Caption({
  cap,
  active,
  mobile,
  viewLabel,
}: {
  cap: { name: string; spec: string }
  active: number
  mobile?: boolean
  viewLabel?: string
}) {
  return (
    <div className={`${mobile ? 'mt-6' : 'mt-12'} border-t border-[var(--hc-navy)]/20 pt-4`} aria-live="polite">
      <div key={active} className="hc-fade" style={{ ['--d' as string]: '0s' }}>
        <div>
          <span className={`${mobile ? 'text-[16px]' : 'text-[22px]'} font-semibold`} dir="ltr">
            {cap.name}
          </span>
        </div>
        <p className={`mt-1 ${mobile ? 'text-[13px]' : 'text-[15px]'} opacity-75`}>{cap.spec}</p>
        {!mobile && active >= 0 && viewLabel && (
          <a href="#products" className="mt-2 inline-block text-[14px] font-semibold text-[var(--hc-red)]">
            {viewLabel} →
          </a>
        )}
      </div>
    </div>
  )
}
