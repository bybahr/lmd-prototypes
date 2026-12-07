import { useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from 'react'
import { Arrow, Confirm, InView, img, useMedia } from '../ui'

/*
 * "Choose your tiles": the wall drawn the way the hero draws it. A sheet of empty cabinets
 * in navy hairlines; the chosen ones switch on with the showreel in a wave from the bottom left,
 * with dimension lines and a person to the same scale. Drag across the sheet or type a size.
 * Planning estimate: 16:9 cabinets of 600 x 337.5 mm (per-product sizes to confirm).
 * Pitch rule of thumb and product matching carried over from the earlier planner.
 */
const CW = 0.6
const CH = 0.3375
const PITCHES = [0.9, 1.2, 1.5, 1.8, 2.5, 2.9]

const LINES = [
  { name: 'DirectLight Pro', brand: 'Planar', min: 0.9, max: 1.8, image: 'Planar-DirectLight-Pro-Series.webp' },
  { name: 'TVF Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-tvf.webp' },
  { name: 'DirectLight Slim', brand: 'Planar', min: 0.9, max: 1.8, image: 'product-directlight-slim.webp' },
  { name: 'NEV Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-nev.png' },
  { name: 'VHC Series', brand: 'Leyard', min: 1.2, max: 2.5, image: 'product-vhc.webp' },
  { name: 'LN Series', brand: 'Leyard', min: 2.6, max: 2.9, image: undefined },
]

const ROOMS = [
  { label: 'Meeting room', c: 6, r: 6, d: 3 },
  { label: 'Lobby', c: 10, r: 9, d: 5 },
  { label: 'Control room', c: 14, r: 8, d: 4 },
  { label: 'Auditorium', c: 20, r: 12, d: 10 },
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

// Same figure as the hero drawing (mm, feet at fy)
function personPath(px: number, fy: number) {
  return (
    `M${px - 45},${fy - 1520} L${px - 205},${fy - 1465} L${px - 240},${fy - 1100} L${px - 220},${fy - 840} ` +
    `L${px - 185},${fy - 840} L${px - 175},${fy - 1080} L${px - 160},${fy - 950} L${px - 150},${fy - 500} ` +
    `L${px - 125},${fy - 40} L${px - 160},${fy} L${px - 30},${fy} L${px - 35},${fy - 500} L${px},${fy - 860} ` +
    `L${px + 35},${fy - 500} L${px + 30},${fy} L${px + 160},${fy} L${px + 125},${fy - 40} L${px + 150},${fy - 500} ` +
    `L${px + 160},${fy - 950} L${px + 175},${fy - 1080} L${px + 185},${fy - 840} L${px + 220},${fy - 840} ` +
    `L${px + 240},${fy - 1100} L${px + 205},${fy - 1465} L${px + 45},${fy - 1520} Z ` +
    `M${px + 105},${fy - 1640} A105,105 0 1 1 ${px - 105},${fy - 1640} A105,105 0 1 1 ${px + 105},${fy - 1640}`
  )
}

function arrow(x: number, y: number, dx: number, dy: number, s: number) {
  const k = s * 0.38
  const bx = x - dx * s
  const by = y - dy * s
  return `M${bx - dy * k},${by + dx * k} L${x},${y} L${bx + dy * k},${by - dx * k}`
}

function Stepper({ label, value, sub, onStep }: { label: string; value: string; sub: string; onStep: (d: 1 | -1) => void }) {
  return (
    <div>
      <p className="t-small mute">{label}</p>
      <div className="mt-2 flex items-stretch border border-[var(--hd-navy)]/25" style={{ borderRadius: 2 }}>
        <button type="button" aria-label={`Less ${label.toLowerCase()}`} onClick={() => onStep(-1)} className="w-11 text-[20px] hover:bg-[var(--hd-fog)]">
          −
        </button>
        <div className="flex-1 border-x border-[var(--hd-navy)]/15 py-2 text-center">
          <div className="hd-display whitespace-nowrap text-[15px] leading-tight sm:text-[18px]">{value}</div>
          <div className="t-cap mute">{sub}</div>
        </div>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} onClick={() => onStep(1)} className="w-11 text-[20px] hover:bg-[var(--hd-fog)]">
          +
        </button>
      </div>
    </div>
  )
}

export default function Planner() {
  const wide = useMedia('(min-width: 768px)')
  const COLS = wide ? 20 : 10
  const ROWS = wide ? 12 : 10
  const GUT = wide ? 3.2 : 2.6 // metres-ish of room on the left for the person, in cabinet widths below
  const gutM = GUT * CW
  const topM = 0.62
  const rightM = wide ? 0.75 : 0.45
  const floorM = 0.22

  const [cols, setCols] = useState(10)
  const [rows, setRows] = useState(9)
  const [dist, setDist] = useState(5)
  const [pick, setPick] = useState<number | null>(null)
  const [hover, setHover] = useState<{ c: number; r: number } | null>(null)
  const [down, setDown] = useState(false)
  const prev = useRef({ c: 10, r: 9 })

  const c = Math.min(cols, COLS)
  const r = Math.min(rows, ROWS)
  const W = c * CW
  const H = r * CH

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
      if (Math.abs(best.size - diag) / best.size < 0.2) return { image: best.image, label: `${best.name} ${best.size}″` }
    }
    if (aspect === '21:9' || aspect === '32:9') return { image: 'product-uc-complete.webp', label: `UC Complete ${aspect}` }
    return null
  }, [aspect, diag])
  const cards = [
    ...(kit ? [{ name: kit.label, tag: 'Complete™ kit near this size', image: kit.image }] : []),
    ...lines.slice(0, kit ? 2 : 3).map((l) => ({ name: l.name, tag: `${l.brand} · ${l.min}–${l.max} mm`, image: l.image })),
  ]

  // Sheet geometry in metres
  const gw = COLS * CW
  const gh = ROWS * CH
  const vb = { x: -gutM, y: -topM, w: gutM + gw + rightM, h: topM + gh + floorM }
  const pctX = (x: number) => `${((x - vb.x) / vb.w) * 100}%`
  const pctY = (y: number) => `${((y - vb.y) / vb.h) * 100}%`
  const pctW = (w: number) => `${(w / vb.w) * 100}%`
  const pctH = (h: number) => `${(h / vb.h) * 100}%`

  const set = (nc: number, nr: number) => {
    prev.current = { c, r }
    setCols(clamp(nc, 1, COLS))
    setRows(clamp(nr, 1, ROWS))
    setPick(null)
  }

  const grid = useRef<HTMLDivElement>(null)
  const cellAt = (e: RPointerEvent) => {
    const b = grid.current!.getBoundingClientRect()
    return {
      c: clamp(Math.floor(((e.clientX - b.left) / b.width) * COLS), 0, COLS - 1),
      r: clamp(Math.floor(((b.bottom - e.clientY) / b.height) * ROWS), 0, ROWS - 1),
    }
  }
  const preview = hover && !down ? hover : null

  // Wall top-left in sheet coordinates
  const wallTop = gh - H
  const dimY = wallTop - 0.3
  const dimX = W + 0.32
  const a = 0.09

  return (
    <section id="design-your-wall" className="wrap bg-white pb-24 lg:pb-36">
      <InView className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h2 className="hd-display t-l rise">Choose your tiles</h2>
          <p className="t-lead mute rise mt-5 max-w-[46ch]" style={{ '--d': '0.08s' } as CSSProperties}>
            Every LED wall is built from cabinets. Drag across the sheet to set the width and height, and see your wall next to a
            person at the same scale.
          </p>
        </div>
        <div className="lg:col-span-6 lg:justify-self-end">
          <p className="t-small mute mb-2.5">Start from a room</p>
          <div className="no-scrollbar -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="flex border border-[var(--hd-navy)]/25" style={{ borderRadius: 2 }}>
              {ROOMS.map((room, i) => {
                const on = Math.min(room.c, COLS) === c && Math.min(room.r, ROWS) === r
                return (
                  <button
                    key={room.label}
                    type="button"
                    onClick={() => {
                      set(room.c, room.r)
                      setDist(room.d)
                    }}
                    className={`whitespace-nowrap px-4 py-2.5 text-[14px] transition-colors ${i ? 'border-s border-[var(--hd-navy)]/15' : ''} ${on ? 'bg-[var(--hd-navy)] text-white' : 'hover:bg-[var(--hd-fog)]'}`}
                  >
                    {room.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </InView>

      {/* The sheet */}
      <div className="relative mt-10 select-none lg:mt-14" style={{ aspectRatio: `${vb.w} / ${vb.h}` }}>
        <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} aria-hidden>
          <g fill="none" stroke="var(--hd-navy)" strokeWidth="1" vectorEffect="non-scaling-stroke">
            {/* floor */}
            <path d={`M${vb.x},${gh} L${vb.x + vb.w},${gh}`} strokeWidth="2" vectorEffect="non-scaling-stroke" />
            {/* person for scale, 1.75 m */}
            <g transform={`translate(${-gutM / 2} 0) scale(0.001)`}>
              <path d={personPath(0, gh * 1000)} strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />
            </g>
          </g>
        </svg>

        {/* Cabinet grid */}
        <div
          ref={grid}
          className="absolute cursor-crosshair touch-none"
          style={{ left: pctX(0), top: pctY(0), width: pctW(gw), height: pctH(gh) }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            setDown(true)
            const p = cellAt(e)
            set(p.c + 1, p.r + 1)
          }}
          onPointerMove={(e) => {
            const p = cellAt(e)
            setHover(p)
            if (down) set(p.c + 1, p.r + 1)
          }}
          onPointerUp={() => setDown(false)}
          onPointerLeave={() => setHover(null)}
        >
          {/* the lit wall plays the showreel */}
          <div className="absolute bottom-0 left-0 overflow-hidden bg-black" style={{ width: `${(c / COLS) * 100}%`, height: `${(r / ROWS) * 100}%` }}>
            <video
              src="/shared/leyardme/intro-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
              className="absolute inset-0 h-full w-full scale-[1.45] object-cover"
            />
          </div>
          {/* cabinet masks: white when off, clear when lit, switching on in a wave */}
          <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }} aria-hidden>
            {Array.from({ length: COLS * ROWS }, (_, i) => {
              const cc = i % COLS
              const rr = ROWS - 1 - Math.floor(i / COLS) // from the floor
              const lit = cc < c && rr < r
              const wasLit = cc < prev.current.c && rr < prev.current.r
              const d = lit && !wasLit ? Math.min(0.6, (cc + rr) * 0.022) : 0
              return (
                <div
                  key={i}
                  style={{
                    transitionDelay: `${d}s`,
                    boxShadow: lit ? 'inset 0 0 0 0.5px rgb(255 255 255 / 0.16)' : 'inset 0 0 0 0.5px rgb(15 27 51 / 0.22)',
                  }}
                  className={`transition-[background-color] duration-200 ${lit ? 'bg-transparent' : 'bg-white'}`}
                />
              )
            })}
          </div>
          {preview && (
            <div
              className="pointer-events-none absolute bottom-0 left-0 border-[1.5px] border-[var(--hd-red)]"
              style={{ width: `${((preview.c + 1) / COLS) * 100}%`, height: `${((preview.r + 1) / ROWS) * 100}%` }}
            />
          )}
        </div>
        {/* Dimension lines drawn over the cabinets, like the hero sheet */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} aria-hidden>
          <g fill="none" stroke="var(--hd-navy)" strokeWidth="1">
            {/* width dimension */}
            <g className="transition-opacity" stroke="var(--hd-navy)">
              <path d={`M0,${wallTop - 0.05} L0,${dimY - 0.08} M${W},${wallTop - 0.05} L${W},${dimY - 0.08}`} strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
              <path d={`M0,${dimY} L${W},${dimY} ${arrow(0, dimY, -1, 0, a)} ${arrow(W, dimY, 1, 0, a)}`} vectorEffect="non-scaling-stroke" />
              {/* height dimension */}
              <path d={`M${W + 0.05},${wallTop} L${dimX + 0.08},${wallTop}`} strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
              <path d={`M${dimX},${wallTop} L${dimX},${gh} ${arrow(dimX, wallTop, 0, -1, a)} ${arrow(dimX, gh, 0, 1, a)}`} vectorEffect="non-scaling-stroke" />
            </g>
          </g>
        </svg>
        {/* dimension labels */}
        <span
          className="hd-display pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap bg-white px-1.5 pb-0.5 text-[clamp(11px,1vw,15px)]"
          style={{ left: pctX(W / 2), top: pctY(dimY) }}
        >
          {fmt(W)} m
        </span>
        <span
          className={`hd-display pointer-events-none absolute -translate-y-1/2 whitespace-nowrap bg-white px-1.5 text-[clamp(11px,1vw,15px)] ${wide ? '' : '-translate-x-full'}`}
          style={{ left: pctX(wide ? dimX + 0.04 : dimX - 0.03), top: pctY(wallTop + H / 2) }}
        >
          {fmt(H)} m
        </span>
        <span className="t-cap mute pointer-events-none absolute -translate-x-1/2 pt-1.5" style={{ left: pctX(-gutM / 2), top: pctY(gh) }}>
          1.75 m
        </span>

      </div>
      <p className="t-cap mute mt-3 flex flex-wrap justify-between gap-2">
        <span>Drag across the sheet, or use the controls below.</span>
        <span>
          Each tile is one cabinet, 600 × 337.5 mm <Confirm>per-product sizes to confirm</Confirm>
        </span>
      </p>

      {/* Controls, title block, matching products */}
      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <div className="grid content-start gap-7 lg:col-span-4">
          <div className="grid grid-cols-2 gap-4">
            <Stepper label="Width" value={`${fmt(W)} m`} sub={`${c} cabinets`} onStep={(d) => set(c + d, r)} />
            <Stepper label="Height" value={`${fmt(H)} m`} sub={`${r} cabinets`} onStep={(d) => set(c, r + d)} />
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="hd-dist" className="t-small mute">
                Closest viewers stand
              </label>
              <span className="hd-display text-[16px]">{fmt(dist, 1)} m</span>
            </div>
            <input
              id="hd-dist"
              type="range"
              min={1}
              max={15}
              step={0.5}
              value={dist}
              onChange={(e) => {
                setDist(Number(e.target.value))
                setPick(null)
              }}
              className="mt-2 w-full"
            />
          </div>
          <div>
            <p className="t-small mute">Pixel pitch, mm</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {PITCHES.map((p) => {
                const on = p === pitch
                const ok = rec.includes(p)
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPick(p)}
                    style={{ borderRadius: 2 }}
                    className={`border py-2 text-[14px] tabular-nums transition-colors ${on ? 'border-[var(--hd-red)] bg-[var(--hd-red)] text-white' : ok ? 'border-[var(--hd-navy)]/50 hover:border-[var(--hd-navy)]' : 'border-dashed border-[var(--hd-navy)]/25 text-[var(--hd-navy)]/40'}`}
                  >
                    {p}
                  </button>
                )
              })}
            </div>
            <p className="t-cap mute mt-2">Solid outlines suit {fmt(dist, 1)} m. Rule of thumb: 1.5 to 3 m per mm of pitch.</p>
          </div>
        </div>

        {/* Title block, drawn like the hero's */}
        <div className="border border-[var(--hd-navy)] lg:col-span-4 lg:self-start">
          <div className="flex items-center justify-between border-b border-[var(--hd-navy)]/20 px-4 py-3">
            <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[14px] w-auto" />
            <span className="t-cap mute">Your wall</span>
          </div>
          <dl className="grid grid-cols-2">
            {[
              ['Size', `${fmt(W)} × ${fmt(H)} m`],
              ['Cabinets', `${c * r}  (${c} × ${r})`],
              ['Resolution', `${resX} × ${resY}`],
              ['Picture', quality],
              ['Diagonal', `${Math.round(diag)}″ · ${aspect}`],
              ['Area', `${fmt(W * H, 1)} sqm`],
            ].map(([l, v], i) => (
              <div key={l} className={`border-b border-[var(--hd-navy)]/20 px-4 py-3 ${i % 2 === 0 ? 'border-e' : ''}`}>
                <dt className="t-cap mute">{l}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="p-4">
            <a href="#contact" className="hd-btn hd-btn-red w-full justify-between">
              Get a quote for {fmt(W)} × {fmt(H)} m <Arrow />
            </a>
            <p className="t-cap mute mt-2.5">We send back a layout drawing and a price.</p>
          </div>
        </div>

        <div className="lg:col-span-4">
          <p className="t-small mute">Fits at {pitch} mm</p>
          <ul className="mt-3 grid gap-3">
            {cards.map((p) => (
              <li key={p.name}>
                <a href="#products" className="group flex items-center gap-4">
                  <span className="plate grid aspect-[7/5] w-[112px] shrink-0 place-items-center overflow-hidden">
                    {p.image ? <img src={img(p.image)} alt="" className="h-full w-full object-contain p-1.5" /> : <span className="t-cap mute">Image to come</span>}
                  </span>
                  <span className="flex-1">
                    <span className="t-cap mute block">{p.tag}</span>
                    <span className="block text-[16px] font-semibold group-hover:text-[var(--hd-red)]">{p.name}</span>
                  </span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
