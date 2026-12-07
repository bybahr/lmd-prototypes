import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Chrome from './Chrome'
import { copy } from './copy'

/*
 * Approach D, "The Curtain": the wall spells the place.
 * "Made in" is set in type. Beside it, a large wall of LED modules is drawn,
 * with ragged, stepped edges and nothing on it yet. As the stepped curtain line
 * rises, modules switch on: the ones inside the letters light up, the rest fall
 * away, and the wall reads SAUDI / ARABIA, with one red module as the full stop.
 *
 * Layers: paper (it stays paper), the module drawing (each module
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

const GAP_RATIO = 0.08
const TILE_MS = 300
const NAVY = '#16181b'
const RED = '#af272f'

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.7 + t * 0.3
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

type Cell = { x: number; y: number; s: number; r: number; c: number; lit: '' | 'on' | 'red' | 'media' | 'off' }
type Layout = { cells: Cell[]; top: number; W: number; H: number; x0: number; p: number; cols: number; rows: number; lowerStart: number; gapRatio: number; mediaBox: { x: number; y: number; w: number; h: number } }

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

type Box = { left: number; top: number; right: number; bottom: number }

function layoutFor(W: number, H: number, mobile: boolean, text: Box | null): Layout {
  // Grid in modules. SAUDI on top; ARABIA below, stepped in to the right.
  // On desktop the wall is wider, so the words sit further left and leave room
  // for the screen block in the top-right corner.
  const COLS = mobile ? 38 : 56
  const ROWS = 18
  const lit = new Map<string, 'on' | 'red'>()
  word('SAUDI', mobile ? 1 : 3, 2, lit)
  word('ARABIA.', mobile ? 2 : 7, 10, lit)
  // Lower half of the wall starts further right: an unfinished staircase.
  const lowerStart = mobile ? 2 : 7

  const p = mobile ? (W * 1.0) / COLS : Math.min((W * 0.86) / COLS, (H * 0.5) / ROWS)
  const x0 = W - COLS * p + p * GAP_RATIO
  // "Made in" tucks under the top two rows of modules: its bottom sits just above
  // the letters (row 2), so part of "IN" is hidden behind modules until they fall away.
  let top = mobile ? Math.max(180, H * 0.22) : Math.max(210, H * 0.25)
  if (text) top = text.bottom - (mobile ? 1.85 : 1.95) * p
  const s = p * (1 - GAP_RATIO)
  // Keep "MADE" clear: in the top rows, modules start around the I of "IN".
  const clearUntil = text ? text.left + (text.right - text.left) * 0.8 : -1
  const besideText = (x: number, r: number) => r <= 1 && x + s < clearUntil

  // A screen grown into the wall: beside SAUDI and, on desktop, up to the header
  // line in the top-right corner. Its edges are ragged (modules drop out towards
  // the edges, a few strays sit outside), so it reads as part of the wall rather
  // than a rectangle placed on it.
  const HEADER = 80
  const media = mobile
    ? { c0: 29, c1: 37, r0: 2, r1: 8 }
    : { c0: 35, c1: COLS - 1, r0: Math.min(2, Math.ceil((HEADER - top) / p)), r1: 8 }
  const isMedia = (r: number, c: number) => {
    if (lit.has(`${r}-${c}`)) return false
    const inside = r >= media.r0 && r <= media.r1 && c >= media.c0 && c <= media.c1
    const h = hash(r * 3 + 1, c * 5 + 2)
    if (inside) {
      const dl = c - media.c0 // distance from the left edge
      const dt = r - media.r0 // distance from the top edge
      if (dl === 0) return h < 0.35
      if (dl === 1) return h < 0.7
      if (dt === 0) return h < 0.55 || dl > 8
      if (dt === 1 && dl < 5) return h < 0.75
      return h > 0.03
    }
    // desktop: the screen also runs down the right side, past the end of ARABIA
    if (!mobile && r > media.r1 && r <= media.r1 + 10 && c >= 43) {
      const dl = c - 43
      const db = media.r1 + 10 - r // distance from the bottom edge
      if (dl === 0) return h < 0.4
      if (dl === 1) return h < 0.75
      if (db === 0) return h < 0.45
      if (db === 1) return h < 0.75
      return h > 0.03
    }
    // the screen spills a little into the gap row under SAUDI ...
    if (r === media.r1 + 1 && c >= media.c0 + 2 && c <= media.c1) return h < (c > media.c0 + 7 ? 0.55 : 0.3)
    // ... and leaves a few strays just left of it
    if (c === media.c0 - 1 && r > media.r0 + 1 && r < media.r1) return h < 0.22
    return false
  }

  const cells: Cell[] = []
  const add = (r: number, c: number, l: Cell['lit']) => {
    const x = x0 + c * p
    const y = top + r * p
    if (!l && besideText(x, r)) return
    // Modules with nothing to show stay drawn (hollow) after the curtain,
    // except the few covering "IN", which fall away to reveal it.
    const overText = !!text && x + s > text.left && x < text.right && y + s > text.top && y < text.bottom
    cells.push({ x, y, s, r, c, lit: l || (overText ? '' : 'off') })
  }
  for (let r = Math.min(0, media.r0); r < ROWS + 1; r++) {
    for (let c = 0; c < COLS; c++) {
      const l = isMedia(r, c) ? 'media' : (lit.get(`${r}-${c}`) ?? '')
      if (r < 0 && !l) continue
      if (r >= ROWS && !l) continue
      if (!l) {
        if (r >= 9 && c < lowerStart) continue
        // desktop: a clear channel between the SAUDI block and the screen
        if (!mobile && r <= media.r1 && c >= 31 && c < media.c0) continue
        // ragged, stepped edges and a few gaps
        const edge = Math.min(r, r >= 9 ? c - lowerStart : c)
        if (r <= 1 && c < 6 - r * 3) continue
        if (hash(r, c) < (edge < 2 ? 0.35 : 0.05)) continue
        if (r === ROWS - 1 && hash(c, r) < 0.5) continue
      }
      add(r, c, l)
    }
  }

  // Desktop: two loose bands of modules that come in from the left edge of the
  // screen, apart from the wall: a stepped band above the paragraph and a short
  // band under it, along the bottom. They never cross the paragraph.
  if (!mobile) {
    const maxCols = Math.floor((x0 + lowerStart * p - 1.5 * p) / p)
    const band = (r: number, y: number, reach: number) => {
      const n = Math.max(1, Math.round(maxCols * reach))
      for (let k = 0; k < n; k++) {
        const fromEnd = n - 1 - k
        if (hash(r + 60, k + 60) < (fromEnd === 0 ? 0.5 : fromEnd < 3 ? 0.25 : 0.06)) continue
        // c < 0 keeps these apart from the wall's own columns
        cells.push({ x: -p * 0.35 + k * p, y, s, r, c: -1 - k, lit: 'off' })
      }
    }
    // above the paragraph: rows 12-16 of the wall's rhythm, longest at the bottom
    ;[0.22, 0.4, 0.7, 0.52, 0.86].forEach((reach, i) => band(12 + i, top + (12 + i) * p, reach))
    // under the paragraph: a ragged spill off the bottom-left corner, rows of
    // uneven length, broken up, with a few strays
    const bottom = [
      { r: 28, y: H - 3.6 * p, reach: 0.18, holes: 0.3 },
      { r: 29, y: H - 2.6 * p, reach: 0.5, holes: 0.28 },
      { r: 30, y: H - 1.6 * p, reach: 0.34, holes: 0.2 },
      { r: 31, y: H - 0.6 * p, reach: 0.72, holes: 0.24 },
    ]
    bottom.forEach(({ r, y, reach, holes }) => {
      const n = Math.max(1, Math.round(maxCols * reach))
      for (let k = 0; k < n + 3; k++) {
        const h = hash(r + 90, k + 90)
        // past the row's end only a few strays survive
        if (k >= n ? h > 0.22 : h < holes) continue
        cells.push({ x: -p * 0.35 + k * p, y, s, r, c: -1 - k, lit: 'off' })
      }
    })
  }

  // Box around the screen modules, for sizing the video
  const ms = cells.filter((c) => c.lit === 'media')
  const mx0 = Math.min(...ms.map((c) => c.x))
  const my0 = Math.min(...ms.map((c) => c.y))
  const mediaBox = {
    x: mx0,
    y: my0,
    w: Math.max(...ms.map((c) => c.x + c.s)) - mx0,
    h: Math.max(...ms.map((c) => c.y + c.s)) - my0,
  }
  return { cells, top, W, H, x0, p, cols: COLS, rows: ROWS, lowerStart, gapRatio: GAP_RATIO, mediaBox }
}

/**
 * The intro video is 16:9 with black letterbox bands baked in (picture is about
 * 70% of its height, less in some scenes). Size it so the picture covers the box.
 */
function videoBox(b: { x: number; y: number; w: number; h: number }) {
  const PICTURE = 0.64
  const h = Math.max(b.h / PICTURE, (b.w * 9) / 16 / PICTURE)
  const w = (h * 16) / 9
  return { left: b.x + (b.w - w) / 2, top: b.y + (b.h - h) / 2, width: w, height: h }
}

export default function Hero() {
  const mobile = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const litRef = useRef<SVGSVGElement>(null)
  const drawRef = useRef<SVGSVGElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const lineSvgRef = useRef<SVGSVGElement>(null)
  const solidRef = useRef<HTMLDivElement>(null)
  const sketchRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const madeRef = useRef<HTMLParagraphElement>(null)
  const [layout, setLayout] = useState<Layout | null>(null)
  const [menu, setMenu] = useState(false)

  useLayoutEffect(() => {
    const sticky = stickyRef.current
    const made = madeRef.current
    if (!sticky || !made) return
    const measure = () => {
      const o = sticky.getBoundingClientRect()
      const r = made.getBoundingClientRect()
      const text = { left: r.left - o.left, top: r.top - o.top, right: r.right - o.left, bottom: r.bottom - o.top }
      setLayout(layoutFor(sticky.clientWidth, sticky.clientHeight, mobile, text))
    }
    measure()
    document.fonts?.ready.then(measure)
    const ro = new ResizeObserver(measure)
    ro.observe(sticky)
    ro.observe(made)
    return () => ro.disconnect()
  }, [mobile])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const lit = litRef.current
    const draw = drawRef.current
    const solid = solidRef.current
    const sketch = sketchRef.current
    const media = mediaRef.current
    if (!section || !lit || !draw || !solid || !sketch || !media || !layout) return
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
      const below = p >= 0.995 ? 'none' : `path('${edge} L ${W + 4} ${H + 4} L -4 ${H + 4} Z')`
      solid.style.clipPath = below
      // the drawn chrome only shows above the line
      sketch.style.clipPath =
        p >= 0.995
          ? 'inset(0 0 100% 0)'
          : `path('M -4 -4 L ${W + 4} -4 L ${W + 4} ${yR} L ${xs + sw} ${yR} C ${xs + sw - k} ${yR} ${xs + k} ${yL} ${xs} ${yL} L -4 ${yL} Z')`
      lineRef.current?.setAttribute('d', edge)
      if (lineSvgRef.current) lineSvgRef.current.style.opacity = p > 0.92 ? '0' : '1'

      const yAt = (x: number) => {
        if (x <= xs) return yL
        if (x >= xs + sw) return yR
        const t = (x - xs) / sw
        return yL + D * t * t * (3 - 2 * t)
      }

      let d = ''
      let dm = ''
      let moving = false
      cells.forEach((cell, i) => {
        const target = yAt(cell.x + cell.s / 2) < cell.y + cell.s * 0.3 ? 1 : 0
        if (rev[i] !== target) {
          const a = dt / TILE_MS
          rev[i] = target > rev[i] ? Math.min(1, rev[i] + a) : Math.max(0, rev[i] - a)
          moving = true
        }
        const on = easeOut(rev[i])
        // modules with content lose their drawing as they light up; empty ones stay
        // drawn (hollow), just lighter, so the letters read clearly
        const o = Math.round((cell.lit === 'off' ? 1 - 0.78 * on : 1 - on) * 100) / 100
        if (shown[i] !== o) {
          rects[i]?.style.setProperty('opacity', String(o))
          shown[i] = o
        }
        if (cell.lit && cell.lit !== 'off' && on > 0.001) {
          const y0 = cell.y + cell.s * (1 - on)
          const sq = `M ${cell.x} ${y0} H ${cell.x + cell.s} V ${cell.y + cell.s} H ${cell.x} Z `
          if (cell.lit === 'media') dm += sq
          else d += sq
        }
      })
      lit.style.clipPath = d ? `path('${d}')` : 'inset(100% 0 0 0)'
      media.style.clipPath = dm ? `path('${dm}')` : 'inset(100% 0 0 0)'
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
      <svg ref={drawRef} className="hv-sk pointer-events-none absolute inset-0 z-[6] h-full w-full" aria-hidden>
        {layout.cells.map((c, i) => (
          <rect
            key={`${c.r}-${c.c}`}
            data-i={i}
            x={c.x + 0.5}
            y={c.y + 0.5}
            width={c.s - 1}
            height={c.s - 1}
            pathLength={1}
            className="hv-draw hv-cab"
            style={{ ['--d' as string]: `${(maxC - c.c + c.r) * 0.018}s` }}
          />
        ))}
      </svg>
    )
  }, [layout])

  const litCells = useMemo(
    () =>
      layout && (
        <svg ref={litRef} className="pointer-events-none absolute inset-0 z-[7] h-full w-full" style={{ clipPath: 'inset(100% 0 0 0)' }} aria-hidden>
          {layout.cells
            .filter((c) => c.lit === 'on' || c.lit === 'red')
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
      id="hv-hero"
      className="relative"
      style={{ height: reduced ? '100svh' : mobile ? '230svh' : '280svh' }}
      aria-label="Made in Saudi Arabia"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[var(--hv-paper)] text-[var(--hv-navy)]">
        {drawing}
        {litCells}
        {/* the screen block: the client's intro video, shown module by module */}
        <div ref={mediaRef} className="pointer-events-none absolute inset-0 z-[7]" style={{ clipPath: 'inset(100% 0 0 0)' }} aria-hidden>
          {layout && (
            <video
              className="absolute max-w-none object-cover"
              style={videoBox(layout.mediaBox)}
              src="/shared/leyardme/intro-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          )}
        </div>

        <svg ref={lineSvgRef} className="pointer-events-none absolute inset-0 z-[8] h-full w-full overflow-visible" aria-hidden>
          <path ref={lineRef} fill="none" stroke="var(--hv-red)" strokeWidth="2" />
        </svg>

        {/* drawn chrome, then the real chrome clipped below the curtain */}
        <div ref={sketchRef} className="absolute inset-0 z-[9]">
          <Chrome variant="sketch" layout={layout} mobile={mobile} onMenu={() => setMenu((m) => !m)} menuOpen={menu} />
        </div>
        <div ref={solidRef} className="absolute inset-0 z-[9]" style={{ clipPath: 'inset(100% 0 0 0)' }}>
          <Chrome variant="solid" layout={layout} mobile={mobile} onMenu={() => setMenu((m) => !m)} menuOpen={menu} />
        </div>

        {/* "Made in" is the one thing already real, tucked partly behind the top modules. */}
        <h1 className="sr-only">Made in Saudi Arabia</h1>
        <p
          ref={madeRef}
          aria-hidden
          className={`hv-display absolute z-[5] leading-[0.8] ${
            mobile ? 'left-5 top-[118px] text-[50px]' : 'left-[max(24px,5vw)] top-[max(138px,17svh)] text-[clamp(60px,min(7.2vw,12svh),138px)]'
          }`}
        >
          Made in
        </p>

        {menu && (
          <nav className="absolute inset-x-0 top-[68px] z-30 border-t border-[var(--hv-navy)]/15 bg-[var(--hv-paper)] px-5 pb-6 pt-2 lg:hidden">
            {copy.nav.map((n) => (
              <a key={n} href={`#${['products', 'industries', 'projects', 'about', 'support', 'contact'][copy.nav.indexOf(n)]}`} onClick={() => setMenu(false)} className="block border-b border-[var(--hv-navy)]/15 py-3.5 text-[15px]">
                {n}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  )
}
