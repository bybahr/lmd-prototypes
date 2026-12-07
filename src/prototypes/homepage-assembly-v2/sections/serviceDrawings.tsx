import type { CSSProperties, ReactNode } from 'react'

/*
 * Line drawings for the support and services section, in the hero's pen: 1.15 px ink line, fine dimension lines,
 * one red accent per drawing, white fills so parts hide what is behind them. Oblique (cabinet) projection:
 * the front face is true shape, depth recedes up and to the right at half scale.
 * Each part is wrapped in <Part> with the offset it starts from; when the drawing comes into view the parts
 * slide together (CSS in site.css, .asm .part).
 */

type V3 = [number, number, number]
const KX = 0.41 // cos(35°) * 0.5
const KY = 0.287 // sin(35°) * 0.5
const P = ([x, y, z]: V3) => `${(x + y * KX).toFixed(1)},${(-z - y * KY).toFixed(1)}`
const poly = (pts: V3[]) => pts.map(P).join(' ')

function Part({ dx = 0, dy = 0, d = 0, children }: { dx?: number; dy?: number; d?: number; children: ReactNode }) {
  return (
    <g className="part" style={{ ['--dx' as string]: `${dx}px`, ['--dy' as string]: `${dy}px`, ['--d' as string]: `${d}s` } as CSSProperties}>
      {children}
    </g>
  )
}

/** A box: front face, top and right side. `face` fills the front face. */
function Box({ at, w, d, h, face = '#fff', seams }: { at: V3; w: number; d: number; h: number; face?: string; seams?: [number, number] }) {
  const [x, y, z] = at
  const front: V3[] = [
    [x, y, z],
    [x + w, y, z],
    [x + w, y, z + h],
    [x, y, z + h],
  ]
  const top: V3[] = [
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ]
  const right: V3[] = [
    [x + w, y, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x + w, y, z + h],
  ]
  const lines: ReactNode[] = []
  if (seams) {
    const [cx, cz] = seams
    for (let i = 1; i < cx; i++) {
      const xx = x + (w * i) / cx
      lines.push(<polyline key={`c${i}`} points={poly([[xx, y, z], [xx, y, z + h]])} className="ln ln--fine" />)
    }
    for (let i = 1; i < cz; i++) {
      const zz = z + (h * i) / cz
      lines.push(<polyline key={`r${i}`} points={poly([[x, y, zz], [x + w, y, zz]])} className="ln ln--fine" />)
    }
  }
  return (
    <g>
      <polygon points={poly(right)} fill="#fff" className="ln" />
      <polygon points={poly(top)} fill="#fff" className="ln" />
      <polygon points={poly(front)} fill={face} className="ln" />
      {lines}
    </g>
  )
}

const L = (a: V3, b: V3, cls = 'ln') => <polyline points={poly([a, b])} className={cls} />

function Arrowhead({ x, y, rot, red }: { x: number; y: number; rot: number; red?: boolean }) {
  return <path d="M0,0 L-7,-3 L-7,3 Z" transform={`translate(${x} ${y}) rotate(${rot})`} fill={red ? 'var(--red)' : 'var(--ink)'} />
}

/** horizontal dimension in screen space */
function HDim({ x1, x2, y, label, tick = 8 }: { x1: number; x2: number; y: number; label: string; tick?: number }) {
  const mid = (x1 + x2) / 2
  return (
    <g>
      <line x1={x1} y1={y - tick} x2={x1} y2={y + tick} className="ln ln--fine" />
      <line x1={x2} y1={y - tick} x2={x2} y2={y + tick} className="ln ln--fine" />
      <line x1={x1} y1={y} x2={x2} y2={y} className="ln ln--fine" />
      <Arrowhead x={x1} y={y} rot={180} />
      <Arrowhead x={x2} y={y} rot={0} />
      <rect x={mid - label.length * 3.4 - 6} y={y - 8} width={label.length * 6.8 + 12} height={16} fill="#fff" />
      <text x={mid} y={y + 4} textAnchor="middle" className="dtext">
        {label}
      </text>
    </g>
  )
}

function Svg({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 220" className="block h-auto w-full overflow-visible" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

const PERSON =
  'M-6,-149 L-21,-142 L-25,-96 L-20,-95 L-16,-128 L-15,-88 L-12,0 L-3,0 L0,-80 L3,0 L12,0 L15,-88 L16,-128 L20,-95 L25,-96 L21,-142 L6,-149 Z'

/* ---------- after installation ---------- */

// A cabinet with one module drawn out of its face; a case tag hangs from it.
export function SupportCase() {
  return (
    <Svg label="A cabinet with one LED module taken out for service, tagged with a support case">
      <g transform="translate(62 176)">
        <Part dx={-24}>
          <Box at={[0, 0, 0]} w={150} d={22} h={84} seams={[2, 2]} />
          {/* empty slot, dashed */}
          <polygon points={poly([[75, 0, 42], [150, 0, 42], [150, 0, 84], [75, 0, 84]])} fill="#f6f6f4" className="ln ln--hidden" />
        </Part>
        <Part dx={28} dy={-22} d={0.25}>
          <g transform="translate(26 -30)">
            <Box at={[75, -6, 42]} w={75} d={6} h={42} face="var(--red)" />
          </g>
        </Part>
        <Part dx={22} d={0.5}>
          {/* leader from the module to the tag */}
          <polyline points="182,-102 214,-132 222,-132" className="ln ln--fine" />
          <circle cx={182} cy={-102} r={2.4} fill="var(--ink)" />
          <rect x={222} y={-150} width={48} height={34} fill="#fff" className="ln" />
          <circle cx={230} cy={-133} r={2.6} className="ln" />
          <line x1={238} y1={-140} x2={262} y2={-140} className="ln ln--fine" />
          <line x1={238} y1={-132} x2={258} y2={-132} className="ln ln--fine" />
          <line x1={238} y1={-124} x2={254} y2={-124} className="ln ln--fine" />
        </Part>
      </g>
    </Svg>
  )
}

// A cabinet under a dimension line that never closes: cover for the life of the wall.
export function Warranty() {
  return (
    <Svg label="A cabinet with a dimension line labelled lifetime that runs on without an end">
      <g transform="translate(40 180)">
        <Part dy={18}>
          <Box at={[0, 0, 0]} w={128} d={20} h={72} seams={[2, 2]} />
        </Part>
        <Part dx={-30} d={0.3}>
          <line x1={0} y1={-100} x2={0} y2={-132} className="ln ln--fine" />
          <line x1={0} y1={-118} x2={196} y2={-118} className="ln ln--fine" />
          <line x1={204} y1={-118} x2={214} y2={-118} className="ln ln--fine" />
          <line x1={222} y1={-118} x2={228} y2={-118} className="ln ln--fine" />
          <line x1={236} y1={-118} x2={239} y2={-118} className="ln ln--fine" />
          <Arrowhead x={0} y={-118} rot={180} />
          <rect x={64} y={-127} width={64} height={18} fill="#fff" />
          <text x={96} y={-114} textAnchor="middle" className="dtext">
            Lifetime
          </text>
        </Part>
        <Part dy={-16} d={0.55}>
          {/* inspection stamp */}
          <circle cx={198} cy={-46} r={26} fill="#fff" className="ln ln--red" />
          <circle cx={198} cy={-46} r={20} className="ln ln--red ln--fine" />
          <polyline points="188,-46 196,-38 210,-55" className="ln ln--red" style={{ strokeWidth: 1.6 }} />
        </Part>
      </g>
    </Svg>
  )
}

// A five-year line with a visit at each mark; the next one is red.
export function ServicePlan() {
  const ticks = [0, 1, 2, 3, 4]
  return (
    <Svg label="A timeline of planned service visits, one per year">
      <g transform="translate(30 150)">
        <Part dy={14}>
          <Box at={[0, 0, 26]} w={68} d={12} h={38} seams={[2, 2]} />
        </Part>
        <Part dx={-20} d={0.2}>
          <line x1={0} y1={0} x2={262} y2={0} className="ln" />
          <Arrowhead x={262} y={0} rot={0} />
        </Part>
        {ticks.map((i) => {
          const x = 32 + i * 52
          return (
            <Part key={i} dy={-12} d={0.35 + i * 0.1}>
              <line x1={x} y1={-6} x2={x} y2={6} className="ln" />
              <path d={`M${x},-24 l7,7 l-7,7 l-7,-7 Z`} fill={i === 1 ? 'var(--red)' : '#fff'} className={i === 1 ? 'ln ln--red' : 'ln'} />
              <text x={x} y={24} textAnchor="middle" className="dtext">
                Year {i + 1}
              </text>
            </Part>
          )
        })}
      </g>
    </Svg>
  )
}

// One person explaining a wall drawing to two others.
export function Training() {
  return (
    <Svg label="A trainer at a video wall explaining a cabinet drawing to two people">
      <g transform="translate(96 168)">
        <Part dy={16}>
          <Box at={[0, 0, 24]} w={168} d={12} h={96} seams={[3, 3]} />
          {/* the drawing on the wall: an exploded cabinet in miniature */}
          <g transform="translate(46 -92)">
            <rect x={0} y={0} width={44} height={26} className="ln ln--red" fill="#fff" />
            <rect x={14} y={8} width={44} height={26} className="ln" fill="#fff" />
            <rect x={28} y={16} width={44} height={26} className="ln" fill="#fff" />
          </g>
        </Part>
        <Part dx={-18} d={0.3}>
          <g transform="translate(-34 0) scale(0.62)">
            <path d={PERSON} className="ln" fill="#fff" />
            <circle cx={0} cy={-162} r={11} className="ln" fill="#fff" />
          </g>
          <line x1={-22} y1={-82} x2={22} y2={-74} className="ln ln--fine" />
        </Part>
        <Part dy={10} d={0.5}>
          <g transform="translate(-74 30) scale(0.42)">
            <path d={PERSON} className="ln" fill="#fff" />
            <circle cx={0} cy={-162} r={11} className="ln" fill="#fff" />
          </g>
          <g transform="translate(-50 34) scale(0.42)">
            <path d={PERSON} className="ln" fill="#fff" />
            <circle cx={0} cy={-162} r={11} className="ln" fill="#fff" />
          </g>
        </Part>
        <line x1={-110} y1={34} x2={196} y2={34} className="ln ln--fine" opacity={0.5} />
      </g>
    </Svg>
  )
}

/* ---------- for partners ---------- */

function Sheet({ at, children, red }: { at: V3; children?: ReactNode; red?: boolean }) {
  const [x, y, z] = at
  const w = 150
  const d = 100
  const pts: V3[] = [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + d, z],
    [x, y + d, z],
  ]
  return (
    <g>
      <polygon points={poly(pts)} fill="#fff" className={red ? 'ln ln--red' : 'ln'} />
      {children}
    </g>
  )
}

// Datasheets, drawings and price lists in one place: a stack of sheets pulled apart.
export function PartnerPortal() {
  return (
    <Svg label="An exploded stack of three document sheets: price list, drawing and datasheet">
      <g transform="translate(70 196)">
        <Part dy={-30} d={0.4}>
          <Sheet at={[0, 0, 0]} />
          {[0, 1, 2, 3].map((i) => (
            <polyline key={i} points={poly([[16, 18 + i * 18, 0], [110 - i * 12, 18 + i * 18, 0]])} className="ln ln--fine" />
          ))}
        </Part>
        <Part dy={-56} d={0.2}>
          <Sheet at={[0, 0, 42]} />
          {/* a small cabinet drawing on the middle sheet */}
          <polygon points={poly([[24, 30, 42], [84, 30, 42], [84, 64, 42], [24, 64, 42]])} className="ln" fill="#fff" />
          <polyline points={poly([[54, 30, 42], [54, 64, 42]])} className="ln ln--fine" />
          <polyline points={poly([[24, 47, 42], [84, 47, 42]])} className="ln ln--fine" />
        </Part>
        <Part dy={-80}>
          <Sheet at={[0, 0, 84]} red />
          <polygon points={poly([[96, 6, 84], [144, 6, 84], [144, 28, 84], [96, 28, 84]])} className="ln" fill="#fff" />
          <polyline points={poly([[96, 17, 84], [144, 17, 84]])} className="ln ln--fine" />
          {[0, 1, 2].map((i) => (
            <polyline key={i} points={poly([[14, 60 + i * 12, 84], [80, 60 + i * 12, 84]])} className="ln ln--fine" />
          ))}
        </Part>
        {/* the stack's vertical guides */}
        <g opacity={0.5}>
          {L([0, 0, 0], [0, 0, 84], 'ln ln--hidden')}
          {L([150, 0, 0], [150, 0, 84], 'ln ln--hidden')}
          {L([150, 100, 0], [150, 100, 84], 'ln ln--hidden')}
        </g>
      </g>
    </Svg>
  )
}

// A registration sheet with its title block, stamped.
export function DealRegistration() {
  return (
    <Svg label="A deal registration form with a red registered stamp">
      <g transform="translate(64 22)">
        <Part dy={16}>
          <rect x={0} y={0} width={172} height={178} fill="#fff" className="ln" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <line x1={14} y1={24 + i * 26} x2={56} y2={24 + i * 26} className="ln ln--fine" />
              <line x1={66} y1={30 + i * 26} x2={158} y2={30 + i * 26} className="ln ln--fine" />
            </g>
          ))}
          {/* title block */}
          <rect x={86} y={132} width={86} height={46} className="ln" />
          <line x1={86} y1={147} x2={172} y2={147} className="ln ln--fine" />
          <line x1={86} y1={162} x2={172} y2={162} className="ln ln--fine" />
          <path d="M14,160 c10,-14 18,8 28,-4 s14,-10 22,2" className="ln" />
        </Part>
        <Part dx={40} dy={-30} d={0.4}>
          <g transform="translate(120 72) rotate(-12)">
            <rect x={-46} y={-17} width={92} height={34} fill="#fff" className="ln ln--red" style={{ strokeWidth: 1.6 }} />
            <text x={0} y={5} textAnchor="middle" className="dtext" style={{ fill: 'var(--red)', fontWeight: 700, letterSpacing: '0.08em' }}>
              REGISTERED
            </text>
          </g>
        </Part>
      </g>
    </Svg>
  )
}

// The configurator: a grid of cabinets, a chosen area and its dimensions.
export function Configurator() {
  const cw = 40
  const ch = 22.5
  return (
    <Svg label="A grid of cabinets with a selected area and its width and height dimensions">
      <g transform="translate(46 30)">
        <Part dy={12}>
          {Array.from({ length: 6 }, (_, c) =>
            Array.from({ length: 5 }, (_, r) => <rect key={`${c}-${r}`} x={c * cw} y={r * ch} width={cw} height={ch} fill="#fff" className="ln ln--fine" />),
          )}
        </Part>
        <Part d={0.3}>
          <rect x={0} y={ch} width={cw * 4} height={ch * 4} fill="#f0dcdd" className="ln ln--red" style={{ strokeWidth: 1.6 }} />
        </Part>
        <Part dy={10} d={0.5}>
          <HDim x1={0} x2={cw * 4} y={ch * 5 + 26} label="2.40 m" />
          <line x1={cw * 6 + 10} y1={ch} x2={cw * 6 + 26} y2={ch} className="ln ln--fine" />
          <line x1={cw * 6 + 10} y1={ch * 5} x2={cw * 6 + 26} y2={ch * 5} className="ln ln--fine" />
          <line x1={cw * 6 + 18} y1={ch} x2={cw * 6 + 18} y2={ch * 5} className="ln ln--fine" />
          <Arrowhead x={cw * 6 + 18} y={ch} rot={-90} />
          <Arrowhead x={cw * 6 + 18} y={ch * 5} rot={90} />
        </Part>
        <Part dx={24} dy={24} d={0.65}>
          {/* pointer */}
          <path d={`M${cw * 4 - 4},${ch * 1 + 6} l0,22 l6,-6 l5,10 l4,-2 l-5,-10 l8,0 Z`} fill="#fff" className="ln" />
        </Part>
      </g>
    </Svg>
  )
}

// Two cabinets locking together on their alignment pins.
export function BecomePartner() {
  return (
    <Svg label="Two LED cabinets sliding together on their alignment pins">
      <g transform="translate(34 168)">
        <Part>
          <Box at={[0, 0, 0]} w={110} d={22} h={62} seams={[2, 2]} />
        </Part>
        <Part dx={60} d={0.15}>
          <Box at={[118, 0, 0]} w={110} d={22} h={62} seams={[2, 2]} />
        </Part>
        <Part dx={30} d={0.15}>
          {/* pins on the joint */}
          {[14, 48].map((z) => (
            <g key={z}>
              <polyline points={poly([[110, 11, z], [118, 11, z]])} className="ln ln--red" style={{ strokeWidth: 2.4 }} />
            </g>
          ))}
        </Part>
        <g opacity={0.9}>
          <HDim x1={0} x2={228} y={28} label="Together" tick={6} />
        </g>
      </g>
    </Svg>
  )
}
