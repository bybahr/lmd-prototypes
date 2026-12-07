import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { sh } from '../data'
import { useInView, useMedia } from '../lib/hooks'

/*
 * 4. Design your wall.
 * The wall is planned the way it is built: cabinet by cabinet. Drag across the grid (anchored at the floor),
 * type a size or pick a room. The drawing redraws its own dimension lines, the chosen cabinets light up with
 * the showreel, and a person stands at the same scale. The title block gives the numbers; the products that
 * fit the chosen pitch are listed underneath.
 * Planning maths carried over from the earlier planner: 16:9 cabinets of 600 x 337.5 mm, pitch from viewing
 * distance at about 1.5 to 3 m per mm. Per-product cabinet sizes to confirm.
 */

const CW = 60 // cabinet, cm
const CH = 33.75
const ROWS = 16 // 5.4 m
const PITCHES = [0.9, 1.2, 1.5, 1.8, 2.5, 2.9]

const LINES = [
  { name: 'DirectLight Pro', brand: 'Planar', min: 0.9, max: 1.8, image: 'Planar-DirectLight-Pro-Series.webp', note: 'MicroLED' },
  { name: 'DirectLight Slim', brand: 'Planar', min: 0.9, max: 1.8, image: 'product-directlight-slim.webp', note: 'MicroLED, slim' },
  { name: 'TVF Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-tvf.webp', note: 'Stackable, front access' },
  { name: 'NEV Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-nev.png', note: 'Large venues' },
  { name: 'VHC Series', brand: 'Leyard', min: 1.2, max: 2.5, image: 'product-vhc.webp', note: 'Entry level' },
  { name: 'AT Series', brand: 'Leyard', min: 1.2, max: 2.5, image: 'product-at.webp', note: '29.5 mm deep' },
]

const ROOMS = [
  { label: 'Meeting room', c: 5, r: 5, d: 3 },
  { label: 'Lobby', c: 10, r: 10, d: 5 },
  { label: 'Control room', c: 14, r: 8, d: 4 },
  { label: 'Auditorium', c: 20, r: 14, d: 10 },
]

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const m = (cm: number) => (cm / 100).toFixed(2)

function recommended(distance: number) {
  const lo = distance / 3
  const hi = distance / 1.5
  const inRange = PITCHES.filter((p) => p >= lo && p <= hi)
  if (inRange.length) return inRange
  const mid = (lo + hi) / 2
  return [PITCHES.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a))]
}

function SizeField({ label, value, onCommit, step }: { label: string; value: number; onCommit: (v: number) => void; step: (d: 1 | -1) => void }) {
  const [text, setText] = useState<string | null>(null)
  return (
    <div>
      <label className="t-small block">{label}</label>
      <div className="mt-2 flex h-12 items-stretch border border-[var(--line-2)]">
        <button className="w-11 text-[20px] text-[var(--ink-2)] hover:bg-[var(--paper)]" aria-label={`${label}: one cabinet less`} onClick={() => step(-1)}>
          −
        </button>
        <div className="flex flex-1 items-center justify-center gap-1 border-x border-[var(--line)]">
          <input
            aria-label={`${label} in metres`}
            inputMode="decimal"
            value={text ?? value.toFixed(2)}
            onChange={(e) => setText(e.target.value)}
            onBlur={() => {
              const n = parseFloat((text ?? '').replace(',', '.'))
              if (!Number.isNaN(n)) onCommit(n)
              setText(null)
            }}
            onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
            className="w-[4.2em] bg-transparent text-right text-[17px] font-semibold tabular-nums outline-none"
          />
          <span className="text-[15px] text-[var(--ink-2)]">m</span>
        </div>
        <button className="w-11 text-[20px] text-[var(--ink-2)] hover:bg-[var(--paper)]" aria-label={`${label}: one cabinet more`} onClick={() => step(1)}>
          +
        </button>
      </div>
    </div>
  )
}

// A scale figure, 175 cm, feet at (0,0).
const PERSON =
  'M-6,-149 L-21,-142 L-25,-96 L-20,-95 L-16,-128 L-15,-88 L-12,0 L-3,0 L0,-80 L3,0 L12,0 L15,-88 L16,-128 L20,-95 L25,-96 L21,-142 L6,-149 Z'

export default function Planner() {
  const wide = useMedia('(min-width: 768px)')
  const COLS = wide ? 24 : 12
  const [cols, setCols] = useState(10)
  const [rows, setRows] = useState(8)
  const [dist, setDist] = useState(5)
  const [pick, setPick] = useState<number | null>(null)
  const [hover, setHover] = useState<{ c: number; r: number } | null>(null)
  const [down, setDown] = useState(false)
  const [sheetRef, sheetIn] = useInView<HTMLDivElement>({ threshold: 0.3 })

  const c = Math.min(cols, COLS)
  const W = c * CW
  const H = rows * CH
  const rec = recommended(dist)
  const pitch = pick ?? rec[0]
  const resX = Math.round((W * 10) / pitch)
  const resY = Math.round((H * 10) / pitch)
  const diag = Math.sqrt(W * W + H * H) / 2.54
  const ratio = W / H
  const aspect =
    Math.abs(ratio - 16 / 9) < 0.12 ? '16:9' : Math.abs(ratio - 21 / 9) < 0.15 ? '21:9' : Math.abs(ratio - 32 / 9) < 0.2 ? '32:9' : `${ratio.toFixed(2)} : 1`
  const quality = resX >= 3840 && resY >= 2160 ? '4K and up' : resX >= 1920 && resY >= 1080 ? 'Full HD and up' : 'Below Full HD'

  const lines = LINES.filter((l) => pitch >= l.min - 0.001 && pitch <= l.max + 0.001)
  const kit = useMemo(() => {
    if (aspect === '16:9') {
      const sizes = [
        { name: 'MGP Complete', size: 108, image: 'product-mgp-complete.webp' },
        { name: 'M135', size: 135, image: 'product-m135.webp' },
        { name: 'MGP Complete', size: 136, image: 'product-mgp-complete.webp' },
        { name: 'MGP Complete', size: 163, image: 'product-mgp-complete.webp' },
        { name: 'MGP Complete', size: 217, image: 'product-mgp-complete.webp' },
      ]
      const best = sizes.reduce((a, b) => (Math.abs(b.size - diag) < Math.abs(a.size - diag) ? b : a))
      if (Math.abs(best.size - diag) / best.size < 0.2) return { image: best.image, name: `${best.name} ${best.size}"`, note: 'Ready-made kit near this size' }
    }
    if (aspect === '21:9' || aspect === '32:9') return { image: 'product-uc-complete.webp', name: `UC Complete ${aspect}`, note: 'Ready-made kit in this format' }
    return null
  }, [aspect, diag])
  const cards = [...lines.slice(0, kit ? 3 : 4).map((l) => ({ name: l.name, brand: l.brand, image: l.image, note: l.note })), ...(kit ? [{ name: kit.name, brand: 'Leyard', image: kit.image, note: kit.note }] : [])]

  // drawing geometry, in cm
  const ML = 70 // left margin (person's height dimension)
  const PZ = 130 // person zone
  const MR = 80
  const MT = 24
  const MB = 86
  const GX = ML + PZ
  const floor = MT + ROWS * CH
  const VW = GX + COLS * CW + MR
  const VH = floor + MB

  const svgRef = useRef<SVGSVGElement>(null)
  const cellAt = (e: RPointerEvent) => {
    const svg = svgRef.current!
    const r = svg.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * VW
    const y = ((e.clientY - r.top) / r.height) * VH
    return { c: clamp(Math.floor((x - GX) / CW), 0, COLS - 1), r: clamp(Math.floor((floor - y) / CH), 0, ROWS - 1) }
  }
  const apply = (p: { c: number; r: number }) => {
    setCols(p.c + 1)
    setRows(p.r + 1)
  }
  const show = hover && !down ? { c: hover.c + 1, r: hover.r + 1 } : { c, r: rows }
  const sw = show.c * CW
  const shh = show.r * CH
  const x1 = GX + sw
  const y0 = floor - shh

  useEffect(() => {
    if (!down) return
    const up = () => setDown(false)
    window.addEventListener('pointerup', up)
    return () => window.removeEventListener('pointerup', up)
  }, [down])

  const pct = (v: number, of: number) => `${(v / of) * 100}%`

  return (
    <section id="design-your-wall" aria-labelledby="design-your-wall-h" className="border-t border-[var(--line)] pb-24 pt-20 lg:pb-32 lg:pt-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-x-10">
        {/* controls */}
        <div className="lg:col-span-4 lg:order-2">
          <h2 id="design-your-wall-h" className="v-d1">
            Choose your tiles
          </h2>
          <p className="t-body mt-5 max-w-[30em]">
            Every LED wall is built from cabinets. Drag across the grid or type a size, and see your wall to scale next
            to a person, with the Leyard products that fit.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <SizeField label="Width" value={W / 100} step={(d) => setCols((v) => clamp(Math.min(v, COLS) + d, 1, COLS))} onCommit={(n) => setCols(clamp(Math.round((n * 100) / CW), 1, COLS))} />
            <SizeField label="Height" value={H / 100} step={(d) => setRows((v) => clamp(v + d, 1, ROWS))} onCommit={(n) => setRows(clamp(Math.round((n * 100) / CH), 1, ROWS))} />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {ROOMS.map((room) => {
              const on = Math.min(room.c, COLS) === c && room.r === rows && dist === room.d
              return (
                <button
                  key={room.label}
                  className="chip"
                  aria-pressed={on}
                  onClick={() => {
                    setCols(Math.min(room.c, COLS))
                    setRows(room.r)
                    setDist(room.d)
                    setPick(null)
                  }}
                >
                  {room.label}
                </button>
              )
            })}
          </div>

          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <label htmlFor="dist" className="t-small">
                Closest viewer
              </label>
              <span className="text-[15px] font-semibold tabular-nums">{dist} m</span>
            </div>
            <input id="dist" type="range" min={1} max={15} step={1} value={dist} onChange={(e) => (setDist(+e.target.value), setPick(null))} className="mt-2 w-full" />
          </div>

          <div className="mt-6">
            <p className="t-small">Pixel pitch, mm</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PITCHES.map((p) => (
                <button key={p} className="chip relative min-w-[52px] tabular-nums" aria-pressed={p === pitch} onClick={() => setPick(p)}>
                  {p.toFixed(1)}
                  {rec.includes(p) && <span className="absolute right-1 top-1 h-[5px] w-[5px] bg-[var(--red)]" aria-label="recommended" />}
                </button>
              ))}
            </div>
            <p className="t-small mt-2">
              <span className="me-1 inline-block h-[5px] w-[5px] bg-[var(--red)] align-middle" /> recommended for {dist} m
            </p>
          </div>
        </div>

        {/* the sheet */}
        <div ref={sheetRef} className="lg:col-span-8 lg:order-1">
          <div className="relative border border-[var(--ink)] bg-white">
            <div className="relative" style={{ aspectRatio: `${VW} / ${VH}` }}>
              {/* the lit cabinets: the showreel, clipped to the selection */}
              <div
                className="absolute overflow-hidden bg-black transition-[left,top,width,height] duration-300 ease-out"
                style={{ left: pct(GX, VW), top: pct(floor - H, VH), width: pct(W, VW), height: pct(H, VH), opacity: sheetIn ? 1 : 0 }}
              >
                <video className="h-full w-full object-cover" src="/shared/leyardme/intro-video.mp4" muted loop playsInline autoPlay preload="metadata" aria-hidden />
              </div>
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VW} ${VH}`}
                className="absolute inset-0 h-full w-full touch-none select-none"
                onPointerDown={(e) => {
                  ;(e.target as Element).setPointerCapture?.(e.pointerId)
                  setDown(true)
                  apply(cellAt(e))
                }}
                onPointerMove={(e) => {
                  const p = cellAt(e)
                  setHover(p)
                  if (down) apply(p)
                }}
                onPointerLeave={() => setHover(null)}
                role="img"
                aria-label={`Planned wall: ${c} by ${rows} cabinets, ${m(W)} by ${m(H)} metres`}
              >
                <defs>
                  <marker id="pl-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0,1 L10,5 L0,9 z" fill="var(--ink)" />
                  </marker>
                </defs>
                {/* available cabinets */}
                <g opacity={0.22}>
                  {Array.from({ length: COLS + 1 }, (_, i) => (
                    <line key={`v${i}`} x1={GX + i * CW} y1={MT} x2={GX + i * CW} y2={floor} className="ln ln--fine" />
                  ))}
                  {Array.from({ length: ROWS + 1 }, (_, i) => (
                    <line key={`h${i}`} x1={GX} y1={MT + i * CH} x2={GX + COLS * CW} y2={MT + i * CH} className="ln ln--fine" />
                  ))}
                </g>
                {/* seams of the chosen cabinets */}
                <g stroke="#fff" strokeOpacity={0.35} strokeWidth={0.6} vectorEffect="non-scaling-stroke">
                  {Array.from({ length: c - 1 }, (_, i) => (
                    <line key={`sv${i}`} x1={GX + (i + 1) * CW} y1={floor - H} x2={GX + (i + 1) * CW} y2={floor} vectorEffect="non-scaling-stroke" />
                  ))}
                  {Array.from({ length: rows - 1 }, (_, i) => (
                    <line key={`sh${i}`} x1={GX} y1={floor - (i + 1) * CH} x2={GX + W} y2={floor - (i + 1) * CH} vectorEffect="non-scaling-stroke" />
                  ))}
                </g>
                <rect x={GX} y={floor - H} width={W} height={H} className="ln" />
                {/* hover preview */}
                {hover && !down && (hover.c + 1 !== c || hover.r + 1 !== rows) && (
                  <rect x={GX} y={y0} width={sw} height={shh} className="ln ln--red" strokeDasharray="6 4" />
                )}

                {/* floor */}
                <line x1={ML - 30} y1={floor} x2={VW - 20} y2={floor} className="ln" />
                {Array.from({ length: Math.floor((VW - ML) / 40) }, (_, i) => (
                  <line key={`f${i}`} x1={ML - 20 + i * 40} y1={floor + 12} x2={ML - 8 + i * 40} y2={floor} className="ln ln--fine" opacity={0.5} />
                ))}

                {/* person, 1.75 m, with its own height dimension */}
                <g transform={`translate(${ML + PZ / 2} ${floor})`}>
                  <path d={PERSON} className="ln" />
                  <circle cx={0} cy={-162} r={11} className="ln" />
                </g>
                <g>
                  <line x1={ML - 6} y1={floor - 175} x2={ML + PZ / 2 - 14} y2={floor - 175} className="ln ln--fine" />
                  <line x1={ML} y1={floor - 175} x2={ML} y2={floor} className="ln ln--fine" markerStart="url(#pl-arrow)" markerEnd="url(#pl-arrow)" />
                  <text transform={`translate(${ML - 10} ${floor - 87}) rotate(-90)`} textAnchor="middle" className="dtext" style={{ fontSize: wide ? 22 : 26 }}>
                    1.75
                  </text>
                </g>

                {/* width dimension */}
                <g>
                  <line x1={GX} y1={floor + 18} x2={GX} y2={floor + 62} className="ln ln--fine" />
                  <line x1={x1} y1={floor + 18} x2={x1} y2={floor + 62} className="ln ln--fine" />
                  <line x1={GX} y1={floor + 48} x2={x1} y2={floor + 48} className="ln ln--fine" markerStart="url(#pl-arrow)" markerEnd="url(#pl-arrow)" />
                  <rect x={GX + sw / 2 - 52} y={floor + 34} width={104} height={28} fill="#fff" />
                  <text x={GX + sw / 2} y={floor + 56} textAnchor="middle" className="dtext" style={{ fontSize: wide ? 24 : 28, fontWeight: 600 }}>
                    {m(sw)} m
                  </text>
                </g>
                {/* height dimension */}
                <g>
                  <line x1={x1 + 10} y1={y0} x2={x1 + 56} y2={y0} className="ln ln--fine" />
                  <line x1={x1 + 42} y1={y0} x2={x1 + 42} y2={floor} className="ln ln--fine" markerStart="url(#pl-arrow)" markerEnd="url(#pl-arrow)" />
                  <g transform={`translate(${x1 + 42} ${floor - shh / 2}) rotate(-90)`}>
                    <rect x={-52} y={-16} width={104} height={28} fill="#fff" />
                    <text y={6} textAnchor="middle" className="dtext" style={{ fontSize: wide ? 24 : 28, fontWeight: 600 }}>
                      {m(shh)} m
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="t-small">Drag across the grid. Cabinets 600 × 337.5 mm, a planning estimate; sizes vary by product.</p>
            <p className="t-small">Grid: {(COLS * CW) / 100} × {(ROWS * CH) / 100} m</p>
          </div>

          {/* title block */}
          <dl className="tblock mt-8 grid sm:grid-cols-2 [&>div]:border-t sm:[&>div:nth-child(2)]:border-t-0 sm:[&>div:nth-child(odd)]:border-r sm:[&>div:nth-child(odd)]:border-r-[var(--line-2)]">
            <div>
              <dt>Cabinets</dt>
              <dd>
                {c} × {rows} = {c * rows}
              </dd>
            </div>
            <div>
              <dt>Wall size</dt>
              <dd>
                {m(W)} × {m(H)} m · {Math.round(diag)}″
              </dd>
            </div>
            <div>
              <dt>Resolution at P{pitch.toFixed(1)}</dt>
              <dd>
                {resX.toLocaleString('en')} × {resY.toLocaleString('en')} px
              </dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>
                {aspect} · {quality}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* matching products */}
      <div className="wrap mt-16 lg:mt-20">
        <div className="flex flex-col gap-6 border-t border-[var(--ink)] pt-6 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="v-d3">Products that fit P{pitch.toFixed(1)}</h3>
          <a href="#contact" className="btn btn--red self-start sm:self-auto">
            Send this layout to sales
          </a>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {cards.map((card) => (
            <li key={card.name}>
              <div className="flex aspect-[4/3] items-center justify-center bg-[var(--paper)]">
                <img src={sh(card.image)} alt={`${card.brand} ${card.name}`} className="w-[78%] mix-blend-multiply" loading="lazy" />
              </div>
              <p className="t-title mt-4">{card.name}</p>
              <p className="t-small mt-1">
                {card.brand} · {card.note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
