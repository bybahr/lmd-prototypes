// Flat drawings of each cabinet face, in millimetres, in the face's own 2D coords.
// Every detail here is traced from public/shared/leyardme/Planar-DirectLight-Pro-Series.webp:
// chamfered die-cast back, corner lock brackets with holes, diamond bosses,
// diagonal rib groups running toward a central recess, the rear hub with its red strip,
// the top carry handle and the alignment pins on the top edge.
// No internal parts are drawn because none are visible in the photo.

import { memo } from 'react'
import { CAB_D, CAB_H, CAB_W, HUB_D } from './geometry'

const W = CAB_W
const H = CAB_H
const CX = W / 2
const CY = H / 2
const NS = { vectorEffect: 'non-scaling-stroke' as const }

const CH = 18 // corner chamfer
const outline = `M${CH},0 L${W - CH},0 L${W},${CH} L${W},${H - CH} L${W - CH},${H} L${CH},${H} L0,${H - CH} L0,${CH} Z`

// Central recess around the hub: a stretched hexagon, as in the photo.
const recess = `M205,112 L395,112 L424,${CY} L395,${H - 112} L205,${H - 112} L176,${CY} Z`
const recessInner = `M214,121 L386,121 L410,${CY} L386,${H - 121} L214,${H - 121} L190,${CY} Z`

const corners: [number, number][] = [
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
]

function cornerPt(sx: number, sy: number, x: number, y: number): [number, number] {
  return [sx > 0 ? x : W - x, sy > 0 ? y : H - y]
}

function bracketPath(sx: number, sy: number) {
  const pts: [number, number][] = [
    [5, 5],
    [50, 5],
    [50, 13],
    [13, 50],
    [5, 50],
  ]
  return 'M' + pts.map(([x, y]) => cornerPt(sx, sy, x, y).join(',')).join(' L') + ' Z'
}

function diamond(cx: number, cy: number, r: number) {
  return `M${cx},${cy - r} L${cx + r},${cy} L${cx},${cy + r} L${cx - r},${cy} Z`
}

// Rib groups: five parallel grooves in each quadrant, running from the corner toward the hub.
const ribs: [number, number, number, number][] = (() => {
  const out: [number, number, number, number][] = []
  for (const [sx, sy] of corners) {
    const [x0, y0] = cornerPt(sx, sy, 0, 0)
    const dx = CX - x0
    const dy = CY - y0
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const nx = -uy
    const ny = ux
    for (let i = -2; i <= 2; i++) {
      const off = i * 7
      const t0 = 0.24 + Math.abs(i) * 0.02
      const t1 = 0.6 - Math.abs(i) * 0.03
      out.push([
        x0 + dx * t0 + nx * off,
        y0 + dy * t0 + ny * off,
        x0 + dx * t1 + nx * off,
        y0 + dy * t1 + ny * off,
      ])
    }
  }
  return out
})()

const holes = (sx: number, sy: number) =>
  [
    [17, 17],
    [29, 17],
    [17, 29],
  ].map(([x, y]) => cornerPt(sx, sy, x, y))

const diamonds = corners.map(([sx, sy]) => cornerPt(sx, sy, 80, 42))

// ---------- Back plate ----------

export const BackPlateLine = memo(function BackPlateLine({ hidden }: { hidden?: boolean }) {
  return (
    <g className={hidden ? 'ha-ln ha-ln--hidden' : 'ha-ln'}>
      <path d={outline} {...NS} />
      {!hidden && (
        <>
          {corners.map(([sx, sy], i) => (
            <g key={i}>
              <path d={bracketPath(sx, sy)} {...NS} />
              {holes(sx, sy).map(([x, y], j) => (
                <circle key={j} cx={x} cy={y} r={3} {...NS} />
              ))}
            </g>
          ))}
          {diamonds.map(([x, y], i) => (
            <path key={i} d={diamond(x, y, 9)} {...NS} />
          ))}
          {ribs.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} {...NS} />
          ))}
          <path d={recess} {...NS} />
          <path d={recessInner} className="ha-ln--fine" {...NS} />
          <line x1={286} y1={0} x2={286} y2={112} className="ha-ln--fine" {...NS} />
          <line x1={314} y1={0} x2={314} y2={112} className="ha-ln--fine" {...NS} />
          <line x1={286} y1={H} x2={286} y2={H - 112} className="ha-ln--fine" {...NS} />
          <line x1={314} y1={H} x2={314} y2={H - 112} className="ha-ln--fine" {...NS} />
          {/* centre marks */}
          <line x1={CX - 12} y1={CY} x2={CX + 12} y2={CY} className="ha-ln--center" {...NS} />
          <line x1={CX} y1={CY - 12} x2={CX} y2={CY + 12} className="ha-ln--center" {...NS} />
        </>
      )}
    </g>
  )
})

export const BackPlateFill = memo(function BackPlateFill() {
  return (
    <g>
      <path d={outline} fill="url(#ha-metal)" />
      <path d={outline} fill="url(#ha-sheen)" />
      {ribs.map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#15191b" strokeWidth={3.2} strokeLinecap="round" />
          <line x1={x1 + 1.4} y1={y1 + 1.4} x2={x2 + 1.4} y2={y2 + 1.4} stroke="#9aa5ab" strokeOpacity={0.55} strokeWidth={1.2} strokeLinecap="round" />
        </g>
      ))}
      <rect x={286} y={0} width={28} height={112} fill="#000" opacity={0.18} />
      <rect x={286} y={H - 112} width={28} height={112} fill="#000" opacity={0.18} />
      <path d={recess} fill="#14181a" />
      <path d={recessInner} fill="url(#ha-recess)" />
      {corners.map(([sx, sy], i) => (
        <g key={i}>
          <path d={bracketPath(sx, sy)} fill="#d5dadc" />
          {holes(sx, sy).map(([x, y], j) => (
            <circle key={j} cx={x} cy={y} r={3} fill="#22282b" />
          ))}
        </g>
      ))}
      {diamonds.map(([x, y], i) => (
        <g key={i}>
          <path d={diamond(x, y, 9)} fill="#6f7a80" />
          <path d={diamond(x, y, 5)} fill="#2a3033" />
        </g>
      ))}
      <path d={outline} fill="none" stroke="#a3adb2" strokeOpacity={0.5} strokeWidth={1} {...NS} />
    </g>
  )
})

// ---------- Rear hub (back face, rounded) ----------

const HUB_W = 150
const HUB_H = 96
export const HUB_RECT = { x: CX - HUB_W / 2, y: CY - HUB_H / 2, w: HUB_W, h: HUB_H }

export const HubBackLine = memo(function HubBackLine({ hidden }: { hidden?: boolean }) {
  const { x, y, w, h } = HUB_RECT
  return (
    <g className={hidden ? 'ha-ln ha-ln--hidden' : 'ha-ln'}>
      <rect x={x} y={y} width={w} height={h} rx={16} {...NS} />
      {!hidden && (
        <>
          <rect x={x + 12} y={y + 10} width={w - 24} height={h - 20} rx={10} className="ha-ln--fine" {...NS} />
          <rect x={x + 18} y={y + 16} width={9} height={h - 32} rx={3} className="ha-ln--red" {...NS} />
          <ellipse cx={x + w - 32} cy={CY} rx={8} ry={5} {...NS} />
        </>
      )}
    </g>
  )
})

export const HubBackFill = memo(function HubBackFill() {
  const { x, y, w, h } = HUB_RECT
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} fill="url(#ha-hub)" />
      <rect x={x + 12} y={y + 10} width={w - 24} height={h - 20} rx={10} fill="#0f1214" opacity={0.55} />
      <rect x={x + 18} y={y + 16} width={9} height={h - 32} rx={3} fill="#AF272F" />
      <rect x={x + 19.5} y={y + 18} width={3} height={h - 36} rx={1.5} fill="#ff6d73" opacity={0.7} />
      <ellipse cx={x + w - 32} cy={CY} rx={8} ry={5} fill="#cfd5d8" />
      <ellipse cx={x + w - 32} cy={CY} rx={3.5} ry={2} fill="#22282b" />
    </g>
  )
})

// Hub side walls (simple boxes, drawn as rects in (w, len) coords)
export function HubSideLine({ len, hidden }: { len: number; hidden?: boolean }) {
  return (
    <g className={hidden ? 'ha-ln ha-ln--hidden' : 'ha-ln'}>
      <rect x={0} y={0} width={HUB_D} height={len} {...NS} />
    </g>
  )
}
export function HubSideFill({ len, shade }: { len: number; shade: number }) {
  return <rect x={0} y={0} width={HUB_D} height={len} fill={`rgb(${28 + shade},${33 + shade},${36 + shade})`} />
}

// ---------- Housing sides ----------
// Top/bottom faces are drawn in (u, w) coords; left/right in (w, v) coords.

export const TopLine = memo(function TopLine({ hidden }: { hidden?: boolean }) {
  return (
    <g className={hidden ? 'ha-ln ha-ln--hidden' : 'ha-ln'}>
      <rect x={0} y={0} width={W} height={CAB_D} {...NS} />
      {!hidden && (
        <>
          <rect x={386} y={10} width={44} height={22} className="ha-ln--fine" {...NS} />
          <line x1={CH} y1={0} x2={CH} y2={CAB_D} className="ha-ln--fine" {...NS} />
          <line x1={W - CH} y1={0} x2={W - CH} y2={CAB_D} className="ha-ln--fine" {...NS} />
        </>
      )}
    </g>
  )
})

export const TopFill = memo(function TopFill({ dark }: { dark?: boolean }) {
  return (
    <g>
      <rect x={0} y={0} width={W} height={CAB_D} fill={dark ? '#262c2f' : 'url(#ha-top)'} />
      {!dark && <rect x={386} y={10} width={44} height={22} fill="#1b2023" />}
      <rect x={0} y={CAB_D - 3} width={W} height={3} fill="#0b0d0e" />
    </g>
  )
})

export const SideLine = memo(function SideLine({ hidden }: { hidden?: boolean }) {
  return (
    <g className={hidden ? 'ha-ln ha-ln--hidden' : 'ha-ln'}>
      <rect x={0} y={0} width={CAB_D} height={H} {...NS} />
      {!hidden && (
        <>
          <rect x={16} y={52} width={10} height={26} className="ha-ln--fine" {...NS} />
          <rect x={16} y={H - 78} width={10} height={26} className="ha-ln--fine" {...NS} />
          <rect x={12} y={CY - 34} width={18} height={68} rx={6} className="ha-ln--fine" {...NS} />
        </>
      )}
    </g>
  )
})

export const SideFill = memo(function SideFill() {
  return (
    <g>
      <rect x={0} y={0} width={CAB_D} height={H} fill="url(#ha-side)" />
      <rect x={16} y={52} width={10} height={26} fill="#0d1011" />
      <rect x={16} y={H - 78} width={10} height={26} fill="#0d1011" />
      <rect x={12} y={CY - 34} width={18} height={68} rx={6} fill="#14181a" />
      <rect x={CAB_D - 3} y={0} width={3} height={H} fill="#060708" />
    </g>
  )
})

// ---------- Handle and pins (vertical plane, (u, v) coords, v negative = above the top) ----------

export const HANDLE_W = 16 // depth position of the handle plane
const handlePath = 'M232,0 L232,-26 L368,-26 L368,0 L357,0 L357,-16 L243,-16 L243,0 Z'
const pinPaths = ['M56,0 L56,-9 L58,-11 L62,-11 L64,-9 L64,0 Z', 'M536,0 L536,-9 L538,-11 L542,-11 L544,-9 L544,0 Z']

export const HandleLine = memo(function HandleLine() {
  return (
    <g className="ha-ln">
      <path d={handlePath} {...NS} />
    </g>
  )
})
export const HandleFill = memo(function HandleFill() {
  return (
    <g>
      <path d={handlePath} fill="#1c2124" />
      <rect x={232} y={-26} width={136} height={3} fill="#5f696f" />
    </g>
  )
})
export const PinsLine = memo(function PinsLine() {
  return (
    <g className="ha-ln">
      {pinPaths.map((d) => (
        <path key={d} d={d} {...NS} />
      ))}
    </g>
  )
})
export const PinsFill = memo(function PinsFill() {
  return (
    <g>
      {pinPaths.map((d) => (
        <path key={d} d={d} fill="#c9cfd2" />
      ))}
    </g>
  )
})

// ---------- LED face ----------

const faceGrid = (() => {
  const out: string[] = []
  for (let x = 30; x < W; x += 30) out.push(`M${x},0 L${x},${H}`)
  for (let y = 30; y < H; y += 30) out.push(`M0,${y} L${W},${y}`)
  return out.join(' ')
})()

export const FaceLine = memo(function FaceLine({ hidden }: { hidden?: boolean }) {
  return (
    <g className={hidden ? 'ha-ln ha-ln--hidden' : 'ha-ln'}>
      <rect x={0} y={0} width={W} height={H} {...NS} />
      {!hidden && (
        <>
          <path d={faceGrid} className="ha-ln--grid" {...NS} />
          <rect x={4} y={4} width={W - 8} height={H - 8} className="ha-ln--fine" {...NS} />
        </>
      )}
    </g>
  )
})

/** Unlit LED face: near-black with the pixel matrix. */
export const FaceDark = memo(function FaceDark() {
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#07090a" />
      <rect x={0} y={0} width={W} height={H} fill="url(#ha-pixels-dark)" />
      <rect x={0} y={0} width={W} height={H} fill="url(#ha-face-sheen)" />
    </g>
  )
})

/** Lit LED face: Leyard red field with the white logo, seen through the pixel matrix. */
export const FaceLit = memo(function FaceLit() {
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="url(#ha-lit)" />
      <image href="/shared/leyardme/logo-white.png" x={W * 0.2} y={H / 2 - (W * 0.6 * 113) / 763 / 2} width={W * 0.6} height={(W * 0.6 * 113) / 763} />
      <rect x={0} y={0} width={W} height={H} fill="url(#ha-pixels-lit)" />
    </g>
  )
})

export const HUB_SIZE = { w: HUB_W, h: HUB_H }
