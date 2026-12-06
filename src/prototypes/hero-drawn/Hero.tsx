import { useEffect, useRef, useState } from 'react'
import { heroCopy, type Lang } from './content'

/*
 * Approach B, "Drawn, then lit".
 *
 * Product: Leyard MGP Complete, 217" size. Traced from
 * /shared/leyardme/product-mgp-complete.webp (four flat 16:9 walls, 108" to 217",
 * thin dark bezel, wall mounted above floor, diagonal size line, person for scale).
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
const VB_FULL = { x: -1500, y: -650, w: 7000, h: 4550 }
const VB_COMPACT = { x: -260, y: -600, w: 5860, h: 4320 }
const VB_X = VB_FULL.x
const VB_W = VB_FULL.w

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

// Arrowhead as a tiny open chevron path at (x,y) pointing in direction (dx,dy)
function arrow(x: number, y: number, dx: number, dy: number, size = 70) {
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  const px = -uy
  const py = ux
  const bx = x - ux * size
  const by = y - uy * size
  return `M${bx + px * size * 0.35},${by + py * size * 0.35} L${x},${y} L${bx - px * size * 0.35},${by - py * size * 0.35}`
}

function Drawing() {
  const vLines = Array.from({ length: COLS - 1 }, (_, i) => (i + 1) * CW)
  const hLines = Array.from({ length: ROWS - 1 }, (_, i) => (i + 1) * CH)

  // Floor hatch as one path so it draws left to right
  let hatch = ''
  for (let x = VB_X; x < VB_X + VB_W; x += 140) hatch += `M${x},${FLOOR + 90} L${x + 90},${FLOOR} `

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

  // Diagonal size line, bottom left to top right, like the photo
  const diagAngle = (-Math.atan2(H, W) * 180) / Math.PI

  // Pixel pitch magnifier
  const mag = { x: 3150, y: 3170, r: 260 }
  const spot = { x: 3900, y: 2480, r: 70 }
  const mdx = spot.x - mag.x
  const mdy = spot.y - mag.y
  const md = Math.hypot(mdx, mdy)
  const leadA = { x: mag.x + (mdx / md) * mag.r, y: mag.y + (mdy / md) * mag.r }
  const leadB = { x: spot.x - (mdx / md) * spot.r, y: spot.y - (mdy / md) * spot.r }

  const DIM_Y = -300
  const DIM_X = 5250

  return (
    <>
      <defs>
        <pattern id="hd-pitch" width="64" height="64" patternUnits="userSpaceOnUse">
          <rect x="10" y="10" width="40" height="40" rx="6" fill="#8fdcea" fillOpacity="0.85" />
        </pattern>
        <clipPath id="hd-mag-clip">
          <circle cx={mag.x} cy={mag.y} r={mag.r - 10} />
        </clipPath>
      </defs>

      {/* Floor */}
      <g className="hd-bp">
        <Ln d={`M${VB_X},${FLOOR} L${VB_X + VB_W},${FLOOR}`} s={0} e={0.06} />
        <Ln d={hatch} s={0.03} e={0.1} className="ln-thin hd-minor" />
        <Lbl x={VB_X + 40} y={FLOOR + 200} f={0.08} className="hd-minor">
          FFL ±0.000
        </Lbl>
      </g>

      {/* Centre lines (dash-dot, faded in) */}
      <g className="hd-bp">
        <path
          data-f={0.1}
          opacity={0}
          d={`M${W / 2},${-520} L${W / 2},${FLOOR + 120} M${-180},${H / 2} L${W + 180},${H / 2}`}
          fill="none"
          stroke="#8fdcea"
          strokeOpacity={0.35}
          strokeDasharray="120 40 20 40"
          style={{ strokeWidth: 'calc(var(--u, 6) * 0.8px)' }}
        />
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
          <Ln key={`h${y}`} d={`M0,${H - y + 0} L${W},${H - y}`} s={0.12 + i * 0.012} e={0.18 + i * 0.012} className="ln-thin" />
        ))}
      </g>

      {/* Outer frame (bezel), starts bottom left, runs clockwise */}
      <g className="hd-bp">
        <Ln d={`M0,${H} L0,0 L${W},0 L${W},${H} Z`} s={0.02} e={0.12} className="ln-strong" />
        <Ln d={`M-30,${H + 30} L-30,-30 L${W + 30},-30 L${W + 30},${H + 30} Z`} s={0.06} e={0.14} className="ln-thin" />
      </g>

      {/* Width dimension */}
      <g className="hd-bp">
        <Ln d={`M0,-60 L0,${DIM_Y - 80} M${W},-60 L${W},${DIM_Y - 80}`} s={0.17} e={0.2} className="ln-thin" />
        <Ln
          d={`M0,${DIM_Y} L${W},${DIM_Y} ${arrow(0, DIM_Y, -1, 0)} ${arrow(W, DIM_Y, 1, 0)}`}
          s={0.19}
          e={0.25}
        />
        <Ln
          d={vLines.map((x) => `M${x},${DIM_Y - 35} L${x},${DIM_Y + 35}`).join(' ')}
          s={0.22}
          e={0.26}
          className="ln-thin hd-minor"
        />
        <Lbl x={W / 2} y={DIM_Y - 70} f={0.24} anchor="middle" className="lbl-lg">
          4800
        </Lbl>
        <Lbl x={CW / 2} y={DIM_Y + 130} f={0.26} anchor="middle" className="hd-minor">
          600
        </Lbl>
      </g>

      {/* Height + mounting height dimension (chain) */}
      <g className="hd-bp">
        <Ln
          d={`M${W + 60},0 L${DIM_X + 80},0 M${W + 60},${H} L${DIM_X + 80},${H} M${W + 60},${FLOOR} L${DIM_X + 80},${FLOOR}`}
          s={0.19}
          e={0.22}
          className="ln-thin"
        />
        <Ln
          d={`M${DIM_X},0 L${DIM_X},${FLOOR} ${arrow(DIM_X, 0, 0, -1)} ${arrow(DIM_X, H, 0, 1)} ${arrow(DIM_X, H, 0, -1)} ${arrow(DIM_X, FLOOR, 0, 1)}`}
          s={0.21}
          e={0.27}
        />
        <Lbl x={DIM_X + 70} y={H / 2} f={0.26} anchor="middle" rotate={90} className="lbl-lg">
          2700
        </Lbl>
        <Lbl x={DIM_X + 70} y={(H + FLOOR) / 2} f={0.27} anchor="middle" rotate={90} className="hd-minor">
          900 AFF
        </Lbl>
      </g>

      {/* Diagonal: 217" */}
      <g className="hd-bp">
        <Ln d={`M0,${H} L${W},0`} s={0.22} e={0.29} className="ln-thin" />
        <Lbl
          x={W * 0.62}
          y={H * 0.38 - 60}
          f={0.28}
          anchor="middle"
          rotate={diagAngle}
          className="lbl-lg"
        >
          217″ DIAGONAL
        </Lbl>
      </g>

      {/* Cabinet callout, top-left cabinet */}
      <g className="hd-bp">
        <Ln d={`M0,0 L${CW},0 L${CW},${CH} L0,${CH} Z`} s={0.24} e={0.29} className="ln-strong ln-red" />
      </g>
      <g className="hd-bp hd-minor">
        <Ln d={`M${CW / 2},${CH / 2} L-260,760 L-1400,760`} s={0.26} e={0.3} className="ln-thin ln-red" />
        <circle cx={CW / 2} cy={CH / 2} r={22} className="dot" data-f={0.27} style={{ opacity: 0, fill: '#ff6b73' }} />
        <Lbl x={-1400} y={700} f={0.29} className="lbl-red lbl-lg">
          CABINET 600 × 337.5
        </Lbl>
        <Lbl x={-1400} y={880} f={0.3} className="lbl-red hd-minor">
          27″ · 16:9 · 8 × 8 = 64
        </Lbl>
      </g>

      {/* Pixel pitch magnifier */}
      <g className="hd-bp hd-minor">
        <Ln
          d={`M${spot.x + spot.r},${spot.y} A${spot.r},${spot.r} 0 1 1 ${spot.x - spot.r},${spot.y} A${spot.r},${spot.r} 0 1 1 ${spot.x + spot.r},${spot.y}`}
          s={0.27}
          e={0.3}
          className="ln-thin"
        />
        <Ln d={`M${leadB.x},${leadB.y} L${leadA.x},${leadA.y}`} s={0.29} e={0.31} className="ln-thin" />
        <Ln
          d={`M${mag.x + mag.r},${mag.y} A${mag.r},${mag.r} 0 1 1 ${mag.x - mag.r},${mag.y} A${mag.r},${mag.r} 0 1 1 ${mag.x + mag.r},${mag.y}`}
          s={0.29}
          e={0.33}
        />
        <g clipPath="url(#hd-mag-clip)" data-f={0.32} style={{ opacity: 0 }}>
          <rect x={mag.x - mag.r} y={mag.y - mag.r} width={mag.r * 2} height={mag.r * 2} fill="url(#hd-pitch)" opacity={0.55} />
        </g>
        <Lbl x={mag.x + mag.r + 80} y={mag.y - 20} f={0.33} className="lbl-lg">
          P2.5 mm PITCH
        </Lbl>
        <Lbl x={mag.x + mag.r + 80} y={mag.y + 130} f={0.34}>
          1920 × 1080 · FULL HD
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
  const barRef = useRef<HTMLDivElement>(null)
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
    const sheet = root.querySelector<HTMLElement>('.hd-sheet')!
    const dark = root.querySelector<HTMLElement>('.hd-dark')!
    const frame = root.querySelector<HTMLElement>('.hd-frame')!
    const glow = root.querySelector<HTMLElement>('.hd-glow')!
    const floor = root.querySelector<HTMLElement>('.hd-floor')!
    const hint = root.querySelector<HTMLElement>('.hd-scrollhint')
    const tb = root.querySelector<HTMLElement>('.hd-titleblock')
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

      // 2. Lighting, cabinet by cabinet
      const t = clamp((p - LIGHT_START) / (LIGHT_END - LIGHT_START))
      const w = 0.22
      let lit = 0
      for (let i = 0; i < tiles.length; i++) {
        const el = tiles[i]
        if (!el) continue
        const local = clamp((t * (1 + w) - tileDelay[i]) / w)
        if (local >= 0.5) lit++
        el.style.opacity = String(1 - ease(local))
        const flash = Math.sin(Math.PI * local)
        ;(el.firstElementChild as HTMLElement).style.opacity = String(flash * 0.9)
        ;(el.lastElementChild as HTMLElement).style.opacity = String(flash)
      }
      const txt = `${String(lit).padStart(2, '0')} / 64`
      if (counterRef.current) counterRef.current.textContent = txt
      if (counterRefM.current) counterRefM.current.textContent = txt

      // 3. Final: blueprint recedes, camera pulls back, room goes dark
      const f = ease(clamp((p - FINAL_START) / 0.2))
      for (const g of bp) g.style.opacity = String(1 - 0.9 * f)
      sheet.style.opacity = String(1 - f)
      frame.style.opacity = String(1 - f)
      dark.style.opacity = String(f)
      glow.style.opacity = String(Math.max(t * 0.5, f))
      floor.style.opacity = String(f)
      const scale = 1.02 - 0.1 * f
      stageEl.dataset.scale = String(scale)
      stageEl.style.transform = `translateY(${f * -1.5}%) scale(${scale})`
      if (hint) hint.style.opacity = String(1 - clamp(p / 0.06))
      if (tb) tb.style.opacity = String(1 - 0.35 * f)
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`

      const s = p < 0.33 ? 0 : p < 0.72 ? 1 : 2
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

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) {
      setIsStatic(true)
      render(1)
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
    // Re-render when language flips (wave direction)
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

  const steps = copy.steps

  return (
    <section ref={rootRef} className="hd-hero" data-static={isStatic} aria-label="Leyard MGP Complete video wall">
      <div className="hd-pin" dir={rtl ? 'rtl' : 'ltr'}>
        <div className="hd-sheet" />
        <div className="hd-dark" />
        <div className="hd-frame">
          <i />
          <i />
          <i />
          <i />
        </div>

        {/* Copy */}
        <div
          dir={rtl ? 'rtl' : 'ltr'}
          lang={lang}
          className="absolute inset-x-5 top-[92px] z-10 sm:inset-x-10 lg:inset-x-auto lg:start-[6vw] lg:top-1/2 lg:w-[36vw] lg:max-w-[540px] lg:-translate-y-1/2"
        >
          <p className={`text-[#8fdcea]/80 ${rtl ? 'text-[13px]' : 'hd-mono text-[11px] tracking-[0.18em] uppercase'}`}>{copy.eyebrow}</p>
          <div className="hd-copy-stack mt-4 lg:mt-6">
            {copy.stages.map((s, i) => (
              <div key={i} data-on={stage === i}>
                <h1 className="hd-display text-[26px] leading-[1.15] sm:text-[34px] lg:text-[clamp(30px,3.1vw,50px)]">
                  {s.h}
                </h1>
                <p className="mt-3 max-w-[460px] text-[14px] leading-relaxed text-white/70 sm:text-base lg:mt-5 lg:text-[17px]">
                  {s.s}
                </p>
              </div>
            ))}
          </div>
          <div className="hd-ctas mt-5 flex flex-wrap gap-3 lg:mt-8" data-on={ctas || isStatic}>
            <a href="#contact" className="hd-btn hd-btn-red">
              {copy.primary}
              <span aria-hidden>{rtl ? '←' : '→'}</span>
            </a>
            <a href="#products" className="hd-btn hd-btn-ghost">
              {copy.secondary}
            </a>
          </div>
        </div>

        {/* Stage: drawing + wall */}
        <div className="absolute inset-x-3 top-[34%] bottom-[70px] flex items-center justify-center sm:top-[28%] lg:inset-x-auto lg:start-[40vw] lg:end-[2.5vw] lg:top-[76px] lg:bottom-[165px]">
          <div
            ref={stageRef}
            className="hd-stage relative"
            style={{
              width: `min(100%, calc((100svh - 250px) * ${(vb.w / vb.h).toFixed(4)}))`,
              aspectRatio: `${vb.w} / ${vb.h}`,
              position: 'relative',
            }}
          >
            <div className="hd-glow" />
            <div className="hd-floor" />
            <div
              className="hd-wall"
              style={{
                left: `${(-vb.x / vb.w) * 100}%`,
                top: `${(-vb.y / vb.h) * 100}%`,
                width: `${(W / vb.w) * 100}%`,
                height: `${(H / vb.h) * 100}%`,
              }}
            >
              <video
                src="/shared/leyardme/intro-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden
              />
              <div className="px" />
              <div className="sheen" />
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
                    <b />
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

        {/* Steps + progress, desktop */}
        <div
          dir={rtl ? 'rtl' : 'ltr'}
          className="absolute start-[6vw] bottom-10 z-10 hidden w-[30vw] max-w-[420px] lg:block"
        >
          <div className="flex justify-between">
            {steps.map((label, i) => (
              <div
                key={label}
                className={`hd-step ${rtl ? 'text-[13px]' : 'hd-mono text-[11px] tracking-[0.14em] uppercase'} ${stage >= i ? 'text-white' : 'text-white/35'}`}
              >
                <span className={stage >= i ? 'text-[#d23a43]' : ''}>0{i + 1}</span> {label}
              </div>
            ))}
          </div>
          <div className="mt-3 h-px bg-white/15">
            <div
              ref={barRef}
              className="h-px bg-[#d23a43]"
              style={{ transform: 'scaleX(0)', transformOrigin: rtl ? 'right' : 'left' }}
            />
          </div>
        </div>

        {/* Title block (engineering sheet), desktop */}
        <div dir="ltr" className={`hd-titleblock hd-mono absolute bottom-8 ${rtl ? 'left-8' : 'right-8'} z-10 hidden w-[340px] text-[10.5px] tracking-[0.08em] text-[#8fdcea] uppercase lg:block`}>
          <div className="relative">
            <span className="absolute inset-x-0 top-0 h-px origin-left bg-[#8fdcea]/60" data-bar="0.28,0.33" />
            <span className="absolute inset-x-0 bottom-0 h-px origin-right bg-[#8fdcea]/60" data-bar="0.28,0.33" />
            <span className="absolute inset-y-0 left-0 w-px origin-bottom bg-[#8fdcea]/60" data-bar="0.3,0.34" data-axis="y" />
            <span className="absolute inset-y-0 right-0 w-px origin-top bg-[#8fdcea]/60" data-bar="0.3,0.34" data-axis="y" />
            <div className="grid grid-cols-[1fr_1fr]">
              <div className="col-span-2 flex items-center justify-between border-b border-[#8fdcea]/20 px-3 py-2.5" data-f={0.3} style={{ opacity: 0 }}>
                <img src="/shared/leyardme/logo-white.png" alt="Leyard Middle East" className="h-[15px] w-auto opacity-90" />
                <span className="text-white/60">MGP Complete · DWG 001</span>
              </div>
              <Row label="Size" value={'217″ · 4.8 × 2.7 m'} f={0.32} />
              <Row label="Pitch" value="P2.5 · 1080p" f={0.32} />
              <div className="border-e border-[#8fdcea]/20 px-3 py-2" data-f={0.33} style={{ opacity: 0 }}>
                <div className="text-[9px] text-[#8fdcea]/50">Cabinets</div>
                <span ref={counterRef} className="text-[13px] text-white tabular-nums">
                  00 / 64
                </span>
              </div>
              <div className="px-3 py-2" data-f={0.34} style={{ opacity: 0 }}>
                <div className="text-[9px] text-[#8fdcea]/50">Status</div>
                <span className={`text-[13px] ${stage === 2 ? 'text-[#ff6b73]' : 'text-white'}`}>
                  {['Drawing', 'Manufacture', 'Live'][stage]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact title block, phone and tablet */}
        <div dir="ltr" className="hd-mono absolute inset-x-4 bottom-5 z-10 flex items-center justify-between border border-[#8fdcea]/30 px-3 py-2 text-[10px] tracking-[0.08em] text-[#8fdcea] uppercase lg:hidden">
          <span>MGP Complete 217″</span>
          <span>
            Cabinets{' '}
            <span ref={counterRefM} className="text-white tabular-nums">
              00 / 64
            </span>
          </span>
          <span className={stage === 2 ? 'text-[#ff6b73]' : 'text-white'}>{['Drawing', 'Manufacture', 'Live'][stage]}</span>
        </div>

        {/* Scroll hint */}
        <div className="hd-scrollhint pointer-events-none absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <span />
          <p className={`text-white/50 ${rtl ? 'text-[12px]' : 'hd-mono text-[10px] tracking-[0.2em] uppercase'}`} lang={lang}>
            {copy.scroll}
          </p>
        </div>
      </div>
    </section>
  )
}

function Row({ label, value, f }: { label: string; value: string; f: number }) {
  return (
    <div
      className="border-b border-[#8fdcea]/20 px-3 py-2 even:border-e"
      data-f={f}
      style={{ opacity: 0 }}
    >
      <div className="text-[9px] text-[#8fdcea]/50">{label}</div>
      <div className="text-white">{value}</div>
    </div>
  )
}
