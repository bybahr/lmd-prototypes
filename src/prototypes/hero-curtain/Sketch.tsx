/*
 * Line drawing of the Leyard M135 all-in-one LED wall.
 * Traced over /shared/leyardme/product-m135.webp (700x500): every coordinate
 * below is a pixel position in that photo, so the sketch lines up exactly with
 * the product cut-out (public/hero-curtain/m135-cutout.png, cropped from the
 * same photo at x=80, y=28) placed in the same viewBox.
 *
 * The stand is symmetric about x = 339 (mirror: x' = 678 - x).
 */

export const VIEWBOX = { x: 16, y: -34, w: 668, h: 560 }

/**
 * The screen drawn as a grid of tiles (photo px). 5 x 5 tiles of 16:9 make the
 * 16:9 screen. Note: this is a drawing device; the real cabinet layout of the
 * M135 is not stated in our sources (to confirm with the client).
 */
export const SCREEN = { x: 85, y: 34, w: 507, h: 286 }
export const GRID = { cols: 5, rows: 5 }

/** Position of a photo-space box as percentages of the stage. */
export function box(x: number, y: number, w: number, h: number) {
  return {
    left: `${((x - VIEWBOX.x) / VIEWBOX.w) * 100}%`,
    top: `${((y - VIEWBOX.y) / VIEWBOX.h) * 100}%`,
    width: `${(w / VIEWBOX.w) * 100}%`,
    height: `${(h / VIEWBOX.h) * 100}%`,
  }
}

const M = (x: number) => 678 - x

type D = { d?: number }
const dl = (d: number) => ({ ['--d' as string]: `${d}s` })

function R({ x, y, w, h, d = 0, cls = 'line' }: { x: number; y: number; w: number; h: number; cls?: string } & D) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      pathLength={1}
      className={`hc-draw ${cls}`}
      style={dl(d)}
    />
  )
}

function P({ d: path, delay = 0, cls = 'line' }: { d: string; delay?: number; cls?: string }) {
  return <path d={path} pathLength={1} className={`hc-draw ${cls}`} style={dl(delay)} />
}

function L({ x1, y1, x2, y2, d = 0, cls = 'line' }: { x1: number; y1: number; x2: number; y2: number; cls?: string } & D) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} pathLength={1} className={`hc-draw ${cls}`} style={dl(d)} />
}

function Callout({ x, y, tx, ty, label, d, anchor = 'start' }: { x: number; y: number; tx: number; ty: number; label: string; d: number; anchor?: 'start' | 'end' }) {
  return (
    <g>
      <L x1={x} y1={y} x2={tx} y2={ty} d={d} cls="cons" />
      <circle cx={tx} cy={ty} r={1.6} className="hc-fade dot" style={dl(d + 0.5)} />
      <text x={x + (anchor === 'start' ? 3 : -3)} y={y + 2.2} textAnchor={anchor} className="hc-fade t-small" style={dl(d + 0.4)}>
        {label}
      </text>
    </g>
  )
}

export default function Sketch({ compact = false }: { compact?: boolean }) {
  const v = VIEWBOX
  const grooves = [325, 328.5, 331.5, 334.5, 337]
  const dimFont = compact ? 15 : 7.5

  const leftBase = (
    <>
      {/* front foot */}
      <P d="M210,430 L128,441 L124,445 L124,452 L132,452 L210,439" delay={0.75} />
      {/* rear foot */}
      <P d="M207,428 L162,421 L148,422 L148,430 L160,430 L205,433" delay={0.8} />
      {/* casters */}
      <R x={127} y={452} w={14} h={7} d={0.95} />
      <circle cx={134} cy={462} r={3.6} pathLength={1} className="hc-draw line" style={dl(1)} />
      <R x={150} y={430} w={9} h={5} d={0.95} />
      <circle cx={154.5} cy={437.5} r={2.4} pathLength={1} className="hc-draw line" style={dl(1)} />
      {/* bracket under crossbar */}
      <P d="M255,439 L265,439 L265,449 L260,453 L255,449 Z" delay={0.95} />
    </>
  )

  return (
    <svg
      viewBox={`${v.x} ${v.y} ${v.w} ${v.h}`}
      className="hc-sk absolute inset-0 h-full w-full overflow-visible"
      aria-hidden
    >
      <style>{`
        .hc-sk .line { fill: none; stroke: var(--hc-navy); stroke-width: 1.1; }
        .hc-sk .thin { fill: none; stroke: var(--hc-navy); stroke-width: 0.6; opacity: .7; }
        .hc-sk .cons { fill: none; stroke: var(--hc-navy); stroke-width: 0.6; opacity: .45; }
        .hc-sk .dash { fill: none; stroke: var(--hc-navy); stroke-width: 0.6; opacity: .35; }
        .hc-sk .dot { fill: var(--hc-navy); }
        .hc-sk text { fill: var(--hc-navy); font-family: 'Mona Sans', system-ui, sans-serif; }
        .hc-sk .t-dim { font-size: ${dimFont}px; font-weight: 500; }
        .hc-sk .t-small { font-size: 7.2px; opacity: .8; }
        .hc-sk .t-big { font-size: 8.6px; font-weight: 700; }
        .hc-sk .t-red { fill: var(--hc-red); }
        .hc-sk .arrow { fill: var(--hc-navy); }
        .hc-sk .bg { fill: var(--hc-paper); }
      `}</style>

      {/* ---------- construction lines (centre lines, diagonal) ---------- */}
      <g className="hc-fade" style={dl(0.9)}>
        <line x1={86} y1={319} x2={591} y2={35} className="dash" strokeDasharray="5 4" />
      </g>
      <g transform="translate(338.5 177) rotate(-29.43)" className="hc-fade" style={dl(1.3)}>
        <rect x={-30} y={compact ? -24 : -15} width={60} height={compact ? 20 : 11} className="bg" />
        <text x={0} y={compact ? -9 : -7} textAnchor="middle" className="t-dim">
          135″ · 16:9
        </text>
      </g>

      {/* ---------- the product ---------- */}
      {/* LED display surface */}
      <R x={85} y={34} w={507} h={286} d={0.05} />
      {/* tile grid over the screen */}
      {Array.from({ length: GRID.cols - 1 }, (_, i) => {
        const x = SCREEN.x + ((i + 1) * SCREEN.w) / GRID.cols
        return <L key={`c${i}`} x1={x} y1={SCREEN.y} x2={x} y2={SCREEN.y + SCREEN.h} d={0.2 + i * 0.06} cls="thin" />
      })}
      {Array.from({ length: GRID.rows - 1 }, (_, j) => {
        const y = SCREEN.y + ((j + 1) * SCREEN.h) / GRID.rows
        return <L key={`r${j}`} x1={SCREEN.x} y1={y} x2={SCREEN.x + SCREEN.w} y2={y} d={0.3 + j * 0.06} cls="thin" />
      })}
      {/* lower bezel bar with grooves */}
      <R x={85} y={320} w={507} h={19} d={0.35} />
      {grooves.map((y, i) => (
        <L key={y} x1={87} y1={y} x2={590} y2={y} d={0.45 + i * 0.05} cls="thin" />
      ))}
      {/* Leyard badge on the bar */}
      <R x={562} y={321.5} w={23} h={2.6} d={0.7} cls="thin" />
      {/* mounting plate + columns */}
      <R x={212} y={339} w={254} h={5} d={0.5} />
      <R x={213} y={344} w={15} h={78} d={0.55} />
      <R x={450} y={344} w={15} h={78} d={0.55} />
      <R x={207} y={421} w={27} h={9} d={0.7} />
      <R x={444} y={421} w={27} h={9} d={0.7} />
      {/* base crossbar */}
      <R x={205} y={430} w={268} h={8} d={0.7} />
      {leftBase}
      <g transform={`translate(${M(0)} 0) scale(-1 1)`}>{leftBase}</g>

      {/* floor */}
      <g className="hc-fade" style={dl(1.1)}>
        <line x1={40} y1={466} x2={640} y2={466} className="thin" />
      </g>

      {/* ---------- dimensions ---------- */}
      {/* width */}
      <L x1={85} y1={30} x2={85} y2={-22} d={1} cls="thin" />
      <L x1={592} y1={30} x2={592} y2={-22} d={1} cls="thin" />
      <L x1={85} y1={-14} x2={592} y2={-14} d={1.1} cls="thin" />
      <g className="hc-fade" style={dl(1.3)}>
        <path d="M85,-14 l7,-2.4 v4.8 Z" className="arrow" />
        <path d="M592,-14 l-7,-2.4 v4.8 Z" className="arrow" />
        <rect x={compact ? 268 : 290} y={compact ? -26 : -20} width={compact ? 141 : 97} height={compact ? 16 : 11} className="bg" />
        <text x={338.5} y={compact ? -12.5 : -11.6} textAnchor="middle" className="t-dim">
          1920 px · Full HD
        </text>
      </g>
      {/* height */}
      {!compact && (
        <>
          <L x1={596} y1={34} x2={624} y2={34} d={1} cls="thin" />
          <L x1={596} y1={320} x2={624} y2={320} d={1} cls="thin" />
          <L x1={616} y1={34} x2={616} y2={320} d={1.1} cls="thin" />
          <g className="hc-fade" style={dl(1.3)}>
            <path d="M616,34 l-2.4,7 h4.8 Z" className="arrow" />
            <path d="M616,320 l-2.4,-7 h4.8 Z" className="arrow" />
            <g transform="translate(616 177) rotate(90)">
              <rect x={-24} y={-6} width={48} height={11} className="bg" />
              <text x={0} y={2.4} textAnchor="middle" className="t-dim">
                1080 px
              </text>
            </g>
          </g>
        </>
      )}

      {/* ---------- balloons + title block (desktop only) ---------- */}
      {!compact && (
        <>
          <Callout x={104} y={58} tx={92} ty={44} label="LED display surface" d={1.2} />
          <Callout x={104} y={360} tx={112} ty={337} label="Lower bezel bar" d={1.3} />
          <Callout x={240} y={386} tx={228} ty={378} label="Stand column ×2" d={1.4} />
          <Callout x={300} y={456} tx={290} ty={438} label="Base frame on casters" d={1.5} />
          <Callout x={558} y={358} tx={574} ty={323} label="Leyard badge" d={1.6} anchor="end" />


          <g className="hc-fade" style={dl(1.8)}>
            <rect x={440} y={478} width={240} height={44} className="thin" />
            <line x1={440} y1={493} x2={680} y2={493} className="thin" />
            <line x1={440} y1={508} x2={680} y2={508} className="thin" />
            <line x1={618} y1={478} x2={618} y2={493} className="thin" />
            <line x1={560} y1={508} x2={560} y2={522} className="thin" />
            <line x1={618} y1={508} x2={618} y2={522} className="thin" />
            <text x={446} y={488.4} className="t-big">Leyard Middle East</text>
            <text x={624} y={488.4} className="t-big t-red">DWG 001</text>
            <text x={446} y={503} className="t-small">Leyard M135 · all-in-one LED video wall</text>
            <text x={446} y={517.5} className="t-small">135″ · 1920×1080</text>
            <text x={566} y={517.5} className="t-small">Scale NTS</text>
            <text x={624} y={517.5} className="t-small">Sheet 1/1</text>
          </g>
        </>
      )}
    </svg>
  )
}
