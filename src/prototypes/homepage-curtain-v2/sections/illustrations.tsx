/*
 * One line drawing per service, in the hero's drawing style: thin ink lines,
 * hollow LED modules, a single red accent. Strokes draw in when the drawing
 * scrolls into view (pathLength + .hv-ill in styles.css).
 */
import type { ReactNode } from 'react'

const INK = 'var(--hv-navy)'
const RED = 'var(--hv-red)'

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 240 180" className="hv-ill block h-auto w-full" role="img" aria-label={label} fill="none" stroke={INK} strokeWidth={1.25} strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  )
}

/** A hollow module square that draws itself. */
const M = ({ x, y, s, d = 0, stroke, dash }: { x: number; y: number; s: number; d?: number; stroke?: string; dash?: boolean }) => (
  <rect x={x} y={y} width={s} height={s} pathLength={dash ? undefined : 1} stroke={stroke} strokeDasharray={dash ? '3 3' : undefined} style={{ ['--d' as string]: `${d}s` }} />
)

const P = ({ d, delay = 0, stroke, w }: { d: string; delay?: number; stroke?: string; w?: number }) => (
  <path d={d} pathLength={1} stroke={stroke} strokeWidth={w} style={{ ['--d' as string]: `${delay}s` }} />
)

/** Open a support case: one module lifted out of the wall, a case card beside it. */
export function SupportCase() {
  const s = 30
  const g = 4
  const mods = []
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 4; c++) {
      if (r === 1 && c === 2) continue
      mods.push(<M key={`${r}${c}`} x={20 + c * (s + g)} y={36 + r * (s + g)} s={s} d={(r + c) * 0.06} />)
    }
  return (
    <Frame label="A module lifted out of an LED wall for service, with a support case card">
      {mods}
      <M x={20 + 2 * (s + g)} y={36 + (s + g)} s={s} dash />
      {/* the lifted module, in front and lower right */}
      <g>
        <rect x={110} y={102} width={s} height={s} pathLength={1} stroke={RED} strokeWidth={1.6} style={{ ['--d' as string]: '0.6s' }} />
        <P d="M93 87 L110 102 M123 87 L140 102 M93 117 L110 132" delay={0.8} stroke={RED} w={1} />
      </g>
      {/* case card */}
      <P d="M170 30 h50 v68 h-50 z" delay={0.3} />
      <P d="M178 44 h26 M178 56 h34 M178 66 h30 M178 76 h20" delay={0.7} />
      <rect className="hv-fill-in" x={178} y={86} width={10} height={4} fill={RED} stroke="none" style={{ ['--d' as string]: '1.4s' }} />
      <P d="M14 156 h212" delay={0.2} />
    </Frame>
  )
}

/** EverCare lifetime warranty: one cabinet, and a timeline that runs on to infinity. */
export function Warranty() {
  const ticks = []
  let x = 40
  let step = 26
  for (let i = 0; i < 9; i++) {
    ticks.push(`M${x.toFixed(1)} 140 v${i === 0 ? 10 : 6}`)
    x += step
    step *= 0.8
  }
  return (
    <Frame label="An LED cabinet with a warranty timeline that runs on without end">
      <M x={40} y={30} s={70} />
      <P d="M75 30 v70 M40 65 h70" delay={0.4} />
      <P d="M110 30 l14 -10 v70 l-14 10 M40 30 l14 -10 h70" delay={0.5} />
      <P d="M40 140 H170" delay={0.6} />
      <P d={ticks.join(' ')} delay={0.9} />
      {/* infinity, in red */}
      <P d="M186 140 c0 -10 16 -10 20 0 s20 10 20 0 s-16 -10 -20 0 s-20 10 -20 0 z" delay={1.1} stroke={RED} w={1.6} />
      <P d="M14 166 h212" delay={0.2} />
    </Frame>
  )
}

/** Service plans: a calendar of modules, with planned visits marked. */
export function ServicePlans() {
  const s = 18
  const g = 5
  const cells = []
  const marked = new Set(['0-3', '1-6', '2-2', '3-5'])
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 7; c++) {
      const k = `${r}-${c}`
      cells.push(<M key={k} x={44 + c * (s + g)} y={62 + r * (s + g)} s={s} d={(r * 7 + c) * 0.02} />)
      if (marked.has(k))
        cells.push(<rect key={`f${k}`} className="hv-fill-in" x={44 + c * (s + g) + 4} y={62 + r * (s + g) + 4} width={s - 8} height={s - 8} fill={RED} stroke="none" style={{ ['--d' as string]: `${1 + r * 0.15}s` }} />)
    }
  return (
    <Frame label="A calendar with planned service visits marked">
      <P d="M36 32 h168 v130 h-168 z" />
      <P d="M36 52 h168" delay={0.3} />
      <P d="M70 24 v16 M170 24 v16" delay={0.4} />
      {cells}
    </Frame>
  )
}

/** Training: a trainer at a wall showing a cabinet drawing, people watching. */
export function Training() {
  return (
    <Frame label="A trainer pointing at a cabinet drawing on a screen, with people watching">
      <P d="M70 22 h150 v92 h-150 z" />
      {/* exploded cabinet on the screen */}
      <M x={104} y={44} s={40} d={0.4} />
      <P d="M152 50 h40 M152 62 h30 M152 74 h36" delay={0.6} />
      <P d="M104 96 h40" delay={0.7} />
      {/* trainer */}
      <circle cx={42} cy={58} r={9} pathLength={1} style={{ ['--d' as string]: '0.3s' }} />
      <P d="M30 112 v-30 q0 -12 12 -12 q12 0 12 12 v30 M36 112 v32 M48 112 v32" delay={0.4} />
      {/* pointer, in red */}
      <P d="M54 86 L102 62" delay={1} stroke={RED} w={1.6} />
      {/* audience */}
      <P d="M92 166 a14 14 0 0 1 28 0 M130 166 a14 14 0 0 1 28 0 M168 166 a14 14 0 0 1 28 0" delay={0.8} />
      <circle cx={106} cy={140} r={7} pathLength={1} style={{ ['--d' as string]: '0.9s' }} />
      <circle cx={144} cy={140} r={7} pathLength={1} style={{ ['--d' as string]: '1s' }} />
      <circle cx={182} cy={140} r={7} pathLength={1} style={{ ['--d' as string]: '1.1s' }} />
    </Frame>
  )
}

/** Partner portal: a signed-in window with your projects as tiles. */
export function PartnerPortal() {
  const tiles = []
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 3; c++) tiles.push(<M key={`${r}${c}`} x={98 + c * 40} y={62 + r * 40} s={32} d={0.5 + (r + c) * 0.08} />)
  return (
    <Frame label="A partner portal window with project tiles">
      <P d="M24 26 h192 v128 h-192 z" />
      <P d="M24 44 h192" delay={0.3} />
      <P d="M84 44 v110" delay={0.35} />
      <P d="M36 62 h36 M36 74 h28 M36 86 h32 M36 98 h24" delay={0.5} />
      {tiles}
      <rect className="hv-fill-in" x={98} y={62} width={32} height={32} fill={RED} stroke="none" style={{ ['--d' as string]: '1.3s' }} />
      <P d="M32 35 h20" delay={0.4} />
    </Frame>
  )
}

/** Deal registration: a project sheet, stamped as registered. */
export function DealRegistration() {
  return (
    <Frame label="A project sheet with a registration stamp">
      <P d="M50 18 h108 l22 22 v126 h-130 z" />
      <P d="M158 18 v22 h22" delay={0.3} />
      <P d="M64 40 h60 M64 52 h80" delay={0.5} />
      {/* the wall being registered */}
      {[0, 1, 2, 3].map((c) => [0, 1].map((r) => <M key={`${c}${r}`} x={66 + c * 24} y={70 + r * 24} s={20} d={0.6 + (c + r) * 0.06} />))}
      <P d="M64 134 h56 M64 146 h40" delay={0.8} />
      {/* stamp */}
      <g transform="rotate(-10 168 132)">
        <P d="M134 114 h66 v36 h-66 z" stroke={RED} w={1.6} delay={1.1} />
        <P d="M146 132 l8 8 l16 -16" stroke={RED} w={1.6} delay={1.4} />
        <P d="M178 128 h14 M178 138 h10" stroke={RED} w={1.2} delay={1.5} />
      </g>
    </Frame>
  )
}

/** Configurator: a cabinet grid with a wall picked out and dimensioned. */
export function Configurator() {
  const s = 20
  const g = 3
  const cells = []
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) cells.push(<M key={`${r}${c}`} x={44 + c * (s + g)} y={36 + r * (s + g)} s={s} d={(r + c) * 0.04} />)
  return (
    <Frame label="A grid of cabinets with a wall size selected and dimensioned">
      {cells}
      <rect className="hv-fill-in" x={44} y={36 + 2 * (s + g)} width={4 * (s + g) - g} height={3 * (s + g) - g} fill={INK} fillOpacity={0.12} stroke="none" style={{ ['--d' as string]: '0.9s' }} />
      <P d={`M44 ${36 + 2 * (s + g)} h${4 * (s + g) - g} v${3 * (s + g) - g} h-${4 * (s + g) - g} z`} stroke={RED} w={1.6} delay={0.9} />
      {/* dimension lines */}
      <P d={`M44 160 h${4 * (s + g) - g} M44 154 v12 M${44 + 4 * (s + g) - g} 154 v12`} stroke={RED} w={1} delay={1.2} />
      <P d={`M30 ${36 + 2 * (s + g)} v${3 * (s + g) - g} M24 ${36 + 2 * (s + g)} h12 M24 ${36 + 5 * (s + g) - g} h12`} stroke={RED} w={1} delay={1.3} />
    </Frame>
  )
}

/** Become a partner: two pieces of a wall that fit together. */
export function BecomePartner() {
  const s = 22
  const g = 3
  const at = (c: number, r: number) => ({ x: 52 + c * (s + g), y: 40 + r * (s + g) })
  const ours = [
    [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 3],
  ]
  const yours = [
    [5, 0], [2, 1], [3, 1], [4, 1], [5, 1], [2, 2], [3, 2], [4, 2], [5, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3],
  ]
  return (
    <Frame label="Two parts of an LED wall that fit together">
      {ours.map(([c, r], i) => (
        <M key={`o${i}`} {...at(c, r)} s={s} d={i * 0.05} />
      ))}
      <g className="hv-slot">
        {yours.map(([c, r], i) => (
          <M key={`y${i}`} {...at(c, r)} s={s} d={0.4 + i * 0.04} stroke={RED} />
        ))}
      </g>
      <P d="M14 166 h212" delay={0.2} />
    </Frame>
  )
}
