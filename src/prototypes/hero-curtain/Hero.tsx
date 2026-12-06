import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import Sketch, { VIEWBOX, box } from './Sketch'
import { copy, type Lang } from './copy'

/*
 * Approach D, "The Curtain".
 * Two stacked layers share one stage box:
 *   - sheet layer: paper white + the navy line drawing (Sketch.tsx)
 *   - product layer: flat brand grey + the real Leyard M135, cut out of
 *     /shared/leyardme/product-m135.webp, with the client's intro video in its screen
 * The product layer is clipped below a stepped line. Scroll raises the line,
 * so the grey rises like a curtain and takes the drawing with it.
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
function curtainGeometry(W: number, H: number, mobile: boolean) {
  const xs = W * (mobile ? 0.5 : 0.57)
  const sw = mobile ? Math.max(90, W * 0.22) : Math.min(260, Math.max(150, W * 0.13))
  const D = mobile ? Math.max(40, H * 0.06) : Math.min(120, Math.max(60, H * 0.1))
  return { xs, sw, D }
}

function buildPaths(W: number, H: number, yL: number, mobile: boolean, rtl: boolean) {
  const { xs, sw, D } = curtainGeometry(W, H, mobile)
  const X = (x: number) => (rtl ? W - x : x)
  const yR = yL + D
  const k = sw * 0.5
  const edge = `M ${X(-4)} ${yL} L ${X(xs)} ${yL} C ${X(xs + k)} ${yL} ${X(xs + sw - k)} ${yR} ${X(xs + sw)} ${yR} L ${X(W + 4)} ${yR}`
  const clip = `${edge} L ${X(W + 4)} ${H + 4} L ${X(-4)} ${H + 4} Z`
  return { edge, clip }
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
  const stageRef = useRef<HTMLDivElement>(null)

  const [step, setStep] = useState(reduced ? 2 : 0)
  const done = step === 2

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

      const { D } = curtainGeometry(W, H, mobile)
      const start = H - (mobile ? 18 : 28)
      // Desktop: the lower run travels past the top of the hero.
      // Phone: the product sits low, so the line stops just above it.
      let end = -6
      if (mobile && stageRef.current) {
        end = stageRef.current.getBoundingClientRect().top - sticky.getBoundingClientRect().top - 24
      }
      const e = ease(clamp((p - 0.02) / 0.86))
      const yR = start + (end - start) * e
      const { edge, clip } = buildPaths(W, H, yR - D, mobile, rtl)

      scene.style.clipPath = p >= 0.995 ? 'none' : `path('${clip}')`
      lineRef.current?.setAttribute('d', edge)
      if (lineSvgRef.current) lineSvgRef.current.style.opacity = p > 0.9 ? '0' : '1'
      setStep(p < 0.12 ? 0 : p < 0.86 ? 1 : 2)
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

  // Same placement in both layers, so the drawing and the product line up exactly.
  const stageStyle: CSSProperties = mobile
    ? { left: '4vw', width: '92vw', bottom: '7svh', aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}` }
    : {
        top: '54%',
        [rtl ? 'left' : 'right']: '2.5vw',
        width: 'min(57vw, calc((100svh - 140px) * 1.19))',
        aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}`,
        transform: 'translateY(-50%)',
      }

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? '100svh' : mobile ? '220svh' : '260svh' }}
      aria-label="Leyard M135, from drawing to product"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden bg-[var(--hc-paper)] text-[var(--hc-navy)]">
        {/* ---------- Sheet: the line drawing ---------- */}
        <div className="absolute" style={stageStyle}>
          <Sketch compact={mobile} />
        </div>

        {/* ---------- Product: clipped by the curtain ---------- */}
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
              <video
                className="h-full w-full scale-[1.42] object-cover"
                src="/shared/leyardme/intro-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />
            </div>
            {/* product label, like a caption under an exhibit */}
            <div
              className="absolute transition-all duration-700"
              dir={rtl ? 'rtl' : 'ltr'}
              style={{ ...box(85, 482, 500, 40), opacity: done ? 1 : 0, transform: done ? 'none' : 'translateY(8px)' }}
            >
              <div className={`flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-[12px] md:text-[14px] ${rtl ? 'hc-ar' : ''}`}>
                <span className="font-semibold">{t.tags.name}</span>
                <span className="opacity-75">
                  {t.tags.size} · {t.tags.res}
                </span>
                <span className="opacity-75">{t.tags.ksa}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- The curtain line: flat red ---------- */}
        <svg ref={lineSvgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path ref={lineRef} fill="none" stroke="var(--hc-red)" strokeWidth="2" />
        </svg>

        {/* ---------- Copy (never moves) ---------- */}
        <div
          dir={rtl ? 'rtl' : 'ltr'}
          className={`absolute z-10 ${rtl ? 'hc-ar' : ''} ${
            mobile
              ? 'inset-x-5 top-[96px]'
              : `${rtl ? 'right-[max(28px,5vw)]' : 'left-[max(28px,5vw)]'} top-[max(120px,17svh)] w-[min(36vw,560px)]`
          }`}
        >
          <h1
            className={
              rtl
                ? 'text-[40px] font-bold leading-[1.2] md:text-[clamp(48px,5vw,80px)]'
                : 'hc-display text-[40px] font-bold leading-[0.95] md:text-[clamp(52px,5.6vw,92px)]'
            }
          >
            {t.h1.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[40ch] text-[15px] leading-relaxed opacity-80 md:mt-8 md:text-[17px]">{t.lede}</p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--hc-red)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#93212a]"
            >
              {t.cta}
              <span aria-hidden className={rtl ? 'rotate-180' : ''}>
                →
              </span>
            </a>
            <a
              href="#products"
              className="inline-flex items-center rounded-[2px] border border-[var(--hc-navy)] px-5 py-3 text-sm font-semibold transition hover:bg-[var(--hc-navy)] hover:text-white"
            >
              {t.cta2}
            </a>
          </div>
        </div>

        {/* Caption that follows the reveal: plain numbered text, bottom corner */}
        {!mobile && (
          <div
            dir={rtl ? 'rtl' : 'ltr'}
            className={`absolute bottom-[max(56px,9svh)] z-10 flex items-baseline gap-4 text-[14px] ${rtl ? 'hc-ar right-[max(28px,5vw)]' : 'left-[max(28px,5vw)]'}`}
            aria-live="polite"
          >
            <span className="hc-display text-[28px] font-bold leading-none">
              {step + 1}
              <span className="opacity-30">/3</span>
            </span>
            <span className="max-w-[34ch] opacity-75">{t.steps[step].s}</span>
          </div>
        )}
      </div>
    </section>
  )
}
