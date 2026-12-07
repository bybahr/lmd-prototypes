import { useEffect, useRef, useState } from 'react'
import { heroCopy, type Lang } from './content'

/*
 * Approach B, "Drawn, then lit".
 *
 * Product: Leyard MGP Complete, 217" size. Traced from
 * /shared/leyardme/product-mgp-complete.webp (flat 16:9 walls, 108" to 217",
 * thin bezel, wall mounted above the floor, diagonal size line, person for scale).
 *
 * Geometry is in millimetres. The 217" wall is 4800 x 2700 mm: an 8 x 8 grid of
 * 600 x 337.5 mm (27", 16:9) cabinets. 1920 px across 4800 mm gives a 2.5 mm pitch.
 * (Same maths gives 108" = 4x4, 136" = 5x5, 163" = 6x6, matching the photo's sizes.)
 */

const W = 4800
const H = 2700
const COLS = 8
const ROWS = 8
const CW = W / COLS
const CH = H / ROWS
const FLOOR = 3600 // wall bottom is 900 mm above finished floor

// Full sheet (desktop) and a tighter crop for phones (person and side callouts hidden)
const VB_FULL = { x: -1500, y: -650, w: 7000, h: 4450 }
const VB_COMPACT = { x: -260, y: -600, w: 5860, h: 4300 }

// Phase boundaries on the 0..1 scroll progress
const LIGHT_START = 0.36
const LIGHT_END = 0.76
const FINAL_START = 0.76

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

// Deterministic jitter so the lighting wave feels organic but is the same every time
const jitter = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

type DrawProps = { d: string; s: number; e: number; className?: string }
function Ln({ d, s, e, className = '' }: DrawProps) {
  return <path d={d} pathLength={1} className={`ln ${className}`} data-d={`${s},${e}`} />
}

type LabelProps = {
  x: number
  y: number
  f: number
  children: React.ReactNode
  className?: string
  anchor?: 'start' | 'middle' | 'end'
  rotate?: number
}
function Lbl({ x, y, f, children, className = '', anchor = 'start', rotate }: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      className={`lbl ${className}`}
      textAnchor={anchor}
      data-f={f}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  )
}

// Open arrowhead at (x,y) pointing in direction (dx,dy)
function arrow(x: number, y: number, dx: number, dy: number, size = 70) {
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  const bx = x - ux * size
  const by = y - uy * size
  const k = size * 0.35
  return `M${bx - uy * k},${by + ux * k} L${x},${y} L${bx + uy * k},${by - ux * k}`
}

function Drawing() {
  const vLines = Array.from({ length: COLS - 1 }, (_, i) => (i + 1) * CW)
  const hLines = Array.from({ length: ROWS - 1 }, (_, i) => (i + 1) * CH)

  // Person for scale, 1750 mm tall, feet on the floor (as in the product photo)
  const px = -820
  const fy = FLOOR
  const person =
    `M${px - 45},${fy - 1520} L${px - 205},${fy - 1465} L${px - 240},${fy - 1100} L${px - 220},${fy - 840} ` +
    `L${px - 185},${fy - 840} L${px - 175},${fy - 1080} L${px - 160},${fy - 950} L${px - 150},${fy - 500} ` +
    `L${px - 125},${fy - 40} L${px - 160},${fy} L${px - 30},${fy} L${px - 35},${fy - 500} L${px},${fy - 860} ` +
    `L${px + 35},${fy - 500} L${px + 30},${fy} L${px + 160},${fy} L${px + 125},${fy - 40} L${px + 150},${fy - 500} ` +
    `L${px + 160},${fy - 950} L${px + 175},${fy - 1080} L${px + 185},${fy - 840} L${px + 220},${fy - 840} ` +
    `L${px + 240},${fy - 1100} L${px + 205},${fy - 1465} L${px + 45},${fy - 1520} Z ` +
    `M${px + 105},${fy - 1640} A105,105 0 1 1 ${px - 105},${fy - 1640} A105,105 0 1 1 ${px + 105},${fy - 1640}`

  const diagAngle = (-Math.atan2(H, W) * 180) / Math.PI
  const DIM_Y = -300
  const DIM_X = 5250
  const spot = { x: 3900, y: 2480, r: 60 }

  return (
    <>
      {/* Floor */}
      <g className="hd-bp">
        <Ln d={`M${VB_FULL.x},${FLOOR} L${VB_FULL.x + VB_FULL.w},${FLOOR}`} s={0} e={0.07} className="ln-strong" />
      </g>

      {/* Person for scale */}
      <g className="hd-bp hd-minor">
        <Ln d={person} s={0.05} e={0.16} className="ln-thin" />
        <Ln
          d={`M${px - 420},${FLOOR} L${px - 420},${FLOOR - 1750} M${px - 500},${FLOOR - 1750} L${px - 120},${FLOOR - 1750} ${arrow(px - 420, FLOOR - 1750, 0, -1, 55)} ${arrow(px - 420, FLOOR, 0, 1, 55)}`}
          s={0.14}
          e={0.19}
          className="ln-thin"
        />
        <Lbl x={px - 480} y={FLOOR - 875} f={0.18} anchor="middle" rotate={-90}>
          1750
        </Lbl>
      </g>

      {/* Cabinet grid */}
      <g className="hd-bp">
        {vLines.map((x, i) => (
          <Ln key={`v${x}`} d={`M${x},${H} L${x},0`} s={0.1 + i * 0.012} e={0.16 + i * 0.012} className="ln-thin" />
        ))}
        {hLines.map((y, i) => (
          <Ln key={`h${y}`} d={`M0,${H - y} L${W},${H - y}`} s={0.12 + i * 0.012} e={0.18 + i * 0.012} className="ln-thin" />
        ))}
      </g>

      {/* Outer frame (bezel), starts bottom left, runs clockwise */}
      <g className="hd-bp">
        <Ln d={`M0,${H} L0,0 L${W},0 L${W},${H} Z`} s={0.02} e={0.12} className="ln-strong" />
      </g>

      {/* Width dimension */}
      <g className="hd-bp">
        <Ln d={`M0,-60 L0,${DIM_Y - 80} M${W},-60 L${W},${DIM_Y - 80}`} s={0.17} e={0.2} className="ln-thin" />
        <Ln d={`M0,${DIM_Y} L${W},${DIM_Y} ${arrow(0, DIM_Y, -1, 0)} ${arrow(W, DIM_Y, 1, 0)}`} s={0.19} e={0.25} />
        <Lbl x={W / 2} y={DIM_Y - 70} f={0.24} anchor="middle" className="lbl-lg">
          4800
        </Lbl>
      </g>

      {/* Height + mounting height dimension (chain) */}
      <g className="hd-bp">
        <Ln
          d={`M${W + 60},0 L${DIM_X + 80},0 M${W + 60},${H} L${DIM_X + 80},${H}`}
          s={0.19}
          e={0.22}
          className="ln-thin"
        />
        <Ln
          d={`M${DIM_X},0 L${DIM_X},${FLOOR} ${arrow(DIM_X, 0, 0, -1)} ${arrow(DIM_X, H, 0, 1)} ${arrow(DIM_X, H, 0, -1)} ${arrow(DIM_X, FLOOR, 0, 1)}`}
          s={0.21}
          e={0.27}
        />
        <Lbl x={DIM_X + 80} y={H / 2} f={0.26} anchor="middle" rotate={90} className="lbl-lg">
          2700
        </Lbl>
        <Lbl x={DIM_X + 80} y={(H + FLOOR) / 2} f={0.27} anchor="middle" rotate={90} className="hd-minor">
          900
        </Lbl>
      </g>

      {/* Diagonal: 217" (the product photo marks each size this way) */}
      <g className="hd-bp">
        <Ln d={`M0,${H} L${W},0`} s={0.22} e={0.29} className="ln-thin" />
        <Lbl x={W * 0.62} y={H * 0.38 - 60} f={0.28} anchor="middle" rotate={diagAngle} className="lbl-lg">
          217″
        </Lbl>
      </g>

      {/* Cabinet callout, top-left cabinet: the one red element in the drawing */}
      <g className="hd-bp">
        <Ln d={`M0,0 L${CW},0 L${CW},${CH} L0,${CH} Z`} s={0.24} e={0.29} className="ln-strong ln-red" />
      </g>
      <g className="hd-bp hd-minor">
        <Ln d={`M${CW / 2},${CH} L${CW / 2},760 L-1400,760`} s={0.26} e={0.3} className="ln-thin ln-red" />
        <Lbl x={-1400} y={700} f={0.29} className="lbl-red lbl-lg">
          Cabinet 600 × 337.5
        </Lbl>
        <Lbl x={-1400} y={900} f={0.3} className="lbl-red">
          27″ · 16:9 · 64 per wall
        </Lbl>
      </g>

      {/* Pixel pitch callout */}
      <g className="hd-bp hd-minor">
        <Ln
          d={`M${spot.x + spot.r},${spot.y} A${spot.r},${spot.r} 0 1 1 ${spot.x - spot.r},${spot.y} A${spot.r},${spot.r} 0 1 1 ${spot.x + spot.r},${spot.y}`}
          s={0.27}
          e={0.3}
          className="ln-thin"
        />
        <Ln d={`M${spot.x - 42},${spot.y + 42} L3500,3150 L2500,3150`} s={0.29} e={0.32} className="ln-thin" />
        <Lbl x={2500} y={3100} f={0.32}>
          Pixel pitch 2.5 mm
        </Lbl>
        <Lbl x={2500} y={3320} f={0.33}>
          1920 × 1080
        </Lbl>
      </g>
    </>
  )
}

export default function Hero({ lang }: { lang: Lang }) {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const tileRefs = useRef<(HTMLDivElement | null)[]>([])
  const counterRef = useRef<HTMLSpanElement>(null)
  const counterRefM = useRef<HTMLSpanElement>(null)
  const [stage, setStage] = useState(0)
  const [ctas, setCtas] = useState(false)
  const [isStatic, setIsStatic] = useState(false)
  const stageRefState = useRef(0)
  const ctaRefState = useRef(false)
  const rtl = lang === 'ar'
  const rtlRef = useRef(rtl)
  rtlRef.current = rtl
  const copy = heroCopy[lang]
  const [compact, setCompact] = useState(false)
  const vbRef = useRef(VB_FULL)
  const vb = compact ? VB_COMPACT : VB_FULL
  vbRef.current = vb
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const on = () => setCompact(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const rerenderRef = useRef<(() => void) | null>(null)
  useEffect(() => {
    rerenderRef.current?.()
  }, [rtl, compact])

  useEffect(() => {
    const root = rootRef.current
    const stageEl = stageRef.current
    const svg = svgRef.current
    if (!root || !stageEl || !svg) return

    const q = <T extends Element>(sel: string) => Array.from(root.querySelectorAll<T>(sel))
    const draws = q<SVGPathElement>('[data-d]').map((el) => {
      const [s, e] = el.dataset.d!.split(',').map(Number)
      return { el, s, e }
    })
    const fades = q<HTMLElement | SVGElement>('[data-f]').map((el) => ({
      el,
      s: Number((el as HTMLElement).dataset.f),
    }))
    const bars = q<HTMLElement>('[data-bar]').map((el) => {
      const [s, e] = el.dataset.bar!.split(',').map(Number)
      return { el, s, e, axis: el.dataset.axis === 'y' ? 'Y' : 'X' }
    })
    const bp = q<SVGGElement>('.hd-bp')
    const plane = root.querySelector<HTMLElement>('.hd-plane')!
    const tiles = tileRefs.current

    const delays = () =>
      tiles.map((_, i) => {
        const c = i % COLS
        const r = Math.floor(i / COLS)
        const cc = rtlRef.current ? COLS - 1 - c : c
        const fromBottom = ROWS - 1 - r
        return ((cc + fromBottom) / (COLS + ROWS - 2)) * 0.82 + jitter(i) * 0.18
      })
    let tileDelay = delays()
    let lastRtl = rtlRef.current

    // Keep strokes and labels a constant on-screen size
    const sizeUnits = () => {
      const w = stageEl.getBoundingClientRect().width / (Number(stageEl.dataset.scale) || 1)
      if (w > 0) svg.style.setProperty('--u', String(vbRef.current.w / w))
    }
    sizeUnits()
    const ro = new ResizeObserver(sizeUnits)
    ro.observe(stageEl)

    const render = (p: number) => {
      if (lastRtl !== rtlRef.current) {
        lastRtl = rtlRef.current
        tileDelay = delays()
      }
      // 1. Drawing
      for (const d of draws) {
        const t = clamp((p - d.s) / (d.e - d.s))
        d.el.style.strokeDashoffset = String(1 - ease(t))
      }
      for (const f of fades) {
        f.el.style.opacity = String(clamp((p - f.s) / 0.035))
      }
      for (const b of bars) {
        const t = ease(clamp((p - b.s) / (b.e - b.s)))
        b.el.style.transform = `scale${b.axis}(${t})`
      }

      // 2. Lighting, cabinet by cabinet; a red outline marks each cabinet as it switches on
      const t = clamp((p - LIGHT_START) / (LIGHT_END - LIGHT_START))
      const w = 0.16
      let lit = 0
      for (let i = 0; i < tiles.length; i++) {
        const el = tiles[i]
        if (!el) continue
        const local = clamp((t * (1 + w) - tileDelay[i]) / w)
        if (local >= 0.5) lit++
        el.style.opacity = String(local >= 0.5 ? 0 : 1)
        ;(el.firstElementChild as HTMLElement).style.opacity = String(local > 0 && local < 1 ? 1 : 0)
      }
      const txt = `${lit} / 64`
      if (counterRef.current) counterRef.current.textContent = txt
      if (counterRefM.current) counterRefM.current.textContent = txt

      // 3. Final: drawing clears, a flat navy plane rises behind the wall, slight pull-back
      // The drawing clears first, then the plane rises, so lines never sit on the navy
      const f = ease(clamp((p - FINAL_START) / 0.18))
      const clear = clamp((p - FINAL_START) / 0.06)
      const rise = ease(clamp((p - FINAL_START - 0.05) / 0.15))
      for (const g of bp) g.style.opacity = String(1 - clear)
      plane.style.clipPath = `inset(${(1 - rise) * 100}% 0 0 0)`
      const scale = 1 - 0.05 * f
      stageEl.dataset.scale = String(scale)
      stageEl.style.transform = `scale(${scale})`

      const s = p < 0.33 ? 0 : p < 0.74 ? 1 : 2
      if (s !== stageRefState.current) {
        stageRefState.current = s
        setStage(s)
      }
      const c = p > 0.8
      if (c !== ctaRefState.current) {
        ctaRefState.current = c
        setCtas(c)
      }
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsStatic(true)
      render(1)
      rerenderRef.current = () => {
        sizeUnits()
        render(1)
      }
      return () => ro.disconnect()
    }

    let target = 0
    let current = 0
    let raf = 0
    const measure = () => {
      const rect = root.getBoundingClientRect()
      const total = root.offsetHeight - window.innerHeight
      target = total > 0 ? clamp(-rect.top / total) : 1
    }
    const tick = () => {
      current += (target - current) * 0.14
      if (Math.abs(target - current) < 0.0004) current = target
      render(current)
      raf = current === target ? 0 : requestAnimationFrame(tick)
    }
    const onScroll = () => {
      measure()
      if (!raf) raf = requestAnimationFrame(tick)
    }
    measure()
    current = target
    render(current)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    rerenderRef.current = () => {
      sizeUnits()
      render(current)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      rerenderRef.current = null
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  // Plane behind the wall: from just beside the wall out past the viewport edge (mirrored in Arabic)
  const planeX0 = rtl ? vb.x - 6000 : -420
  const planeX1 = rtl ? W + 420 : vb.x + vb.w + 6000
  const statusLabel = copy.steps[stage]

  return (
    <section ref={rootRef} className="hd-hero" data-static={isStatic} aria-label="Leyard MGP Complete video wall">
      <div className="hd-pin" dir={rtl ? 'rtl' : 'ltr'} lang={lang}>
        {/* Headline: large, top left, changes with progress */}
        <div className="absolute inset-x-5 top-[88px] z-10 sm:inset-x-10 lg:start-[5vw] lg:end-auto lg:top-[15vh] lg:w-[60vw]">
          <div className="hd-copy-stack">
            {copy.stages.map((s, i) => (
              <h1
                key={i}
                data-on={stage === i}
                className="hd-display text-[24px] leading-[1.12] sm:text-[34px] lg:text-[clamp(30px,3.3vw,56px)]"
              >
                {s.h}
              </h1>
            ))}
          </div>
        </div>

        {/* Left column (desktop): body copy and CTAs up top, title block at the foot */}
        <div className="absolute start-[5vw] top-[40vh] bottom-[6vh] z-10 hidden w-[28vw] max-w-[420px] flex-col justify-between lg:flex">
          <div>
            <div className="hd-copy-stack">
              {copy.stages.map((s, i) => (
                <p key={i} data-on={stage === i} className="text-[17px] leading-relaxed text-[#0f1b33]/75">
                  {s.s}
                </p>
              ))}
            </div>
            <div className="hd-ctas mt-8 flex flex-wrap gap-3" data-on={ctas || isStatic}>
              <a href="#contact" className="hd-btn hd-btn-red">
                {copy.primary}
                <span aria-hidden>{rtl ? '←' : '→'}</span>
              </a>
              <a href="#products" className="hd-btn hd-btn-line">
                {copy.secondary}
              </a>
            </div>
          </div>

          {/* Title block, drawn like the corner of an engineering sheet */}
          <div dir="ltr" className="relative text-[13px]">
            <span className="absolute inset-x-0 top-0 h-px origin-left bg-[#0f1b33]" data-bar="0.28,0.33" />
            <span className="absolute inset-x-0 bottom-0 h-px origin-right bg-[#0f1b33]" data-bar="0.28,0.33" />
            <span className="absolute inset-y-0 left-0 w-px origin-bottom bg-[#0f1b33]" data-bar="0.3,0.34" data-axis="y" />
            <span className="absolute inset-y-0 right-0 w-px origin-top bg-[#0f1b33]" data-bar="0.3,0.34" data-axis="y" />
            <div className="grid grid-cols-2">
              <div className="col-span-2 flex items-center justify-between border-b border-[#0f1b33]/20 px-3.5 py-3" data-f={0.3} style={{ opacity: 0 }}>
                <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[15px] w-auto" />
                <span className="text-[12px] text-[#0f1b33]/55">Drawing 001</span>
              </div>
              <Cell label="Product" value="MGP Complete 217″" f={0.31} border />
              <Cell label="Size" value="4.8 × 2.7 m" f={0.31} />
              <div className="border-e border-[#0f1b33]/20 px-3.5 py-2.5" data-f={0.32} style={{ opacity: 0 }}>
                <div className="text-[11px] text-[#0f1b33]/55">Cabinets lit</div>
                <span ref={counterRef} className="font-semibold tabular-nums">
                  0 / 64
                </span>
              </div>
              <div className="px-3.5 py-2.5" data-f={0.33} style={{ opacity: 0 }}>
                <div className="text-[11px] text-[#0f1b33]/55">Stage</div>
                <span className={`font-semibold ${stage === 2 ? 'text-[#af272f]' : ''}`} dir={rtl ? 'rtl' : 'ltr'}>
                  {statusLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stage: drawing, navy plane and wall */}
        <div className="absolute inset-x-4 top-[22%] bottom-[230px] flex items-center justify-center sm:inset-x-10 sm:top-[28%] sm:bottom-[220px] lg:start-[31vw] lg:end-[4vw] lg:top-[38vh] lg:bottom-[6vh] lg:items-end lg:justify-end">
          <div
            ref={stageRef}
            className="hd-stage"
            style={{
              width: compact ? '100%' : `min(100%, calc(56svh * ${(vb.w / vb.h).toFixed(4)}))`,
              aspectRatio: `${vb.w} / ${vb.h}`,
            }}
          >
            <div
              className="hd-plane"
              style={{
                left: `${((planeX0 - vb.x) / vb.w) * 100}%`,
                width: `${((planeX1 - planeX0) / vb.w) * 100}%`,
                top: 0,
                height: `${((FLOOR - vb.y) / vb.h) * 100}%`,
              }}
            />
            <div
              className="hd-wall"
              style={{
                left: `${(-vb.x / vb.w) * 100}%`,
                top: `${(-vb.y / vb.h) * 100}%`,
                width: `${(W / vb.w) * 100}%`,
                height: `${(H / vb.h) * 100}%`,
              }}
            >
              <video src="/shared/leyardme/intro-video.mp4" autoPlay muted loop playsInline preload="auto" aria-hidden />
              {Array.from({ length: COLS * ROWS }, (_, i) => {
                const c = i % COLS
                const r = Math.floor(i / COLS)
                return (
                  <div
                    key={i}
                    ref={(el) => {
                      tileRefs.current[i] = el
                    }}
                    className="hd-tile"
                    style={{
                      left: `${(c * 100) / COLS}%`,
                      top: `${(r * 100) / ROWS}%`,
                      width: `calc(${100 / COLS}% + 1px)`,
                      height: `calc(${100 / ROWS}% + 1px)`,
                    }}
                  >
                    <u />
                  </div>
                )
              })}
            </div>
            <svg
              ref={svgRef}
              className="hd-svg"
              direction="ltr"
              viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
              preserveAspectRatio="xMidYMid meet"
              aria-hidden
            >
              <Drawing />
            </svg>
          </div>
        </div>

        {/* Phone and tablet: copy, CTAs and counter under the drawing */}
        <div className="absolute inset-x-5 bottom-6 z-10 sm:inset-x-10 lg:hidden">
          <p className="text-[13px] text-[#0f1b33]/60">
            MGP Complete 217″ · <span ref={counterRefM} className="tabular-nums">0 / 64</span>
          </p>
          <div className="hd-copy-stack mt-2">
            {copy.stages.map((s, i) => (
              <p key={i} data-on={stage === i} className="text-[15px] leading-relaxed text-[#0f1b33]/80">
                {s.s}
              </p>
            ))}
          </div>
          <div className="hd-ctas mt-4 flex flex-wrap gap-2.5" data-on={ctas || isStatic}>
            <a href="#contact" className="hd-btn hd-btn-red !px-4 !py-3 !text-[14px]">
              {copy.primary}
            </a>
            <a href="#products" className="hd-btn hd-btn-line !px-4 !py-3 !text-[14px]">
              {copy.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Cell({ label, value, f, border }: { label: string; value: string; f: number; border?: boolean }) {
  return (
    <div
      className={`border-b border-[#0f1b33]/20 px-3.5 py-2.5 ${border ? 'border-e' : ''}`}
      data-f={f}
      style={{ opacity: 0 }}
    >
      <div className="text-[11px] text-[#0f1b33]/55">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  )
}
