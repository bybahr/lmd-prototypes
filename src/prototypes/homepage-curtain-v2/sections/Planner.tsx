import { useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { Arrow, Confirm, img, useMedia } from '../ui'

/*
 * "Choose your tiles": a wall is built cabinet by cabinet, so plan it that way.
 * Cabinets are drawn hollow, like the hero's modules; the ones you pick light up
 * with the showreel. A person stands beside the wall at the same scale, and
 * dimension lines give the size like a drawing would.
 * Planning estimate: 16:9 cabinets of 600 x 337.5 mm (per-product sizes to confirm).
 */
const CAB_W = 0.6
const CAB_H = 0.3375
const ROWS = 14 // 4.7 m high
const PITCHES = [0.9, 1.2, 1.5, 1.8, 2.5, 2.9]

const LINES = [
  { name: 'DirectLight Pro', brand: 'Planar', min: 0.9, max: 1.8, image: 'Planar-DirectLight-Pro-Series.webp', note: 'MicroLED' },
  { name: 'TVF Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-tvf.webp', note: 'Stackable, front access' },
  { name: 'DirectLight Slim', brand: 'Planar', min: 0.9, max: 1.8, image: 'product-directlight-slim.webp', note: 'MicroLED, slim cabinet' },
  { name: 'NEV Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-nev.png', note: 'Large venues' },
  { name: 'VHC Series', brand: 'Leyard', min: 1.2, max: 2.5, image: 'product-vhc.webp', note: 'Entry-level fine pitch' },
  { name: 'LN Series', brand: 'Leyard', min: 2.6, max: 2.9, image: undefined, note: 'Rental, indoor and outdoor' },
]

const ROOMS = [
  { label: 'Meeting room', c: 5, r: 5, d: 3 },
  { label: 'Lobby', c: 10, r: 9, d: 5 },
  { label: 'Control room', c: 14, r: 7, d: 4 },
  { label: 'Auditorium', c: 18, r: 14, d: 9 },
]

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const fmt = (n: number, d = 2) => n.toFixed(d).replace(/\.?0+$/, '') || '0'

function recommended(distance: number) {
  // Rule of thumb: about 1.5 to 3 m of viewing distance per mm of pitch.
  const lo = distance / 3
  const hi = distance / 1.5
  const inRange = PITCHES.filter((p) => p >= lo && p <= hi)
  if (inRange.length) return inRange
  const mid = (lo + hi) / 2
  return [PITCHES.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a))]
}

function Stepper({ label, value, unit, onChange }: { label: string; value: string; unit: string; onChange: (d: 1 | -1) => void }) {
  return (
    <div>
      <p className="hv-small text-[var(--hv-mute)]">{label}</p>
      <div className="mt-2 flex items-stretch rounded-[2px] border border-[var(--hv-navy)]/25 bg-white">
        <button className="w-10 text-[20px] leading-none hover:bg-[var(--hv-paper)]" onClick={() => onChange(-1)} aria-label={`Fewer cabinets: ${label}`}>
          −
        </button>
        <span className="hv-display flex flex-1 items-center justify-center border-x border-[var(--hv-navy)]/15 py-2.5 text-[15px] tabular-nums">
          {value}
          <span className="ms-1 font-[Mona_Sans] text-[13px] normal-case text-[var(--hv-mute)]">{unit}</span>
        </span>
        <button className="w-10 text-[20px] leading-none hover:bg-[var(--hv-paper)]" onClick={() => onChange(1)} aria-label={`More cabinets: ${label}`}>
          +
        </button>
      </div>
    </div>
  )
}

export default function Planner() {
  const wide = useMedia('(min-width: 768px)')
  const COLS = wide ? 22 : 12
  const GUTTER = wide ? 3 : 2 // cabinet-widths of room on the left for the person

  const [cols, setCols] = useState(10)
  const [rows, setRows] = useState(9)
  const [hover, setHover] = useState<{ c: number; r: number } | null>(null)
  const [down, setDown] = useState(false)
  const [dist, setDist] = useState(5)
  const [pick, setPick] = useState<number | null>(null)

  const c = Math.min(cols, COLS)
  const W = c * CAB_W
  const H = rows * CAB_H

  const rec = recommended(dist)
  const pitch = pick ?? rec[0]
  const resX = Math.round((W * 1000) / pitch)
  const resY = Math.round((H * 1000) / pitch)
  const diag = Math.sqrt(W * W + H * H) / 0.0254
  const ratio = W / H
  const aspect =
    Math.abs(ratio - 16 / 9) < 0.12 ? '16:9' : Math.abs(ratio - 21 / 9) < 0.15 ? '21:9' : Math.abs(ratio - 32 / 9) < 0.2 ? '32:9' : `${fmt(ratio, 2)}:1`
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
      if (Math.abs(best.size - diag) / best.size < 0.2) return { image: best.image, label: `${best.name} ${best.size}"` }
    }
    if (aspect === '21:9' || aspect === '32:9') return { image: 'product-uc-complete.webp', label: `UC Complete ${aspect}` }
    return null
  }, [aspect, diag])
  const cards = [
    ...(kit ? [{ name: kit.label, tag: 'Complete™ kit near this size', image: kit.image }] : []),
    ...lines.slice(0, kit ? 3 : 4).map((l) => ({ name: l.name, tag: `${l.brand} · ${l.note}`, image: l.image })),
  ]

  // Pointer → cabinet under it (columns from the left, rows from the floor)
  const grid = useRef<HTMLDivElement>(null)
  const cellAt = (e: RPointerEvent) => {
    const r = grid.current!.getBoundingClientRect()
    const cc = clamp(Math.floor(((e.clientX - r.left) / r.width) * COLS), 0, COLS - 1)
    const rr = clamp(Math.floor(((r.bottom - e.clientY) / r.height) * ROWS), 0, ROWS - 1)
    return { c: cc, r: rr }
  }
  const apply = (p: { c: number; r: number }) => {
    setCols(p.c + 1)
    setRows(p.r + 1)
    setPick(null)
  }
  const preview = hover && !down ? hover : null
  const pct = (n: number, of: number) => `${(n / of) * 100}%`
  const room = ROOMS.find((r) => r.c === c && r.r === rows)

  return (
    <section id="planner" className="bg-[var(--hv-white)] py-28 md:py-36" aria-labelledby="planner-h">
      <div className="hv-wrap">
        <div className="max-w-[880px]">
          <h2 id="planner-h" className="hv-display hv-t-xl">
            Choose your tiles
          </h2>
          <p className="hv-lede mt-6 max-w-[40ch] text-[var(--hv-mute)]">
            An LED wall is built from cabinets. Drag across the grid to set how wide and how high, and see it to scale beside a person, with the products that fit.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* controls */}
          <div className="order-2 space-y-8 lg:order-1 lg:col-span-3">
            <div>
              <p className="hv-small text-[var(--hv-mute)]">Start from a room</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {ROOMS.map((r) => {
                  const on = room?.label === r.label
                  return (
                    <button
                      key={r.label}
                      onClick={() => {
                        setCols(Math.min(r.c, COLS))
                        setRows(r.r)
                        setDist(r.d)
                        setPick(null)
                      }}
                      className={`rounded-[2px] border px-3 py-2.5 text-left text-[14px] font-medium transition-colors ${
                        on ? 'border-[var(--hv-navy)] bg-[var(--hv-navy)] text-white' : 'border-[var(--hv-navy)]/25 hover:border-[var(--hv-navy)]'
                      }`}
                    >
                      {r.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stepper label="Width" value={fmt(W)} unit="m" onChange={(d) => { setCols(clamp(c + d, 1, COLS)); setPick(null) }} />
              <Stepper label="Height" value={fmt(H)} unit="m" onChange={(d) => { setRows(clamp(rows + d, 1, ROWS)); setPick(null) }} />
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="hv-dist" className="hv-small text-[var(--hv-mute)]">
                  Closest viewers stand
                </label>
                <span className="hv-display text-[15px]">{fmt(dist, 1)} m</span>
              </div>
              <input
                id="hv-dist"
                type="range"
                min={1}
                max={15}
                step={0.5}
                value={dist}
                onChange={(e) => {
                  setDist(Number(e.target.value))
                  setPick(null)
                }}
                className="mt-3 w-full"
              />
            </div>

            <div>
              <p className="hv-small text-[var(--hv-mute)]">Pixel pitch, mm</p>
              <div className="mt-2 grid grid-cols-6 gap-1">
                {PITCHES.map((p) => {
                  const on = p === pitch
                  const ok = rec.includes(p)
                  return (
                    <button
                      key={p}
                      onClick={() => setPick(p)}
                      aria-pressed={on}
                      className={`rounded-[2px] border py-2 text-[13.5px] font-medium tabular-nums transition-colors ${
                        on
                          ? 'border-[var(--hv-red)] bg-[var(--hv-red)] text-white'
                          : ok
                            ? 'border-[var(--hv-navy)]/45 hover:border-[var(--hv-navy)]'
                            : 'border-dashed border-[var(--hv-navy)]/25 text-[var(--hv-navy)]/40'
                      }`}
                    >
                      {p}
                    </button>
                  )
                })}
              </div>
              <p className="hv-tiny mt-2 text-[var(--hv-mute)]">Solid outlines suit {fmt(dist, 1)} m. Rule of thumb: 1.5 to 3 m per mm of pitch.</p>
            </div>
          </div>

          {/* the wall, at scale */}
          <div className="order-1 lg:order-2 lg:col-span-9">
            <div className="relative select-none pt-9" style={{}}>
              <div className="relative" style={{ aspectRatio: `${(COLS + GUTTER) * 16} / ${ROWS * 9}` }}>
                {/* person for scale, 1.75 m */}
                <svg
                  className="absolute bottom-0 left-0 h-full"
                  style={{ width: pct(GUTTER, COLS + GUTTER) }}
                  viewBox={`0 0 ${GUTTER * CAB_W} ${ROWS * CAB_H}`}
                  preserveAspectRatio="xMidYMax meet"
                  aria-hidden
                >
                  <g fill="var(--hv-navy)" transform={`translate(${GUTTER * CAB_W * 0.5} ${ROWS * CAB_H})`}>
                    <circle cx={0} cy={-1.62} r={0.115} />
                    <path d="M-0.2 -1.47 h0.4 q0.07 0 0.08 0.07 l0.06 0.62 h-0.09 l-0.06 -0.5 h-0.02 v1.28 h-0.15 v-0.74 h-0.04 v0.74 h-0.15 v-1.28 h-0.02 l-0.06 0.5 h-0.09 l0.06 -0.62 q0.01 -0.07 0.08 -0.07 z" />
                  </g>
                  <text x={GUTTER * CAB_W * 0.5} y={ROWS * CAB_H - 1.9} textAnchor="middle" fontSize={0.13} fill="var(--hv-mute)" fontFamily="Mona Sans">
                    1.75 m
                  </text>
                </svg>

                <div
                  ref={grid}
                  className="absolute inset-y-0 right-0 cursor-crosshair touch-none"
                  style={{ left: pct(GUTTER, COLS + GUTTER) }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId)
                    setDown(true)
                    apply(cellAt(e))
                  }}
                  onPointerMove={(e) => {
                    const p = cellAt(e)
                    setHover(p)
                    if (down) apply(p)
                  }}
                  onPointerUp={() => setDown(false)}
                  onPointerLeave={() => setHover(null)}
                  role="application"
                  aria-label={`Wall planner grid. ${c} cabinets wide, ${rows} high. Use the width and height controls to change it.`}
                >
                  {/* drawn, empty cabinets */}
                  <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)`, gap: 3 }} aria-hidden>
                    {Array.from({ length: COLS * ROWS }, (_, i) => (
                      <div key={i} className="border border-[var(--hv-navy)]/20" />
                    ))}
                  </div>

                  {/* chosen cabinets, lit with the showreel; paper seams between cabinets */}
                  <div className="pointer-events-none absolute bottom-0 left-0 overflow-hidden" style={{ width: pct(c, COLS), height: pct(rows, ROWS) }}>
                    <video className="absolute inset-0 h-full w-full scale-[1.45] object-cover" src="/shared/leyardme/intro-video.mp4" autoPlay muted loop playsInline preload="metadata" />
                    <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${c}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }} aria-hidden>
                      {Array.from({ length: c * rows }, (_, i) => (
                        <div key={i} className="outline outline-[1.5px] outline-white" />
                      ))}
                    </div>
                  </div>

                  {preview && (
                    <div
                      className="pointer-events-none absolute bottom-0 left-0 border-2 border-[var(--hv-red)]"
                      style={{ width: pct(preview.c + 1, COLS), height: pct(preview.r + 1, ROWS) }}
                    />
                  )}

                  {/* dimension lines, as on a drawing */}
                  <div className="pointer-events-none absolute left-0 -translate-y-full pb-2" style={{ bottom: pct(rows, ROWS), width: pct(c, COLS) }}>
                    <div className="relative h-3 border-x border-[var(--hv-red)]">
                      <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--hv-red)]" />
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-1.5 text-[12.5px] font-semibold tabular-nums text-[var(--hv-red)]">
                        {fmt(W)} m
                      </span>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute bottom-0 pl-2" style={{ left: pct(c, COLS), height: pct(rows, ROWS) }}>
                    <div className="relative h-full w-3 border-y border-[var(--hv-red)]">
                      <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--hv-red)]" />
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white py-1 text-[12.5px] font-semibold tabular-nums text-[var(--hv-red)] [writing-mode:vertical-rl] rotate-180">
                        {fmt(H)} m
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[2px] bg-[var(--hv-navy)]" />
              <div className="hv-tiny mt-2 flex flex-wrap justify-between gap-2 text-[var(--hv-mute)]">
                <span>Floor. Person shown at 1.75 m.</span>
                <span>
                  Each tile is one cabinet, 600 × 337.5 mm <Confirm>Per-product sizes to confirm</Confirm>
                </span>
              </div>
            </div>

            {/* readout */}
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              {[
                ['Cabinets', `${c * rows}`, `${c} wide, ${rows} high`],
                ['Resolution', `${resX}×${resY}`, quality],
                ['Diagonal', `${Math.round(diag)}"`, `${aspect} format`],
                ['Area', `${fmt(W * H, 1)} m²`, `at ${pitch} mm pitch`],
              ].map(([l, v, s]) => (
                <div key={l}>
                  <dt className="hv-small text-[var(--hv-mute)]">{l}</dt>
                  <dd className="hv-display mt-2 text-[clamp(17px,1.6vw,24px)] tabular-nums">{v}</dd>
                  <dd className="hv-tiny mt-1 text-[var(--hv-mute)]">{s}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* products that fit */}
        <div className="mt-20 border-t border-[var(--hv-line)] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h3 className="hv-display hv-t-m">Fits at {pitch} mm</h3>
            <a href="#contact" className="hv-btn hv-btn-red">
              Get a layout and price for {fmt(W)} × {fmt(H)} m <Arrow />
            </a>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {cards.map((p) => (
              <li key={p.name}>
                <a href="#products" className="group flex items-center gap-4">
                  <div className="grid aspect-square w-[38%] shrink-0 place-items-center bg-[var(--hv-paper)] p-2">
                    {p.image ? <img src={img(p.image)} alt="" className="h-full w-full object-contain" /> : <span className="hv-tiny text-center text-[var(--hv-mute)]">Image to come</span>}
                  </div>
                  <div className="min-w-0">
                    <p className="hv-display text-[14px] leading-[1.25] transition-colors group-hover:text-[var(--hv-red)]">{p.name}</p>
                    <p className="hv-tiny mt-1 text-[var(--hv-mute)]">{p.tag}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <p className="hv-small mt-6 text-[var(--hv-mute)]">We send back a layout drawing and a price, usually within two working days. <Confirm>Response time to confirm</Confirm></p>
        </div>
      </div>
    </section>
  )
}
