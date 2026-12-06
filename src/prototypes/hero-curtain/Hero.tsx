import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { copy } from './copy'

/*
 * Approach D, "The Curtain": the wall spells the place.
 * "Made in" is set in type. Beside it, a large wall of LED modules is drawn,
 * with ragged, stepped edges and nothing on it yet. As the stepped curtain line
 * rises, modules switch on: the ones inside the letters light up, the rest fall
 * away, and the wall reads SAUDI / ARABIA, with one red module as the full stop.
 *
 * Layers: paper, flat grey below the curtain, the module drawing (each module
 * fades as it turns), the lit letter modules (clipped to the modules that are on).
 */

// 5x7 module lettering (I is 3 wide)
const GLYPHS: Record<string, string[]> = {
  S: ['.###.', '#...#', '#....', '.###.', '....#', '#...#', '.###.'],
  A: ['..#..', '.#.#.', '#...#', '#...#', '#####', '#...#', '#...#'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  I: ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  '.': ['.', '.', '.', '.', '.', '.', '#'],
}

/** Module coordinates lit by a word set at (col, row). */
function word(text: string, col: number, row: number, out: Map<string, 'on' | 'red'>) {
  let x = col
  for (const ch of text) {
    const g = GLYPHS[ch]
    g.forEach((line, r) => line.split('').forEach((m, c) => m === '#' && out.set(`${row + r}-${x + c}`, ch === '.' ? 'red' : 'on')))
    x += g[0].length + 1
  }
  return x - 1
}

const hash = (r: number, c: number) => {
  let h = (r * 374761393 + c * 668265263) | 0
  h = (h ^ (h >>> 13)) * 1274126177
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

const GAP_RATIO = 0.14
const TILE_MS = 300
const NAVY = '#112228'
const RED = '#af272f'

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.7 + t * 0.3
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

type Cell = { x: number; y: number; s: number; r: number; c: number; lit: '' | 'on' | 'red' }
type Layout = { cells: Cell[]; top: number; W: number; H: number; x0: number; p: number; cols: number; rows: number; lowerStart: number }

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

/** Flat from the left edge, a soft step down past the middle, flat to the right edge. */
function geometry(W: number, H: number, mobile: boolean) {
  const xs = W * (mobile ? 0.5 : 0.57)
  const sw = mobile ? Math.max(90, W * 0.22) : Math.min(260, Math.max(150, W * 0.13))
  const D = mobile ? Math.max(40, H * 0.06) : Math.min(120, Math.max(60, H * 0.1))
  return { xs, sw, D }
}

function layoutFor(W: number, H: number, mobile: boolean): Layout {
  // Grid in modules. SAUDI on top; ARABIA below, stepped in to the right.
  const COLS = mobile ? 38 : 43
  const ROWS = 18
  const lit = new Map<string, 'on' | 'red'>()
  word('SAUDI', mobile ? 1 : 3, 2, lit)
  word('ARABIA.', mobile ? 2 : 7, 10, lit)
  // Lower half of the wall starts further right: an unfinished staircase.
  const lowerStart = mobile ? 2 : 7

  const p = mobile ? (W * 1.0) / COLS : Math.min((W * 0.74) / COLS, (H * 0.5) / ROWS)
  const x0 = W - COLS * p + p * GAP_RATIO
  const top = mobile ? Math.max(180, H * 0.22) : Math.max(210, H * 0.25)
  const s = p * (1 - GAP_RATIO)

  const cells: Cell[] = []
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const key = `${r}-${c}`
      const l = lit.get(key) ?? ''
      if (!l) {
        if (r >= 9 && c < lowerStart) continue
        // ragged, stepped edges and a few gaps
        const edge = Math.min(r, r >= 9 ? c - lowerStart : c)
        if (r <= 1 && c < 6 - r * 3) continue
        if (hash(r, c) < (edge < 2 ? 0.35 : 0.05)) continue
        if (r === ROWS - 1 && hash(c, r) < 0.5) continue
      }
      cells.push({ x: x0 + c * p, y: top + r * p, s, r, c, lit: l })
    }
  }
  return { cells, top, W, H, x0, p, cols: COLS, rows: ROWS, lowerStart }
}

export default function Hero() {
  const mobile = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const greyRef = useRef<HTMLDivElement>(null)
  const litRef = useRef<SVGSVGElement>(null)
  const drawRef = useRef<SVGSVGElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const lineSvgRef = useRef<SVGSVGElement>(null)
  const [layout, setLayout] = useState<Layout | null>(null)

  useLayoutEffect(() => {
    const sticky = stickyRef.current
    if (!sticky) return
    const measure = () => setLayout(layoutFor(sticky.clientWidth, sticky.clientHeight, mobile))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(sticky)
    return () => ro.disconnect()
  }, [mobile])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const grey = greyRef.current
    const lit = litRef.current
    const draw = drawRef.current
    if (!section || !grey || !lit || !draw || !layout) return
    const { cells, W, H } = layout
    const rects = Array.from(draw.querySelectorAll<SVGRectElement>('rect[data-i]'))
    const rev = new Float32Array(cells.length).fill(reduced ? 1 : 0)
    const shown = new Float32Array(cells.length).fill(-1)
    let raf = 0
    let prev = 0

    const tick = (now: number) => {
      raf = 0
      const dt = prev ? Math.min(64, now - prev) : 16
      prev = now
      const rect = section.getBoundingClientRect()
      const p = reduced ? 1 : clamp(-rect.top / Math.max(1, rect.height - H))

      const { xs, sw, D } = geometry(W, H, mobile)
      const start = H - (mobile ? 18 : 14)
      const end = mobile ? layout.top - 24 : -6
      const yR = start + (end - start) * ease(clamp((p - 0.02) / 0.86))
      const yL = yR - D
      const k = sw / 2
      const edge = `M -4 ${yL} L ${xs} ${yL} C ${xs + k} ${yL} ${xs + sw - k} ${yR} ${xs + sw} ${yR} L ${W + 4} ${yR}`
      grey.style.clipPath = p >= 0.995 ? 'none' : `path('${edge} L ${W + 4} ${H + 4} L -4 ${H + 4} Z')`
      lineRef.current?.setAttribute('d', edge)
      if (lineSvgRef.current) lineSvgRef.current.style.opacity = p > 0.92 ? '0' : '1'

      const yAt = (x: number) => {
        if (x <= xs) return yL
        if (x >= xs + sw) return yR
        const t = (x - xs) / sw
        return yL + D * t * t * (3 - 2 * t)
      }

      let d = ''
      let moving = false
      cells.forEach((cell, i) => {
        const target = yAt(cell.x + cell.s / 2) < cell.y + cell.s * 0.3 ? 1 : 0
        if (rev[i] !== target) {
          const a = dt / TILE_MS
          rev[i] = target > rev[i] ? Math.min(1, rev[i] + a) : Math.max(0, rev[i] - a)
          moving = true
        }
        const on = easeOut(rev[i])
        // the drawn module falls away as it turns
        const o = Math.round((1 - on) * 100) / 100
        if (shown[i] !== o) {
          rects[i]?.style.setProperty('opacity', String(o))
          shown[i] = o
        }
        if (cell.lit && on > 0.001) {
          const y0 = cell.y + cell.s * (1 - on)
          d += `M ${cell.x} ${y0} H ${cell.x + cell.s} V ${cell.y + cell.s} H ${cell.x} Z `
        }
      })
      lit.style.clipPath = d ? `path('${d}')` : 'inset(100% 0 0 0)'
      if (moving) req()
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    req()
    window.addEventListener('scroll', req, { passive: true })
    return () => {
      window.removeEventListener('scroll', req)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [layout, mobile, reduced])

  const drawing = useMemo(() => {
    if (!layout) return null
    const maxC = Math.max(...layout.cells.map((c) => c.c))
    // the wall draws itself in from the top-right corner
    return (
      <svg ref={drawRef} className="hc-sk pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {layout.cells.map((c, i) => (
          <rect
            key={`${c.r}-${c.c}`}
            data-i={i}
            x={c.x + 0.5}
            y={c.y + 0.5}
            width={c.s - 1}
            height={c.s - 1}
            pathLength={1}
            className="hc-draw hc-cab"
            style={{ ['--d' as string]: `${(maxC - c.c + c.r) * 0.018}s` }}
          />
        ))}
      </svg>
    )
  }, [layout])

  const litCells = useMemo(
    () =>
      layout && (
        <svg ref={litRef} className="pointer-events-none absolute inset-0 h-full w-full" style={{ clipPath: 'inset(100% 0 0 0)' }} aria-hidden>
          {layout.cells
            .filter((c) => c.lit)
            .map((c) => (
              <rect key={`${c.r}-${c.c}`} x={c.x} y={c.y} width={c.s} height={c.s} fill={c.lit === 'red' ? RED : NAVY} />
            ))}
        </svg>
      ),
    [layout],
  )

  return (
    <section
      ref={sectionRef}
      id="hc-hero"
      className="relative"
      style={{ height: reduced ? '100svh' : mobile ? '230svh' : '280svh' }}
      aria-label="Made in Saudi Arabia"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[var(--hc-paper)] text-[var(--hc-navy)]">
        <div ref={greyRef} className="absolute inset-0 bg-[var(--hc-grey)]" style={{ clipPath: 'inset(100% 0 0 0)' }} />
        {drawing}
        {litCells}

        <svg ref={lineSvgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path ref={lineRef} fill="none" stroke="var(--hc-red)" strokeWidth="2" />
        </svg>

        {/* "Made in" in type; the wall says the rest. The full phrase stays readable for screen readers. */}
        <h1 className="sr-only">Made in Saudi Arabia</h1>
        <p
          aria-hidden
          className={`hc-display absolute z-10 leading-[0.8] ${
            mobile ? 'left-5 top-[96px] text-[40px]' : 'left-[max(24px,5vw)] top-[max(104px,12svh)] text-[clamp(56px,min(6.4vw,11svh),116px)]'
          }`}
        >
          Made in
        </p>

        {layout && mobile && (
          <div className="absolute inset-x-5 z-10" style={{ top: layout.top + layout.rows * layout.p + 24 }}>
            <p className="text-[20px] leading-[1.35]">{copy.lede}</p>
            <Actions className="mt-6" />
          </div>
        )}

        {layout && !mobile && <DesktopCopy layout={layout} />}
      </div>
    </section>
  )
}

/**
 * The paragraph starts beside the first A of ARABIA and runs on under it:
 * a float the size of that letter makes the text wrap around it.
 */
function DesktopCopy({ layout }: { layout: Layout }) {
  const { x0, p, top, W, lowerStart, cols } = layout
  const gap = p * GAP_RATIO
  const left = Math.max(24, W * 0.05)
  const aLeft = x0 + lowerStart * p
  const aRight = x0 + (lowerStart + 5) * p - gap
  const start = top + 14.6 * p // level with the lower part of the A
  const aBottom = top + 17 * p - gap
  const width = aRight + p * 4 - left
  const floatW = left + width - (aLeft - 28)
  const dotRight = x0 + (cols - 1) * p - gap
  return (
    <>
      <p
        className="absolute z-10 text-[clamp(20px,min(1.95vw,3.4svh),36px)] leading-[1.28]"
        style={{ left, top: start - 6, width }}
      >
        <span aria-hidden className="float-right" style={{ width: floatW, height: aBottom - start + 18 }} />
        {copy.lede}
      </p>
      <Actions className="absolute z-10 justify-end" style={{ right: W - dotRight, top: aBottom + 30 }} />
    </>
  )
}

function Actions({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`} style={style}>
      <a href="#about" className="text-[15px] font-medium underline decoration-1 underline-offset-[5px]">
        {copy.link}
      </a>
      <a
        href="#contact"
        className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--hc-red)] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#93212a]"
      >
        {copy.cta}
        <span aria-hidden>→</span>
      </a>
    </div>
  )
}
