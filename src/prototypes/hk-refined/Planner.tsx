import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react'
import { LedWall } from './LedWall'
import { Arrow } from './Header'

// Ported from the homepage-structure prototype; behaviour and copy unchanged, restyled for hk-refined.
const img = (f: string) => `/shared/leyardme/${f}`

function useMedia(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const f = () => setM(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [q])
  return m
}

function Confirm({ children }: { children: ReactNode }) {
  return <span className="ms-1 inline-block rounded-[2px] bg-[#fbeaea] px-1.5 py-0.5 text-[11px] font-semibold leading-none text-[var(--red)]">{children}</span>
}

/** Card whose bottom-right corner sinks in, with the action sitting in the notch (filled with the page white). */
function Notched({ children, action, className = '' }: { children: ReactNode; action?: ReactNode; className?: string }) {
  const r = 8
  const fillet = `radial-gradient(circle at 0 0, transparent ${r - 0.5}px, #fff ${r}px)`
  return (
    <div className={`relative overflow-hidden rounded-[4px] ${className}`}>
      {children}
      <div className="absolute bottom-0 right-0 h-12 w-12 transition-all duration-300 ease-out group-hover:h-14 group-hover:w-14" style={{ background: '#fff', borderTopLeftRadius: r }}>
        <span className="absolute right-0" style={{ top: -r, width: r, height: r, background: fillet }} />
        <span className="absolute bottom-0" style={{ left: -r, width: r, height: r, background: fillet }} />
        {action !== undefined && (
          <span className="absolute bottom-0 right-0 flex items-center justify-center rounded-[3px] bg-[var(--soft)] text-[var(--red)] transition-colors group-hover:bg-[var(--red)] group-hover:text-white" style={{ top: 5, left: 5 }}>
            {action}
          </span>
        )}
      </div>
    </div>
  )
}

/*
 * "Choose your tiles": the wall is built the way a real one is, cabinet by cabinet.
 * Sweep across the cabinet grid (anchored at the floor) to pick how many wide and how high;
 * the chosen cabinets light up with the showreel, next to a person drawn to the same scale.
 * Planning estimate: 16:9 cabinets of 600 x 337.5 mm (per-product sizes to confirm).
 */
const CAB_W = 0.6
const CAB_H = 0.3375
const ROWS = 16 // 5.4 m high
const PITCHES = [0.9, 1.2, 1.5, 1.8, 2.5, 2.9]

const LINES = [
  { name: 'DirectLight Pro', brand: 'Planar', min: 0.9, max: 1.8, image: 'Planar-DirectLight-Pro-Series.webp', note: 'MicroLED' },
  { name: 'TVF Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-tvf.webp', note: 'Stackable, front access' },
  { name: 'DirectLight Slim', brand: 'Planar', min: 0.9, max: 1.8, image: 'product-directlight-slim.webp', note: 'MicroLED, slim' },
  { name: 'NEV Series', brand: 'Leyard', min: 0.9, max: 1.8, image: 'product-nev.png', note: 'Large venues' },
  { name: 'VHC Series', brand: 'Leyard', min: 1.2, max: 2.5, image: 'product-vhc.webp', note: 'Entry level' },
  { name: 'LN Series', brand: 'Leyard', min: 2.6, max: 2.9, image: undefined, note: 'Rental, indoor and outdoor' },
]

const ROOMS = [
  { label: 'Meeting room', c: 5, r: 5, d: 3 },
  { label: 'Lobby', c: 10, r: 10, d: 5 },
  { label: 'Control room', c: 12, r: 7, d: 4 },
  { label: 'Auditorium', c: 16, r: 16, d: 9 },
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

function SizeInput({ value, onCommit, label }: { value: number; onCommit: (v: number) => void; label: string }) {
  const [text, setText] = useState<string | null>(null)
  return (
    <input
      aria-label={label}
      inputMode="decimal"
      value={text ?? fmt(value)}
      onChange={(e) => setText(e.target.value)}
      onBlur={() => {
        const n = parseFloat((text ?? '').replace(',', '.'))
        if (!Number.isNaN(n)) onCommit(n)
        setText(null)
      }}
      onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
      className="w-16 rounded-[3px] bg-[var(--soft)] px-2 py-1.5 text-center text-[17px] font-semibold tabular-nums outline-none focus:ring-1 focus:ring-[var(--ink)]/40"
    />
  )
}

export function Planner() {
  const wide = useMedia('(min-width: 768px)')
  const COLS = wide ? 24 : 12 // 14.4 m or 7.2 m wide
  const GUTTER = 2 // two cabinet-widths of room on the left for the person

  const [cols, setCols] = useState(10)
  const [rows, setRows] = useState(10)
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
    ...lines.slice(0, kit ? 3 : 4).map((l) => ({ name: l.name, tag: l.brand, image: l.image, note: l.note })),
    ...(kit ? [{ name: kit.label, tag: 'Complete™ kit', image: kit.image, note: 'Ready-made kit near this size' }] : []),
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

  return (
    <section id="planner" className="scroll-mt-24 pb-24 lg:pb-32" aria-labelledby="pl-h">
      <div className="hkr-wrap">
      <div className="hkr-reveal max-w-[760px]">
        <h2 id="pl-h" className="hkr-display text-[24px] uppercase sm:text-[30px] lg:text-[36px]">Choose your tiles</h2>
        <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-[var(--mute)] lg:text-[17px]">
          An LED wall is built from cabinets. Sweep across the grid to choose how many wide and how high, and see it next to a person at the same scale.
        </p>
        <a href="#contact" className="hkr-link mt-5">
          <span className="hkr-rule" />
          Or talk to an engineer
        </a>
      </div>

      <div dir="ltr">
      {/* Presets and exact size */}
      <div className="mt-12 flex flex-col gap-5 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="hkr-noscroll -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {ROOMS.map((room) => {
            const on = room.c === c && room.r === rows
            return (
              <button
                key={room.label}
                onClick={() => {
                  setCols(Math.min(room.c, COLS))
                  setRows(room.r)
                  setDist(room.d)
                  setPick(null)
                }}
                className={`shrink-0 rounded-[3px] px-3.5 py-2 text-[14px] ${on ? 'bg-[var(--ink)] text-white' : 'bg-[var(--soft)] text-[var(--ink)]/75 hover:text-[var(--ink)]'}`}
              >
                {room.label}
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-2 text-[14px] text-[var(--ink)]/60">
          Or type a size
          <SizeInput label="Width in metres" value={W} onCommit={(v) => { setCols(clamp(Math.round(v / CAB_W), 1, COLS)); setPick(null) }} />
          ×
          <SizeInput label="Height in metres" value={H} onCommit={(v) => { setRows(clamp(Math.round(v / CAB_H), 1, ROWS)); setPick(null) }} />
          m
        </div>
      </div>

      {/* The cabinet grid, at scale, with a person in the left margin */}
      <div className="relative mt-8 select-none" style={{ aspectRatio: `${(COLS + GUTTER) * 16} / ${ROWS * 9}` }}>
        <svg className="absolute bottom-0 left-0 h-full" style={{ width: pct(GUTTER, COLS + GUTTER) }} viewBox={`0 0 ${GUTTER * CAB_W} ${ROWS * CAB_H}`} preserveAspectRatio="xMidYMax meet" aria-hidden>
          <g fill="#112228" opacity="0.8">
            <circle cx={GUTTER * CAB_W * 0.5} cy={ROWS * CAB_H - 1.63} r={0.12} />
            <path
              d={`M${GUTTER * CAB_W * 0.5 - 0.21} ${ROWS * CAB_H - 1.45} h0.42 q0.06 0 0.06 0.06 v0.62 h-0.1 v-0.5 h-0.02 v1.27 h-0.17 v-0.78 h-0.04 v0.78 h-0.17 v-1.27 h-0.02 v0.5 h-0.1 v-0.62 q0 -0.06 0.06 -0.06 z`}
            />
          </g>
        </svg>

        <div
          ref={grid}
          className="absolute inset-y-0 right-0 touch-none"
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
        >
          {/* empty cabinets */}
          <div
            className="absolute inset-0 grid cursor-crosshair"
            style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)`, gap: 2 }}
            aria-hidden
          >
            {Array.from({ length: COLS * ROWS }, (_, i) => (
              <div key={i} className="rounded-[1px] bg-[var(--soft)]" />
            ))}
          </div>

          {/* chosen cabinets, lit */}
          <div className="pointer-events-none absolute bottom-0 left-0 overflow-hidden rounded-[2px]" style={{ width: pct(c, COLS), height: pct(rows, ROWS) }}>
            <LedWall cols={c} rows={rows} powerOnScroll={false} fill className="h-full w-full" />
          </div>

          {/* hover preview */}
          {preview && (
            <div
              className="pointer-events-none absolute bottom-0 left-0 rounded-[2px] border-2 border-dashed border-[var(--red)]"
              style={{ width: pct(preview.c + 1, COLS), height: pct(preview.r + 1, ROWS) }}
            />
          )}

          {/* size tag above the chosen wall */}
          <div className="pointer-events-none absolute left-0 pb-1.5" style={{ bottom: pct(rows, ROWS) }}>
            <span className="whitespace-nowrap rounded-[2px] bg-[var(--ink)] px-2 py-1 text-[12px] font-semibold tabular-nums text-white">
              {fmt(W)} × {fmt(H)} m
            </span>
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap justify-between gap-2 border-t-2 border-[var(--ink)]/15 pt-2 text-[12px] text-[var(--ink)]/45">
        <span>Floor · person shown at 1.75 m</span>
        <span>
          Each tile is one cabinet, 600 × 337.5 mm <Confirm>Per-product sizes to confirm</Confirm>
        </span>
      </div>

      {/* Settings and readout */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-baseline justify-between">
            <label htmlFor="hs-dist" className="text-[14px] text-[var(--ink)]/60">
              Closest viewers stand
            </label>
            <span className="text-[20px] font-semibold tabular-nums">{fmt(dist, 1)} m</span>
          </div>
          <input
            id="hs-dist"
            type="range"
            min={1}
            max={15}
            step={0.5}
            value={dist}
            onChange={(e) => {
              setDist(Number(e.target.value))
              setPick(null)
            }}
            className="mt-3 w-full accent-[#af272f]"
          />
          <p className="mt-6 text-[14px] text-[var(--ink)]/60">Pixel pitch (mm)</p>
          <div className="mt-2 flex gap-1.5">
            {PITCHES.map((p) => {
              const on = p === pitch
              const ok = rec.includes(p)
              return (
                <button
                  key={p}
                  onClick={() => setPick(p)}
                  className={`flex-1 rounded-[3px] py-2 text-[14px] tabular-nums ${on ? 'bg-[var(--red)] text-white' : ok ? 'bg-[var(--soft)] text-[var(--ink)]' : 'text-[var(--ink)]/50 ring-1 ring-[var(--ink)]/12 hover:text-[var(--ink)]'}`}
                >
                  {p}
                </button>
              )
            })}
          </div>
          <p className="mt-2 text-[12px] text-[var(--ink)]/45">Filled chips suit {fmt(dist, 1)} m. Rule of thumb: 1.5 to 3 m per mm of pitch.</p>
          <p className="mt-4 flex items-center gap-2.5 border-t border-[var(--line)] pt-4 text-[13px] text-[var(--ink)]/70">
            <img src="/hk-refined/saudi-made.svg" alt="" className="h-7 w-7 shrink-0" />
            Our LED walls made in Saudi Arabia cover 0.9 to 3.9 mm pixel pitch.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 lg:col-span-8">
          {[
            ['Cabinets', `${c * rows}`, `${c} wide, ${rows} high`],
            ['Resolution', `${resX} × ${resY}`, quality],
            ['Diagonal', `${Math.round(diag)}"`, `${aspect} format`],
            ['Area', `${fmt(W * H, 1)} sqm`, `${fmt(W)} × ${fmt(H)} m`],
          ].map(([l, v, s]) => (
            <div key={l} className="border-t border-[var(--ink)]/10 pt-3">
              <dt className="text-[13px] text-[var(--ink)]/50">{l}</dt>
              <dd className="mt-1.5 text-[22px] font-semibold tabular-nums sm:text-[26px]">{v}</dd>
              <dd className="text-[13px] text-[var(--ink)]/50">{s}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Matching products */}
      <div className="mt-14">
        <h3 className="hkr-display text-[20px] uppercase lg:text-[22px]">Fits at {pitch} mm</h3>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cards.map((p) => (
            <a key={p.name} href="#products" className="group block">
              <Notched action={<Arrow />} className="bg-[var(--soft)]">
                <div className="flex aspect-[4/3] items-center justify-center p-4">
                  {p.image ? <img src={img(p.image)} alt="" className="h-full w-full object-contain mix-blend-multiply" /> : <span className="text-[13px] text-[var(--ink)]/45">Image to come</span>}
                </div>
              </Notched>
              <p className="mt-3 text-[12px] text-[var(--ink)]/50">{p.tag}</p>
              <p className="text-[16px] font-semibold group-hover:text-[var(--red)]">{p.name}</p>
              <p className="text-[13px] text-[var(--ink)]/60">{p.note}</p>
            </a>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#contact" className="inline-flex items-center gap-2 h-12 rounded-[3px] bg-[var(--red)] px-6 text-[14.5px] font-semibold text-white hover:bg-[#93212a]">
            Get a quote for {fmt(W)} × {fmt(H)} m <Arrow />
          </a>
          <span className="text-[14px] text-[var(--ink)]/50">We send back a layout drawing and a price.</span>
        </div>
      </div>
      </div>
      </div>
    </section>
  )
}
