import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { copy } from './copy'

/*
 * Approach D, "The Curtain", as a staircase of LED cabinets.
 * 16:9 cabinets start at the top-right corner and step down unevenly toward
 * the middle, with some missing, like an unfinished staircase. Layers:
 *   1. paper
 *   2. flat grey, clipped below the stepped curtain line
 *   3. the line drawing of every cabinet
 *   4. the lit cabinets: flat brand colours, clipped to the cabinets that are on
 * A cabinet turns on once the line has passed most of it: its colour rises
 * into it from the bottom and the drawing slips away.
 */

// Rows top to bottom, written left to right; the last column touches the right edge.
const PATTERN = [
  '##########',
  '#.########',
  '..########',
  '..##.#####',
  '....######',
  '.....#####',
  '....#..###',
  '......####',
  '........##',
  '.......#.#',
  '.........#',
]
const COLS = PATTERN[0].length
const ROWS = PATTERN.length
const GAP = 4
const TILE_MS = 320

// Lit colours: mostly navy, some teal, Leyard red on three cabinets only.
const NAVY = '#112228'
const TEAL = '#104142'
const RED = '#af272f'
const RED_CELLS = new Set(['0-9', '3-5', '7-7'])
const fillFor = (r: number, c: number) => (RED_CELLS.has(`${r}-${c}`) ? RED : (r * 7 + c * 13) % 10 > 6 ? TEAL : NAVY)

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.7 + t * 0.3
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

type Cell = { x: number; y: number; w: number; h: number; r: number; c: number }
type Layout = { cells: Cell[]; top: number; W: number; H: number }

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
  // Desktop: from the right edge to about the middle, starting under the header.
  // Phone: in the lower part of the screen, under the text.
  const top = mobile ? Math.max(450, H * 0.53) : 84
  const spanW = mobile ? W * 0.94 : W * 0.56
  const spanH = mobile ? H - top - 28 : H * 0.72 - top
  const cw = Math.min((spanW - GAP * (COLS - 1)) / COLS, ((spanH - GAP * (ROWS - 1)) / ROWS) * (16 / 9))
  const chh = (cw * 9) / 16
  const cells: Cell[] = []
  PATTERN.forEach((row, r) =>
    row.split('').forEach((mark, c) => {
      if (mark !== '#') return
      const fromRight = COLS - 1 - c
      cells.push({ x: W - (fromRight + 1) * cw - fromRight * GAP, y: top + r * (chh + GAP), w: cw, h: chh, r, c })
    }),
  )
  return { cells, top, W, H }
}

export default function Hero() {
  const mobile = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const greyRef = useRef<HTMLDivElement>(null)
  const litRef = useRef<SVGSVGElement>(null)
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
    if (!section || !grey || !lit || !layout) return
    const { cells, W, H } = layout
    const rev = new Float32Array(cells.length).fill(reduced ? 1 : 0)
    let raf = 0
    let prev = 0

    const tick = (now: number) => {
      raf = 0
      const dt = prev ? Math.min(64, now - prev) : 16
      prev = now
      const rect = section.getBoundingClientRect()
      const p = reduced ? 1 : clamp(-rect.top / Math.max(1, rect.height - H))

      const { xs, sw, D } = geometry(W, H, mobile)
      const start = H - (mobile ? 18 : 28)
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
        const s = (x - xs) / sw
        return yL + D * s * s * (3 - 2 * s)
      }

      let d = ''
      let moving = false
      cells.forEach((cell, i) => {
        const target = yAt(cell.x + cell.w / 2) < cell.y + cell.h * 0.3 ? 1 : 0
        if (rev[i] !== target) {
          const a = dt / TILE_MS
          rev[i] = target > rev[i] ? Math.min(1, rev[i] + a) : Math.max(0, rev[i] - a)
          moving = true
        }
        const on = easeOut(rev[i])
        if (on > 0.001) {
          const y0 = cell.y + cell.h * (1 - on)
          d += `M ${cell.x} ${y0} H ${cell.x + cell.w} V ${cell.y + cell.h} H ${cell.x} Z `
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
    // draw in from the top-right corner outward
    const far = (c: Cell) => (COLS - 1 - c.c + c.r) * 0.045
    return (
      <svg className="hc-sk pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {layout.cells.map((c) => (
          <g key={`${c.r}-${c.c}`}>
            <rect x={c.x + 0.5} y={c.y + 0.5} width={c.w - 1} height={c.h - 1} pathLength={1} className="hc-draw hc-cab" style={{ ['--d' as string]: `${far(c)}s` }} />
            <rect
              x={c.x + c.w * 0.07}
              y={c.y + c.h * 0.12}
              width={c.w * 0.86}
              height={c.h * 0.76}
              pathLength={1}
              className="hc-draw hc-cab-in"
              style={{ ['--d' as string]: `${far(c) + 0.25}s` }}
            />
          </g>
        ))}
      </svg>
    )
  }, [layout])

  const litCells = useMemo(
    () =>
      layout && (
        <svg ref={litRef} className="pointer-events-none absolute inset-0 h-full w-full" style={{ clipPath: 'inset(100% 0 0 0)' }} aria-hidden>
          {layout.cells.map((c) => (
            <rect key={`${c.r}-${c.c}`} x={c.x} y={c.y} width={c.w} height={c.h} fill={fillFor(c.r, c.c)} />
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
      aria-label="LED video walls made in Saudi Arabia"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[var(--hc-paper)] text-[var(--hc-navy)]">
        <div ref={greyRef} className="absolute inset-0 bg-[var(--hc-grey)]" style={{ clipPath: 'inset(100% 0 0 0)' }} />
        {drawing}
        {litCells}

        <svg ref={lineSvgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path ref={lineRef} fill="none" stroke="var(--hc-red)" strokeWidth="2" />
        </svg>

        <div
          className={`absolute z-10 ${
            mobile ? 'inset-x-5 top-[92px]' : 'left-[max(24px,5vw)] top-[max(240px,30svh)] w-[min(52vw,760px)]'
          }`}
        >
          <h1 className={`hc-display font-bold ${mobile ? 'text-[44px] leading-[0.95]' : 'text-[clamp(56px,6vw,112px)] leading-[0.92]'}`}>
            <span className="block">{copy.h1[0]}</span>
            <span className="block">{copy.h1[1]}</span>
          </h1>
          <p className={`max-w-[42ch] opacity-80 ${mobile ? 'mt-4 text-[14px] leading-relaxed' : 'mt-8 text-[18px] leading-[1.55]'}`}>{copy.lede}</p>
          <div className={`flex flex-wrap items-center gap-x-7 gap-y-3 ${mobile ? 'mt-5' : 'mt-9'}`}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--hc-red)] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#93212a]"
            >
              {copy.cta}
              <span aria-hidden>→</span>
            </a>
            <a href="#about" className="text-[14px] font-semibold underline decoration-1 underline-offset-[5px]">
              {copy.link}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
