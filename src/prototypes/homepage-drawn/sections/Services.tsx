import type { CSSProperties, ReactNode } from 'react'
import { Arrow, InView } from '../ui'

/* Line illustrations in the hero's drawing style: navy hairlines, one red element, drawn on scroll. */

const NAVY = 'var(--hd-navy)'
const RED = 'var(--hd-red)'

function P({ d, red, thin, delay = 0 }: { d: string; red?: boolean; thin?: boolean; delay?: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={red ? RED : NAVY}
      strokeWidth={red ? 1.8 : thin ? 0.9 : 1.4}
      strokeOpacity={thin ? 0.55 : 1}
      strokeLinecap="square"
      style={{ '--d': `${delay}s` } as CSSProperties}
    />
  )
}

function T({ x, y, children, red, anchor = 'start' }: { x: number; y: number; children: ReactNode; red?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="fill-in" fontSize="8.5" fontWeight="600" fill={red ? RED : NAVY} stroke="var(--hd-halo, #fff)" strokeWidth="4" strokeLinejoin="round" style={{ fontFamily: 'Mona Sans, sans-serif', paintOrder: 'stroke' }}>
      {children}
    </text>
  )
}

const rect = (x: number, y: number, w: number, h: number) => `M${x},${y} h${w} v${h} h${-w} Z`
const arrow = (x: number, y: number, dx: number, dy: number, s = 5) => {
  const k = s * 0.45
  const bx = x - dx * s
  const by = y - dy * s
  return `M${bx - dy * k},${by + dx * k} L${x},${y} L${bx + dy * k},${by - dx * k}`
}
function grid(x: number, y: number, cols: number, rows: number, cw: number, ch: number) {
  let d = ''
  for (let c = 1; c < cols; c++) d += `M${x + c * cw},${y} v${rows * ch} `
  for (let r = 1; r < rows; r++) d += `M${x},${y + r * ch} h${cols * cw} `
  return d
}
// Hero figure, scaled: k px per mm, feet at (px, fy)
function person(px: number, fy: number, k: number) {
  const m = (v: number) => (v * k).toFixed(2)
  const pts = [
    [-45, -1520], [-205, -1465], [-240, -1100], [-220, -840], [-185, -840], [-175, -1080], [-160, -950], [-150, -500],
    [-125, -40], [-160, 0], [-30, 0], [-35, -500], [0, -860], [35, -500], [30, 0], [160, 0], [125, -40], [150, -500],
    [160, -950], [175, -1080], [185, -840], [220, -840], [240, -1100], [205, -1465], [45, -1520],
  ]
  const body = 'M' + pts.map(([x, y]) => `${(px + x * k).toFixed(2)},${(fy + y * k).toFixed(2)}`).join(' L') + ' Z'
  const r = m(105)
  const hy = (fy - 1640 * k).toFixed(2)
  return `${body} M${(px + 105 * k).toFixed(2)},${hy} A${r},${r} 0 1 1 ${(px - 105 * k).toFixed(2)},${hy} A${r},${r} 0 1 1 ${(px + 105 * k).toFixed(2)},${hy}`
}

function Svg({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 240 160" className="draw h-auto w-full" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

// 1. Support case: one front-service cabinet pulled out of the wall
const IllSupport = () => (
  <Svg label="A cabinet pulled out of the wall for service">
    <P d="M10,132 H230" />
    <P d={rect(40, 30, 160, 70)} delay={0.05} />
    <P d={grid(40, 30, 4, 2, 40, 35)} thin delay={0.25} />
    <P d={rect(120, 30, 40, 35)} thin delay={0.5} />
    <P d={`${rect(132, 18, 40, 35)} M120,30 L132,18 M160,30 L172,18 M160,65 L172,53`} red delay={0.6} />
    <P d="M172,40 L214,40" thin delay={0.9} />
    <T x={176} y={35}>Case 0142</T>
    <P d={`M100,112 V100 M100,112 H58 ${arrow(100, 100, 0, -1)}`} thin delay={1} />
    <T x={58} y={124}>Front access, swap on site</T>
  </Svg>
)

// 2. EverCare: a cabinet and a time line that keeps going
const IllWarranty = () => (
  <Svg label="A cabinet with a warranty timeline that runs on">
    <P d="M10,132 H230" />
    <P d={rect(22, 52, 58, 33)} delay={0.05} />
    <P d="M22,96 V104 M80,96 V104" thin delay={0.3} />
    <P d={`M22,100 H80`} thin delay={0.35} />
    <P d="M92,68 H140" delay={0.45} />
    <P d={`M140,68 H226 ${arrow(226, 68, 1, 0)}`} red delay={0.7} />
    <P d="M100,63 V73 M120,63 V73 M140,63 V73 M160,63 V73 M180,63 V73 M200,63 V73" thin delay={0.6} />
    <T x={98} y={88}>Year 1</T>
    <T x={226} y={56} red anchor="end">
      Lifetime
    </T>
    <T x={22} y={46}>EverCare™</T>
  </Svg>
)

// 3. Service plans: a calendar with planned visits
const IllPlans = () => {
  const marks = [
    [1, 0],
    [4, 1],
    [2, 3],
  ]
  return (
    <Svg label="A calendar with planned service visits">
      <P d={rect(48, 28, 144, 104)} delay={0.05} />
      <P d="M48,50 H192 M72,22 V38 M168,22 V38" delay={0.25} />
      <P d={grid(48, 50, 7, 4, 144 / 7, 21)} thin delay={0.4} />
      {marks.map(([c, r], i) => {
        const x = 48 + c * (144 / 7)
        const y = 50 + r * 21
        return <rect key={i} x={x + 3} y={y + 3} width={144 / 7 - 6} height={15} fill={RED} className="fill-in" style={{ '--d': `${1 + i * 0.15}s` } as CSSProperties} />
      })}
      <T x={48} y={148}>Visits planned</T>
    </Svg>
  )
}

// 4. Training: a person at a wall, pointing
const IllTraining = () => (
  <Svg label="A trainer pointing at a video wall">
    <P d="M10,134 H230" />
    <P d={rect(104, 26, 112, 63)} delay={0.05} />
    <P d={grid(104, 26, 4, 3, 28, 21)} thin delay={0.25} />
    <P d={person(70, 134, 0.05)} delay={0.4} />
    <P d={`M81,85 L128,58 ${arrow(128, 58, 0.87, -0.5)}`} red delay={0.9} />
    <P d={rect(128, 47, 28, 21)} red delay={1.05} />
    <T x={104} y={104}>Operator training</T>
  </Svg>
)

// 5. Partner portal: a browser window with tiles
const IllPortal = () => (
  <Svg label="A partner portal in a browser window">
    <P d={rect(22, 20, 196, 120)} delay={0.05} />
    <P d="M22,36 H218 M68,36 V140" delay={0.25} />
    <P d="M30,28 h4 M38,28 h4 M46,28 h4" thin delay={0.3} />
    <P d="M30,50 h28 M30,62 h22 M30,74 h26 M30,86 h18" thin delay={0.45} />
    <P d={`${rect(80, 48, 40, 34)} ${rect(128, 48, 40, 34)} ${rect(176, 48, 32, 34)} ${rect(80, 92, 40, 36)} ${rect(176, 92, 32, 36)}`} thin delay={0.55} />
    <P d={rect(128, 92, 40, 36)} red delay={0.9} />
    <T x={148} y={114} red anchor="middle">
      Specs
    </T>
  </Svg>
)

// 6. Deal registration: a sheet with a scooped corner and a red tick
const IllDeal = () => (
  <Svg label="A deal registration form with a tick">
    <P d="M66,18 H148 A22,22 0 0 0 170,40 V142 H66 Z" delay={0.05} />
    <P d="M80,40 h52 M80,54 h72 M80,66 h64 M80,78 h70 M80,90 h44" thin delay={0.35} />
    <P d={rect(80, 108, 18, 18)} delay={0.6} />
    <P d="M84,117 L88,122 L96,111" red delay={0.9} />
    <P d="M106,118 h40" thin delay={0.7} />
    <T x={106} y={113}>Registered</T>
  </Svg>
)

// 7. Configurator: the cabinet grid with a selection and dimension lines
const IllConfig = () => (
  <Svg label="The wall configurator: a cabinet grid with dimensions">
    <P d={rect(44, 38, 150, 90)} thin delay={0.05} />
    <P d={grid(44, 38, 6, 4, 25, 22.5)} thin delay={0.2} />
    <P d={rect(44, 60.5, 100, 67.5)} red delay={0.6} />
    <P d={`M44,26 H144 ${arrow(44, 26, -1, 0)} ${arrow(144, 26, 1, 0)} M44,22 V32 M144,22 V32`} delay={0.8} />
    <P d={`M206,60.5 V128 ${arrow(206, 60.5, 0, -1)} ${arrow(206, 128, 0, 1)} M200,60.5 H212 M200,128 H212`} delay={0.9} />
    <T x={94} y={20} anchor="middle">
      2.4 m
    </T>
    <T x={214} y={98}>1.35</T>
  </Svg>
)

// 8. Become a partner: two cabinets locked together
const IllJoin = () => (
  <Svg label="Two cabinets joined with a bracket">
    <P d="M10,132 H230" />
    <P d={rect(46, 46, 74, 50)} delay={0.05} />
    <P d={rect(120, 46, 74, 50)} delay={0.2} />
    <P d="M120,46 V96" red delay={0.6} />
    <P d={`${rect(110, 54, 20, 8)} ${rect(110, 80, 20, 8)}`} red delay={0.75} />
    <P d={`M20,71 H38 ${arrow(38, 71, 1, 0)} M220,71 H202 ${arrow(202, 71, -1, 0)}`} thin delay={0.9} />
    <T x={120} y={114} anchor="middle">
      Leyard + you
    </T>
  </Svg>
)

const after = [
  { t: 'Open a support case', d: 'Log a fault and track it with our service team in Riyadh.', cta: 'Open a case', ill: <IllSupport /> },
  { t: 'Warranty and EverCare™', d: 'Check your cover, including lifetime warranty on select series.', cta: 'Check warranty', ill: <IllWarranty /> },
  { t: 'Service plans', d: 'Planned visits, calibration and spare cabinets on site.', cta: 'Compare plans', ill: <IllPlans /> },
  { t: 'Training', d: 'Hands-on sessions for operators and in-house AV teams.', cta: 'Book training', ill: <IllTraining /> },
]

const partners = [
  { t: 'Partner portal', d: 'Datasheets, drawings, price lists and marketing files.', cta: 'Sign in', ill: <IllPortal /> },
  { t: 'Deal registration', d: 'Register a project and protect your opportunity.', cta: 'Register a deal', ill: <IllDeal /> },
  { t: 'Configurator', d: 'Build a wall, export the drawing and the bill of materials.', cta: 'Open configurator', ill: <IllConfig /> },
  { t: 'Become a partner', d: 'Integrators and resellers across the Kingdom and the Gulf.', cta: 'Apply', ill: <IllJoin /> },
]

function Service({ s, i }: { s: (typeof after)[number]; i: number }) {
  return (
    <InView className="group flex flex-col" threshold={0.35}>
      <div className="aspect-[3/2] w-full" style={{ transitionDelay: `${i * 0.1}s` }}>
        {s.ill}
      </div>
      <h3 className="t-s mt-5 font-semibold">{s.t}</h3>
      <p className="t-small mute mt-2 max-w-[30ch] flex-1">{s.d}</p>
      <a href="#support" className="lnk t-small mt-5 self-start">
        {s.cta} <Arrow size={12} />
      </a>
    </InView>
  )
}

export default function Services() {
  return (
    <section id="support" className="bg-white pb-24 lg:pb-36">
      <div className="wrap">
        <InView className="max-w-[60rem]">
          <h2 className="hd-display t-l rise">After the wall goes up</h2>
          <p className="t-lead mute rise mt-5 max-w-[48ch]" style={{ '--d': '0.08s' } as CSSProperties}>
            Support, warranty, service plans and training from our team in Saudi Arabia, not a ticket desk abroad.
          </p>
        </InView>
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-8 sm:gap-y-14 lg:mt-16 lg:grid-cols-4">
          {after.map((s, i) => (
            <Service key={s.t} s={s} i={i} />
          ))}
        </div>
      </div>

      {/* Partners on a grey plate with a scooped corner */}
      <div className="wrap mt-20 lg:mt-28">
        <InView className="scoop bg-[var(--hd-fog)] px-6 py-12 sm:px-10 lg:px-14 lg:py-16" threshold={0.15} style={{ '--hd-halo': '#f3f4f6' } as CSSProperties}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-baseline lg:justify-between">
            <h2 className="hd-display t-m">For partners</h2>
            <p className="t-small mute max-w-[52ch]">Everything an integrator or reseller needs, on this site instead of a partner site abroad.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4">
            {partners.map((s, i) => (
              <Service key={s.t} s={s} i={i} />
            ))}
          </div>
        </InView>
      </div>
    </section>
  )
}
