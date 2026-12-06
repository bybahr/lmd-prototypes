import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Sketch, { VIEWBOX, box } from './Sketch'
import { copy, type Lang } from './copy'

/*
 * Approach D, "The Curtain".
 * Two stacked layers share one stage box:
 *   - blueprint layer: navy grid + the sketch (Sketch.tsx)
 *   - scene layer: dark room + the real Leyard M135 cut out of
 *     /shared/leyardme/product-m135.webp, with the client's intro video in its screen
 * The scene layer is clipped below a stepped line. Scroll raises the line.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.7 + t * 0.3
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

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

/** The curtain: flat from the near edge, soft step down past the middle, flat to the far edge. */
function curtainGeometry(W: number, H: number, mobile: boolean) {
  const xs = W * (mobile ? 0.5 : 0.57) // where the step starts
  const sw = mobile ? Math.max(90, W * 0.22) : Math.min(260, Math.max(150, W * 0.13)) // step width
  const D = mobile ? Math.max(40, H * 0.06) : Math.min(120, Math.max(60, H * 0.1)) // step drop
  return { xs, sw, D }
}

function buildPaths(W: number, H: number, yL: number, mobile: boolean, rtl: boolean) {
  const { xs, sw, D } = curtainGeometry(W, H, mobile)
  const X = (x: number) => (rtl ? W - x : x)
  const yR = yL + D
  const k = sw * 0.5
  const edge = `M ${X(-4)} ${yL} L ${X(xs)} ${yL} C ${X(xs + k)} ${yL} ${X(xs + sw - k)} ${yR} ${X(xs + sw)} ${yR} L ${X(W + 4)} ${yR}`
  const clip = `${edge} L ${X(W + 4)} ${H + 4} L ${X(-4)} ${H + 4} Z`
  return { edge, clip, D }
}

export default function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const rtl = lang === 'ar'
  const mobile = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const lineSvgRef = useRef<SVGSVGElement>(null)
  const edgeRefs = useRef<(SVGPathElement | null)[]>([])
  const tagRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLCanvasElement>(null)

  const [stage, setStage] = useState(reduced ? 2 : 0)
  const [done, setDone] = useState(reduced)

  // Scroll -> curtain position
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
      const span = Math.max(1, rect.height - H)
      const p = reduced ? 1 : clamp(-rect.top / span)
      if (Math.abs(p - last) < 0.0005 && last !== -1) return
      last = p

      const { D } = curtainGeometry(W, H, mobile)
      const start = H - (mobile ? 18 : 26) // lower run starts near the bottom
      // Desktop: the lower run travels past the top of the hero.
      // Phone: the product sits low, so stop just above it and fade out there.
      let end = -10
      if (mobile && canvasRef.current) {
        end = canvasRef.current.getBoundingClientRect().top - sticky.getBoundingClientRect().top - 24
      }
      const e = ease(clamp((p - 0.02) / 0.86))
      const yR = start + (end - start) * e
      const yL = yR - D
      const { edge, clip } = buildPaths(W, H, yL, mobile, rtl)

      scene.style.clipPath = p >= 0.995 ? 'none' : `path('${clip}')`
      edgeRefs.current.forEach((el) => el?.setAttribute('d', edge))
      if (lineSvgRef.current) lineSvgRef.current.style.opacity = String(1 - smooth(0.8, 0.9, p))
      sticky.style.setProperty('--p', p.toFixed(4))
      sticky.style.setProperty('--yR', `${yR}px`)
      if (tagRef.current) tagRef.current.style.opacity = String(1 - smooth(0.7, 0.82, p))

      const s = p < 0.12 ? 0 : p < 0.82 ? 1 : 2
      setStage(s)
      setDone(p > 0.86)
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }
    render()
    window.addEventListener('scroll', req, { passive: true })
    window.addEventListener('resize', req)
    const ro = new ResizeObserver(() => {
      last = -1
      req()
    })
    ro.observe(sticky)
    return () => {
      window.removeEventListener('scroll', req)
      window.removeEventListener('resize', req)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [mobile, rtl, reduced])

  // Ambient glow: sample the video into a tiny canvas, blurred behind the screen.
  useEffect(() => {
    const video = videoRef.current
    const canvas = glowRef.current
    if (!video || !canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: false })
    if (!ctx) return
    let raf = 0
    let n = 0
    let visible = true
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting))
    if (canvasRef.current) io.observe(canvasRef.current)
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible || video.readyState < 2) return
      if (n++ % 4) return
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  // Stage placement, identical in both layers so sketch and product line up.
  const stageStyle: CSSProperties = mobile
    ? { left: '4vw', width: '92vw', bottom: '6svh', aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}` }
    : {
        top: '50%',
        [rtl ? 'left' : 'right']: '3vw',
        width: 'min(55vw, calc((100svh - 150px) * 1.19))',
        aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}`,
        transform: 'translateY(-43%)',
      }

  const screen = box(86, 35, 506, 284)

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? '100svh' : mobile ? '220svh' : '270svh' }}
      aria-label="Leyard M135, from drawing to product"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden bg-[var(--hc-ink)]">
        {/* ---------- Blueprint layer ---------- */}
        <div className="hc-grid absolute inset-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(16,65,66,0.55),transparent_60%)]" />
          <div className="absolute" style={stageStyle}>
            <Sketch compact={mobile} />
          </div>
          {/* sheet frame */}
          <div className="pointer-events-none absolute inset-3 border border-[rgba(120,205,220,0.14)] md:inset-5" />
        </div>

        {/* ---------- Product layer (clipped by the curtain) ---------- */}
        <div ref={sceneRef} className="absolute inset-0" style={{ clipPath: 'inset(100% 0 0 0)' }}>
          <div className="absolute inset-0 bg-[#06080a]" />
          <div
            className="absolute inset-0"
            style={{
              background: rtl
                ? 'radial-gradient(ellipse 60% 55% at 32% 42%, rgba(30,60,90,.35), transparent 70%), radial-gradient(ellipse 50% 40% at 85% 100%, rgba(175,39,47,.16), transparent 70%)'
                : 'radial-gradient(ellipse 60% 55% at 68% 42%, rgba(30,60,90,.35), transparent 70%), radial-gradient(ellipse 50% 40% at 15% 100%, rgba(175,39,47,.18), transparent 70%)',
            }}
          />
          {/* floor */}
          <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-transparent to-[rgba(255,255,255,0.025)]" />
          <div className="absolute" style={stageStyle} ref={canvasRef}>
            {/* video-coloured ambient glow */}
            <canvas
              ref={glowRef}
              width={32}
              height={18}
              className="absolute opacity-70"
              style={{
                ...box(30, 0, 618, 360),
                filter: 'blur(48px) saturate(1.4)',
              }}
            />
            {/* floor pool of light */}
            <div
              className="absolute rounded-[50%]"
              style={{
                ...box(70, 440, 540, 60),
                background: 'radial-gradient(ellipse at center, rgba(120,160,210,.22), transparent 70%)',
                filter: 'blur(6px)',
              }}
            />
            {/* the real product */}
            <img
              src="/hero-curtain/m135-cutout.png"
              alt="Leyard M135 all-in-one LED video wall on its mobile stand"
              className="absolute select-none"
              style={{ ...box(80, 28, 520, 444), filter: 'brightness(1.25) drop-shadow(0 0 1px rgba(255,255,255,.22))' }}
              draggable={false}
            />
            {/* the client's intro video, in the screen area */}
            <div className="absolute overflow-hidden bg-black" style={screen}>
              <video
                ref={videoRef}
                className="h-full w-full scale-[1.42] object-cover"
                src="/shared/leyardme/intro-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />
              <div className="hc-pixels absolute inset-0" />
              <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.10),transparent_38%)]" />
            </div>
          </div>
        </div>

        {/* ---------- The curtain line ---------- */}
        <svg ref={lineSvgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            <filter id="hc-glow" x="-10%" y="-200%" width="120%" height="500%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path ref={(el) => void (edgeRefs.current[0] = el)} fill="none" stroke="#af272f" strokeWidth="10" opacity=".55" filter="url(#hc-glow)" />
          <path ref={(el) => void (edgeRefs.current[1] = el)} fill="none" stroke="#d8333d" strokeWidth="2" />
          <path ref={(el) => void (edgeRefs.current[2] = el)} fill="none" stroke="#ffb3b7" strokeWidth=".6" opacity=".8" />
        </svg>

        {/* labels riding the lower run of the line */}
        {!reduced && (
          <div
            ref={tagRef}
            className={`pointer-events-none absolute ${rtl ? 'hc-ar left-6 text-[12px] md:left-9' : 'hc-mono right-6 text-[10px] uppercase tracking-[0.18em] md:right-9'}`}
            style={{ top: 'var(--yR, 100%)' }}
          >
            <div className="-translate-y-[calc(100%+8px)] text-[rgba(214,236,240,0.8)]">▲ {t.above}</div>
            <div className="mt-[-6px] translate-y-[2px] text-[#ff8a90]">▼ {t.below}</div>
          </div>
        )}

        {/* ---------- Spec tags (end state) ---------- */}
        <div className="pointer-events-none absolute" style={stageStyle} dir={rtl ? 'rtl' : 'ltr'}>
          <SpecTag show={done} at={box(96, 46, 1, 1)} delay={0} side="right">
            <span className="block text-[13px] font-semibold tracking-wide text-white md:text-sm">{t.tags.name}</span>
            <span className="block text-[11px] text-white/70">{t.tags.kind}</span>
          </SpecTag>
          {!mobile && (
            <>
              <SpecTag show={done} at={box(578, 60, 1, 1)} delay={0.1} side="left">
                {t.tags.size}
              </SpecTag>
              <SpecTag show={done} at={box(578, 300, 1, 1)} delay={0.18} side="left">
                {t.tags.res}
              </SpecTag>
              <SpecTag show={done} at={box(465, 392, 1, 1)} delay={0.26} side="right">
                {t.tags.stand}
              </SpecTag>
            </>
          )}
          <SpecTag show={done} at={box(132, 470, 1, 1)} delay={0.34} side="down" red>
            {t.tags.ksa}
          </SpecTag>
        </div>

        {/* ---------- Copy column (never moves) ---------- */}
        <div
          dir={rtl ? 'rtl' : 'ltr'}
          className={`absolute z-10 ${rtl ? 'hc-ar' : ''} ${
            mobile
              ? 'inset-x-5 top-[88px]'
              : `${rtl ? 'right-[max(28px,5vw)]' : 'left-[max(28px,5vw)]'} top-1/2 w-[min(38vw,540px)] -translate-y-[46%]`
          }`}
        >
          <p className={`text-[11px] font-medium uppercase tracking-[0.2em] text-[#ff8a90] md:text-xs ${rtl ? 'tracking-normal' : 'hc-mono'}`}>
            {t.eyebrow}
          </p>
          <h1
            className={`mt-4 text-white md:mt-6 ${
              rtl ? 'text-[34px] font-bold leading-[1.25] md:text-[56px]' : 'hc-display text-[30px] font-semibold leading-[1.02] md:text-[clamp(36px,3.7vw,60px)]'
            }`}
          >
            {t.h1[0]}
            <br />
            <span className="text-[var(--hc-grey)]">{t.h1[1]}</span>
          </h1>
          <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-white/72 md:mt-6 md:text-[17px]">{t.lede}</p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-[3px] bg-[var(--hc-red)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c42f38]"
            >
              {t.cta}
              <span aria-hidden className={rtl ? 'rotate-180' : ''}>→</span>
            </a>
            <a
              href="#products"
              className="inline-flex items-center rounded-[3px] border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/5"
            >
              {t.cta2}
            </a>
          </div>

          {/* progress steps */}
          {!mobile && (
            <ol className="mt-12 grid max-w-[480px] grid-cols-3 gap-4">
              {t.steps.map((s, i) => {
                const a = [0, 0.12, 0.82][i]
                const b = [0.12, 0.82, 0.9][i]
                return (
                  <li key={s.k} className="min-w-0">
                    <div className="h-px w-full bg-white/15">
                      <div
                        className="h-px bg-[#e0414a]"
                        style={{ width: `clamp(0%, calc((var(--p, 0) - ${a}) / ${b - a} * 100%), 100%)` }}
                      />
                    </div>
                    <div className={`mt-3 text-[11px] uppercase tracking-[0.16em] transition-colors ${rtl ? 'tracking-normal' : 'hc-mono'} ${stage >= i ? 'text-white' : 'text-white/40'}`}>
                      {String(i + 1).padStart(2, '0')} · {s.t}
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
          <p className="mt-4 min-h-[1.5em] text-[13px] text-white/55 md:text-sm" aria-live="polite">
            {t.steps[stage].s}
          </p>
        </div>

        {/* scroll hint */}
        {!reduced && (
          <div
            className={`hc-mono pointer-events-none absolute bottom-6 hidden text-[10px] uppercase tracking-[0.2em] text-white/50 transition-opacity md:block ${rtl ? 'right-[max(28px,5vw)]' : 'left-[max(28px,5vw)]'}`}
            style={{ opacity: stage === 0 ? 1 : 0, bottom: 'calc(100% - var(--yR, 100%) + 52px)' }}
          >
            ↓ {t.scroll}
          </div>
        )}
      </div>
    </section>
  )
}

function SpecTag({
  show,
  at,
  delay,
  side,
  red,
  children,
}: {
  show: boolean
  at: { left: string; top: string }
  delay: number
  side: 'right' | 'left' | 'down'
  red?: boolean
  children: ReactNode
}) {
  return (
    <div className="absolute" style={{ left: at.left, top: at.top }}>
      <span
        className={`absolute -left-[4px] -top-[4px] h-2 w-2 rounded-[1px] ${red ? 'bg-[#e0414a]' : 'bg-white'} transition-all duration-500`}
        style={{ opacity: show ? 1 : 0, transform: show ? 'scale(1)' : 'scale(0)', transitionDelay: `${delay}s` }}
      />
      <div
        className={`absolute whitespace-nowrap rounded-[3px] border border-white/15 bg-black/55 px-2.5 py-1.5 text-[11px] text-white/90 backdrop-blur-md transition-all duration-700 md:text-xs ${
          side === 'right' ? 'left-3 -top-3' : side === 'left' ? 'right-3 -top-3' : 'left-0 top-3'
        } ${red ? 'border-[rgba(224,65,74,0.5)]' : ''}`}
        style={{
          opacity: show ? 1 : 0,
          transform: show ? 'none' : 'translateY(6px)',
          transitionDelay: `${delay + 0.08}s`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
