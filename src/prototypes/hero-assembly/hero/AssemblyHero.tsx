import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import type { Copy } from '../copy'
import {
  basis,
  CAB_D,
  CAB_H,
  CAB_W,
  depth,
  easeInOut,
  easeOut,
  HUB_D,
  lerp,
  normalZ,
  planeMatrix,
  project,
  range,
  smooth,
  type Camera,
  type Vec2,
  type Vec3,
} from './geometry'
import {
  BackPlateFill,
  BackPlateLine,
  FaceDark,
  FaceLine,
  FaceLit,
  HANDLE_W,
  HandleFill,
  HandleLine,
  HUB_RECT,
  HubBackFill,
  HubBackLine,
  HubSideFill,
  HubSideLine,
  PinsFill,
  PinsLine,
  SideFill,
  SideLine,
  TopFill,
  TopLine,
} from './drawings'
import { useHeroProgress, useReducedMotion, useViewport } from './useHeroProgress'

// Scroll story (p = 0..1):
//   0.00–0.24  exploded line drawing of one Planar DirectLight Pro cabinet (rear 3/4 view)
//   0.24–0.54  parts slide together, the drawing fills in with flat tones
//   0.50–0.70  the cabinet turns to face you and the LED face lights up red
//   0.70–0.92  camera pulls back: the cabinet becomes one tile of an 8 x 8 wall, tiles light with the video
//   0.80–0.96  a flat red wall shape slides in behind it: the installed wall

const DEG = Math.PI / 180
const HEADER = 72
const EX_FACE = 250
const EX_HUB = 170
const EX_HANDLE = 105
const GRID = 8 // 8 x 8 cabinets of 600 x 337.5 mm = 4.8 x 2.7 m
const FOCUS = { r: 3, c: 4 }

const NAVY = '#112228'
const BLOCK = '#AF272F' // Leyard red: the one bold flat shape
const PAPER = '#f2f1ec'

function makeLayout(w: number, h: number, rtl: boolean) {
  const phone = w < 768
  const mx = (x: number) => (rtl ? w - x : x)
  if (phone) {
    const cabFace = Math.min(w * 0.84, 520)
    const blockTop = Math.round(Math.max(200, h * 0.25))
    const Wf = w * 0.88
    const Hf = (Wf * 9) / 16
    const blockBottom = Math.round(Math.max(blockTop + 40 + Hf + 110, h - 132))
    return {
      phone,
      w,
      h,
      cabFace,
      sExplode: (cabFace / CAB_W) * 0.66,
      sFace: cabFace / CAB_W,
      cExplode: [w / 2, h * 0.66] as Vec2,
      cFace: [w / 2, h * 0.68] as Vec2,
      Wf,
      Hf,
      Cw: [w / 2, (blockTop + blockBottom - 70) / 2] as Vec2,
      block: { x: 0, y: blockTop, bottom: blockBottom, chamfer: 48 },
      factsTop: blockBottom,
      showIndex: false,
    }
  }
  const cabFace = Math.min(w * 0.4, (h - HEADER) * 0.58 * (16 / 9), 700)
  // final frame: navy block from the top-right corner down to the bottom edge
  const factsTop = h
  const blockX = w * 0.36
  const Wf = Math.min(w * 0.46, (h - HEADER - 300) * (16 / 9), 920)
  const Hf = (Wf * 9) / 16
  const wallRight = w - Math.max(w * 0.05, 32)
  return {
    phone,
    w,
    h,
    cabFace,
    sExplode: (cabFace / CAB_W) * 0.78,
    sFace: cabFace / CAB_W,
    cExplode: [mx(w * 0.64), HEADER + (h - HEADER) * 0.44] as Vec2,
    cFace: [mx(w * 0.64), HEADER + (h - HEADER) * 0.44] as Vec2,
    Wf,
    Hf,
    Cw: [mx(wallRight - Wf / 2), HEADER + 56 + Hf / 2] as Vec2,
    block: { x: blockX, y: HEADER, bottom: factsTop, chamfer: Math.min(120, w * 0.07) },
    factsTop,
    showIndex: h >= 800,
  }
}

function timeline(p: number) {
  return {
    explode: 1 - easeInOut(range(p, 0.24, 0.48)),
    fill: smooth(range(p, 0.4, 0.54)),
    spin: easeInOut(range(p, 0.5, 0.68)),
    lit: smooth(range(p, 0.6, 0.7)),
    zoom: easeInOut(range(p, 0.26, 0.68)),
    pull: range(p, 0.7, 0.92),
    wallOn: p >= 0.7,
    labels: 1 - range(p, 0.2, 0.3),
    block: easeOut(range(p, 0.82, 0.95)),
    sheet: 1 - range(p, 0.72, 0.8),
    stage: [1 - range(p, 0.2, 0.27), range(p, 0.3, 0.36) * (1 - range(p, 0.62, 0.68))],
    final: smooth(range(p, 0.84, 0.93)),
    facts: smooth(range(p, 0.88, 0.97)),
    caption: smooth(range(p, 0.92, 1)),
  }
}

// ---------- cabinet faces ----------

type Axis = 'u' | 'v' | 'w'
type Face = {
  key: string
  origin: Vec3
  A: Axis
  B: Axis
  normal?: [Axis, 1 | -1]
  center: Vec3
  line: (hidden: boolean) => ReactNode
  fill: ReactNode
}

function buildFaces(e: number, lit: number, frontFacing: boolean): Face[] {
  const faceW = CAB_D + EX_FACE * e
  const hubW = -HUB_D - EX_HUB * e
  const handleDy = -EX_HANDLE * e
  const { x: hx, y: hy, w: hw, h: hh } = HUB_RECT
  return [
    { key: 'back', origin: [0, 0, 0], A: 'u', B: 'v', normal: ['w', -1], center: [CAB_W / 2, CAB_H / 2, 0], line: (hd) => <BackPlateLine hidden={hd} />, fill: <BackPlateFill /> },
    { key: 'top', origin: [0, 0, 0], A: 'u', B: 'w', normal: ['v', -1], center: [CAB_W / 2, 0, CAB_D / 2], line: (hd) => <TopLine hidden={hd} />, fill: <TopFill /> },
    { key: 'bottom', origin: [0, CAB_H, 0], A: 'u', B: 'w', normal: ['v', 1], center: [CAB_W / 2, CAB_H, CAB_D / 2], line: (hd) => <TopLine hidden={hd} />, fill: <TopFill dark /> },
    { key: 'left', origin: [0, 0, 0], A: 'w', B: 'v', normal: ['u', -1], center: [0, CAB_H / 2, CAB_D / 2], line: (hd) => <SideLine hidden={hd} />, fill: <SideFill /> },
    { key: 'right', origin: [CAB_W, 0, 0], A: 'w', B: 'v', normal: ['u', 1], center: [CAB_W, CAB_H / 2, CAB_D / 2], line: (hd) => <SideLine hidden={hd} />, fill: <SideFill /> },
    {
      key: 'face',
      origin: [0, 0, faceW],
      A: 'u',
      B: 'v',
      normal: ['w', 1],
      center: [CAB_W / 2, CAB_H / 2, faceW],
      line: (hd) => <FaceLine hidden={hd} />,
      fill: (
        <g>
          <FaceDark />
          {frontFacing && lit > 0 && (
            <g opacity={lit}>
              <FaceLit />
            </g>
          )}
        </g>
      ),
    },
    { key: 'hub', origin: [0, 0, hubW], A: 'u', B: 'v', normal: ['w', -1], center: [CAB_W / 2, CAB_H / 2, hubW], line: (hd) => <HubBackLine hidden={hd} />, fill: <HubBackFill /> },
    { key: 'hub-top', origin: [hx, hy, hubW], A: 'w', B: 'u', normal: ['v', -1], center: [hx + hw / 2, hy, hubW + HUB_D / 2], line: (hd) => <HubSideLine len={hw} hidden={hd} />, fill: <HubSideFill len={hw} shade={40} /> },
    { key: 'hub-bottom', origin: [hx, hy + hh, hubW], A: 'w', B: 'u', normal: ['v', 1], center: [hx + hw / 2, hy + hh, hubW + HUB_D / 2], line: (hd) => <HubSideLine len={hw} hidden={hd} />, fill: <HubSideFill len={hw} shade={0} /> },
    { key: 'hub-left', origin: [hx, hy, hubW], A: 'w', B: 'v', normal: ['u', -1], center: [hx, hy + hh / 2, hubW + HUB_D / 2], line: (hd) => <HubSideLine len={hh} hidden={hd} />, fill: <HubSideFill len={hh} shade={18} /> },
    { key: 'hub-right', origin: [hx + hw, hy, hubW], A: 'w', B: 'v', normal: ['u', 1], center: [hx + hw, hy + hh / 2, hubW + HUB_D / 2], line: (hd) => <HubSideLine len={hh} hidden={hd} />, fill: <HubSideFill len={hh} shade={18} /> },
    { key: 'handle', origin: [0, handleDy, HANDLE_W], A: 'u', B: 'v', center: [CAB_W / 2, handleDy - 13, HANDLE_W], line: () => <HandleLine />, fill: <HandleFill /> },
    { key: 'pins', origin: [0, 0, CAB_D / 2], A: 'u', B: 'v', center: [CAB_W / 2, -5, CAB_D / 2], line: () => <PinsLine />, fill: <PinsFill /> },
  ]
}

// ---------- callouts ----------

type Callout = { n: string; title: string; at: Vec3; off: Vec2; phone?: Vec2 }

function callouts(e: number): Callout[] {
  const faceW = CAB_D + EX_FACE * e
  const hubW = -HUB_D - EX_HUB * e
  return [
    { n: '1', title: 'MicroLED face, P0.9–1.8', at: [520, 34, faceW], off: [-70, -84], phone: [-20, -64] },
    { n: '2', title: 'Ribbed rear housing', at: [470, CAB_H - 74, 0], off: [40, 150] },
    { n: '3', title: 'Rear service hub', at: [HUB_RECT.x + 10, HUB_RECT.y + 30, hubW], off: [130, -40], phone: [-40, 96] },
    { n: '4', title: 'Carry handle', at: [300, -26 - EX_HANDLE * e, HANDLE_W], off: [70, -54] },
  ]
}

// ---------- component ----------

export default function AssemblyHero({ copy, rtl }: { copy: Copy; rtl: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const vp = useViewport()
  const p = useHeroProgress(sectionRef, reduced)
  const L = useMemo(() => makeLayout(vp.w, vp.h, rtl), [vp.w, vp.h, rtl])
  const t = timeline(p)

  // cabinet camera
  const cam: Camera = {
    yaw: lerp(214 + 8 * range(p, 0, 0.5), 360, t.spin) * DEG,
    pitch: lerp(-17, 0, t.spin) * DEG,
    scale: lerp(L.sExplode, L.sFace, t.zoom),
    cx: lerp(L.cExplode[0], L.cFace[0], t.zoom),
    cy: lerp(L.cExplode[1], L.cFace[1], t.zoom),
  }
  const b = basis(cam)
  const frontFacing = b.zW > 0
  const faces = buildFaces(t.explode, t.lit, frontFacing)
    .map((f) => ({ f, d: depth(b, f.center), vis: f.normal ? normalZ(b, f.normal[0], f.normal[1]) > 0.001 : true }))
    .sort((a, c) => a.d - c.d)

  // wall camera: pull back along a curved path from the single cabinet to the full wall
  const { Wf, Hf, Cw } = L
  const wx = Cw[0] - Wf / 2
  const wy = Cw[1] - Hf / 2
  const cellW = Wf / GRID
  const cellH = Hf / GRID
  const d: Vec2 = [((FOCUS.c + 0.5) / GRID - 0.5) * Wf, ((FOCUS.r + 0.5) / GRID - 0.5) * Hf]
  const s0 = L.cabFace / cellW
  const ws = Math.exp(lerp(Math.log(s0), 0, easeInOut(t.pull)))
  const P0 = L.cFace
  const P1: Vec2 = [Cw[0] + d[0], Cw[1] + d[1]]
  const bend = L.phone ? [0, -L.h * 0.06] : [(rtl ? 1 : -1) * L.w * 0.05, -L.h * 0.1]
  const Q: Vec2 = [(P0[0] + P1[0]) / 2 + bend[0], (P0[1] + P1[1]) / 2 + bend[1]]
  const pq = easeOut(t.pull)
  const P: Vec2 = [
    (1 - pq) * (1 - pq) * P0[0] + 2 * (1 - pq) * pq * Q[0] + pq * pq * P1[0],
    (1 - pq) * (1 - pq) * P0[1] + 2 * (1 - pq) * pq * Q[1] + pq * pq * P1[1],
  ]
  const T: Vec2 = [P[0] - Cw[0] - ws * d[0], P[1] - Cw[1] - ws * d[1]]
  const worldSvg = `translate(${Cw[0] + T[0]} ${Cw[1] + T[1]}) scale(${ws}) translate(${-Cw[0]} ${-Cw[1]})`
  const worldCss = { transformOrigin: `${Cw[0]}px ${Cw[1]}px`, transform: `translate(${T[0]}px, ${T[1]}px) scale(${ws})` }

  // the flat red block slides in behind the wall; its chamfered corner echoes the cabinet's
  const blk = L.block
  const blockShift = (1 - t.block) * (L.phone ? L.h - blk.y : L.w - blk.x + 40)
  const c = blk.chamfer
  const bx = rtl && !L.phone ? L.w - blk.x : blk.x
  const blockPts: Vec2[] = L.phone
    ? [[0, blk.y + c], [c, blk.y], [L.w, blk.y], [L.w, blk.bottom], [0, blk.bottom]]
    : rtl
      ? [[bx, blk.y + c], [bx - c, blk.y], [0, blk.y], [0, blk.bottom], [bx, blk.bottom]]
      : [[bx, blk.y + c], [bx + c, blk.y], [L.w, blk.y], [L.w, blk.bottom], [bx, blk.bottom]]
  const shiftV: Vec2 = L.phone ? [0, blockShift] : [rtl ? -blockShift : blockShift, 0]
  const blockPath = 'M' + blockPts.map(([x, y]) => `${x},${y}`).join(' L') + ' Z'
  const blockTransform = `translate(${shiftV[0]} ${shiftV[1]})`
  // the same shape in screen space, used to clip the light half of the headline
  const blockClip = `polygon(${blockPts.map(([x, y]) => `${x + shiftV[0]}px ${y + shiftV[1]}px`).join(', ')})`

  const cells = useMemo(() => {
    const out: { r: number; c: number; dn: number }[] = []
    let max = 0
    for (let r = 0; r < GRID; r++)
      for (let cc = 0; cc < GRID; cc++) {
        const dd = Math.hypot(r - FOCUS.r, cc - FOCUS.c)
        max = Math.max(max, dd)
        out.push({ r, c: cc, dn: dd })
      }
    return out.map((x) => ({ ...x, dn: x.dn / max }))
  }, [])
  // tiles switch on almost instantly, in a wave out from the first cabinet
  const litAt = (dn: number) => smooth(range(p, 0.76 + dn * 0.08, 0.772 + dn * 0.08))

  // video
  const videoRef = useRef<HTMLVideoElement>(null)
  const videoWanted = p > 0.74
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (videoWanted) v.play().catch(() => {})
    else v.pause()
  }, [videoWanted])

  // callouts in screen space (the drawing is never mirrored, so neither are they)
  const co = callouts(t.explode)
    .filter((cl) => !L.phone || cl.phone)
    .map((cl) => {
      const a = project(cam, b, cl.at)
      const k2 = Math.min(1, L.w / 1440)
      const off: Vec2 = L.phone && cl.phone ? cl.phone : [cl.off[0] * k2, cl.off[1] * k2]
      const e: Vec2 = [a[0] + off[0], a[1] + off[1]]
      let dir = Math.sign(off[0]) || 1
      const tw = 30 + 7.2 * cl.title.length
      if (dir > 0 && e[0] + tw > L.w - 24) dir = -1
      if (dir < 0 && e[0] - tw < 24) dir = 1
      return { ...cl, a, e, dir }
    })

  // dimension lines on the exploded LED face
  const dimW = CAB_D + EX_FACE * t.explode
  const dim = (p1: Vec3, p2: Vec3, o1: Vec3, o2: Vec3, label: string) => {
    const A = project(cam, b, p1)
    const B = project(cam, b, p2)
    let ang = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI
    if (ang > 90) ang -= 180
    if (ang < -90) ang += 180
    return { A, B, A0: project(cam, b, o1), B0: project(cam, b, o2), mid: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2] as Vec2, ang, label }
  }
  const dims = [
    dim([0, -30, dimW], [CAB_W, -30, dimW], [0, 0, dimW], [CAB_W, 0, dimW], '600'),
    dim([-30, 0, dimW], [-30, CAB_H, dimW], [0, 0, dimW], [0, CAB_H, dimW], '337.5'),
  ]

  const stage = p < 0.3 ? 0 : 1
  const sheetTitle = ['LED cabinet, exploded view', 'LED cabinet, assembly'][stage]

  return (
    <section
      ref={sectionRef}
      className="ha-hero relative"
      style={{ height: reduced ? '100svh' : L.phone ? '280svh' : '340vh' }}
      aria-label="Planar DirectLight Pro cabinet, from engineering drawing to installed video wall"
    >
      <div dir="ltr" className="sticky top-0 h-[100svh] w-full overflow-hidden" style={{ background: PAPER }}>
        {/* installed: flat navy wall shape, floor and people (behind the screen) */}
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          <g transform={blockTransform} style={{ opacity: t.block > 0 ? 1 : 0 }}>
            <path d={blockPath} fill={BLOCK} />
          </g>
        </svg>

        {/* the real screen: the client's video */}
        <div className="pointer-events-none absolute inset-0" style={{ ...worldCss, opacity: t.wallOn ? 1 : 0 }} aria-hidden>
          <div className="absolute overflow-hidden bg-black" style={{ left: wx, top: wy, width: Wf, height: Hf, opacity: p > 0.775 ? 1 : 0 }}>
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              style={{ transform: 'scale(1.44)' }}
              src="/shared/leyardme/intro-video.mp4"
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>
        </div>

        {/* drawing layer */}
        <svg className="ha-drawing absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <marker id="ha-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,1 L10,5 L0,9 z" fill={NAVY} />
            </marker>
          </defs>

          {/* the wall, in world space */}
          <g transform={worldSvg} style={{ opacity: t.wallOn ? 1 : 0 }}>
            {cells.map(({ r, c: cc, dn }) => {
              const x = wx + cc * cellW
              const y = wy + r * cellH
              const l = litAt(dn)
              if (r === FOCUS.r && cc === FOCUS.c) {
                return (
                  <g key={`${r}-${cc}`} opacity={1 - l} transform={`translate(${x} ${y}) scale(${cellW / CAB_W})`}>
                    <FaceLit />
                  </g>
                )
              }
              if (l >= 0.999) return null
              // opaque paper hides the video until this cabinet switches on (slightly oversized to avoid hairline gaps)
              return <rect key={`${r}-${cc}`} x={x - 0.5} y={y - 0.5} width={cellW + 1} height={cellH + 1} fill={PAPER} opacity={1 - l} />
            })}
            {/* outline of the whole wall while it is still a drawing */}
            <rect x={wx} y={wy} width={Wf} height={Hf} className="ha-ln" vectorEffect="non-scaling-stroke" opacity={1 - range(p, 0.84, 0.87)} />
            {/* a red edge on each cabinet as it switches on */}
            {cells.map(({ r, c: cc, dn }) => {
              const ff = range(p, 0.76 + dn * 0.08, 0.79 + dn * 0.08)
              const f = ff > 0 && ff < 1 ? 1 - ff : 0
              if (f <= 0.02) return null
              return (
                <rect
                  key={`f-${r}-${cc}`}
                  x={wx + cc * cellW}
                  y={wy + r * cellH}
                  width={cellW}
                  height={cellH}
                  fill="none"
                  stroke="#AF272F"
                  strokeOpacity={f}
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
          </g>

          {/* the cabinet */}
          {!t.wallOn && (
            <g>
              {faces.map(({ f, vis }) => {
                const showFill = vis && t.fill > 0 && !(frontFacing && (f.key.startsWith('hub') || f.key === 'back'))
                const lineOp = 1 - 0.55 * t.fill
                return (
                  <g key={f.key} transform={planeMatrix(cam, b, f.origin, f.A, f.B)}>
                    {showFill && <g opacity={t.fill}>{f.fill}</g>}
                    {lineOp > 0.01 && (vis || t.fill < 0.6) && <g opacity={lineOp}>{f.line(!vis && f.key !== 'face')}</g>}
                  </g>
                )
              })}
            </g>
          )}

          {/* dimensions */}
          {t.labels > 0.01 && (
            <g opacity={t.labels}>
              {dims.map((dm) => (
                <g key={dm.label}>
                  <line x1={dm.A0[0]} y1={dm.A0[1]} x2={dm.A[0] + (dm.A[0] - dm.A0[0]) * 0.25} y2={dm.A[1] + (dm.A[1] - dm.A0[1]) * 0.25} className="ha-ln ha-ln--fine" />
                  <line x1={dm.B0[0]} y1={dm.B0[1]} x2={dm.B[0] + (dm.B[0] - dm.B0[0]) * 0.25} y2={dm.B[1] + (dm.B[1] - dm.B0[1]) * 0.25} className="ha-ln ha-ln--fine" />
                  <line x1={dm.A[0]} y1={dm.A[1]} x2={dm.B[0]} y2={dm.B[1]} className="ha-ln ha-ln--fine" markerStart="url(#ha-arrow)" markerEnd="url(#ha-arrow)" />
                  <g transform={`translate(${dm.mid[0]} ${dm.mid[1]}) rotate(${dm.ang})`}>
                    <rect x={-20} y={-8} width={40} height={15} fill={PAPER} />
                    <text y={4} textAnchor="middle" className="ha-dimtext">
                      {dm.label}
                    </text>
                  </g>
                </g>
              ))}
            </g>
          )}

          {/* callouts */}
          {t.labels > 0.01 &&
            co.map((cl) => (
              <g key={cl.n} opacity={t.labels}>
                <circle cx={cl.a[0]} cy={cl.a[1]} r={2.5} fill={NAVY} />
                <polyline points={`${cl.a[0]},${cl.a[1]} ${cl.e[0]},${cl.e[1]} ${cl.e[0] + 18 * cl.dir},${cl.e[1]}`} className="ha-ln ha-ln--fine" />
                <text x={cl.e[0] + 24 * cl.dir} y={cl.e[1] + 4.5} textAnchor={cl.dir > 0 ? 'start' : 'end'} className="ha-labeltext">
                  <tspan className="ha-labelnum">{cl.n}</tspan>
                  {'  '}
                  {cl.title}
                </text>
              </g>
            ))}
        </svg>

        {/* title block */}
        {!L.phone && t.sheet > 0.01 && (
          <div className={`ha-titleblock absolute bottom-6 ${rtl ? 'left-6' : 'right-6'}`} style={{ opacity: t.sheet }} aria-hidden>
            <div className="ha-tb-row">
              <span className="font-semibold">Leyard Middle East</span>
              <span>DWG 00{stage + 1}</span>
            </div>
            <div className="ha-tb-row">
              <span>Planar DirectLight Pro · {sheetTitle}</span>
              <span>Sheet {stage + 1}/2</span>
            </div>
            <div className="ha-tb-row">
              <span>600 × 337.5 mm, 16:9 · Traced from product photography, dimensions nominal</span>
            </div>
          </div>
        )}

        {/* copy */}
        <div
          dir={rtl ? 'rtl' : 'ltr'}
          className={`ha-copy absolute z-10 ${L.phone ? 'inset-x-5 top-[92px]' : 'bottom-[9vh]'}`}
          style={L.phone ? undefined : { [rtl ? 'right' : 'left']: 'max(5vw, 32px)', width: 'min(34vw, 540px)' }}
        >
          <div className="grid">
            {copy.stages.slice(0, 2).map((s, i) => {
              const o = t.stage[i]
              return (
                <div
                  key={i}
                  className="[grid-area:1/1] self-end"
                  style={{ opacity: o, transform: `translateY(${(1 - o) * (i === 0 ? -16 : 16)}px)`, pointerEvents: o > 0.5 ? 'auto' : 'none' }}
                  aria-hidden={o < 0.5}
                >
                  <h1 className={`ha-h1 ${rtl ? 'ha-h1--ar' : ''}`}>{s.title}</h1>
                  <p className="ha-body">{s.body}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ---------- final frame ---------- */}
        <FinalFrame copy={copy} rtl={rtl} L={L} t={t} wall={{ x: wx, y: wy, w: Wf, h: Hf }} blockClip={blockClip} />

        {!reduced && !L.phone && (
          <p className="ha-scrollhint absolute" style={{ opacity: 1 - range(p, 0, 0.04), [rtl ? 'left' : 'right']: 32, top: HEADER + 24 }}>
            {copy.scroll} ↓
          </p>
        )}
      </div>
    </section>
  )
}

// ---------- final frame ----------
// Once the wall is installed: one composition instead of "headline, subhead, two buttons".
// The headline crosses the edge of the red block and changes colour where it overlaps it;
// the product gets a catalogue caption with the one primary action; the cabinet drawing stays
// on in the open paper above the headline, as a small rear elevation.

type Layout = ReturnType<typeof makeLayout>
type Timeline = ReturnType<typeof timeline>

function FinalHeadline({ lines, rtl, phone, tone }: { lines: readonly string[]; rtl: boolean; phone: boolean; tone: 'ink' | 'light' }) {
  return (
    <h2 className={`ha-final-h ${rtl ? 'ha-final-h--ar' : ''} ${tone === 'light' ? 'text-[#f2f1ec]' : 'text-[#112228]'}`} aria-hidden={tone === 'light'}>
      {lines.map((l, i) => (
        <span key={i} className="block" style={phone ? undefined : { paddingInlineStart: `${i * (rtl ? 1.1 : 0.62)}em` }}>
          {l}
        </span>
      ))}
    </h2>
  )
}

function FinalFrame({
  copy,
  rtl,
  L,
  t,
  wall,
  blockClip,
}: {
  copy: Copy
  rtl: boolean
  L: Layout
  t: Timeline
  wall: { x: number; y: number; w: number; h: number }
  blockClip: string
}) {
  const on = t.final > 0.5
  const side = rtl ? 'right' : 'left'
  const headPos: React.CSSProperties = L.phone
    ? { top: 84, left: 20, right: 20 }
    : { [side]: 'max(5vw, 32px)', bottom: Math.max(48, L.h * 0.08) }
  const rise = (v: number) => ({ opacity: v, transform: `translateY(${(1 - v) * 14}px)` })

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} className="pointer-events-none absolute inset-0 z-10">
      {/* headline, twice: ink on paper, light where it runs over the red block */}
      <div className="absolute inset-0" style={{ opacity: t.final }}>
        <div className="absolute" style={headPos}>
          <FinalHeadline lines={copy.finalTitle} rtl={rtl} phone={L.phone} tone="ink" />
        </div>
      </div>
      <div className="absolute inset-0" style={{ opacity: t.final, clipPath: blockClip }}>
        <div className="absolute" style={headPos}>
          <FinalHeadline lines={copy.finalTitle} rtl={rtl} phone={L.phone} tone="light" />
        </div>
      </div>

      {/* catalogue caption, set to the width of the wall */}
      {/* catalogue caption, with the one primary action at its end (desktop) */}
      <div className="ha-cat absolute" style={{ left: wall.x, top: wall.y + wall.h + 16, width: wall.w, ...rise(t.caption) }}>
        <div>
          <p className="ha-cat__name">{copy.product.name}</p>
          <p className="ha-cat__spec">{copy.product.spec}</p>
          {!L.phone && <p className="ha-cat__shown">{copy.product.shown}</p>}
        </div>
        {!L.phone && (
          <div className="flex shrink-0 flex-col items-end gap-3" style={{ pointerEvents: on ? 'auto' : 'none' }}>
            <a href="#contact" className="ha-btn ha-btn--paper">
              {copy.ctaPrimary} <span aria-hidden>{rtl ? '←' : '→'}</span>
            </a>
            <a href="#products" className="ha-cat__link">
              {copy.ctaSecondary} {rtl ? '←' : '→'}
            </a>
          </div>
        )}
      </div>

      {/* the drawing stays on as a reference: rear elevation of one cabinet, one of the 64 in the wall */}
      {L.showIndex && (
        <ElevationNote
          copy={copy}
          style={{ [side]: 'max(5vw, 32px)', top: HEADER + 56, width: Math.min(360, L.block.x - Math.max(L.w * 0.05, 32) - 72), ...rise(t.facts) }}
        />
      )}

      {/* phone: one action, one quiet link */}
      {L.phone && (
        <div className="absolute inset-x-5" style={{ top: L.factsTop + 20, ...rise(t.facts), pointerEvents: on ? 'auto' : 'none' }}>
          <a href="#contact" className="ha-btn ha-btn--red w-full justify-between">
            {copy.ctaPrimary} <span aria-hidden>{rtl ? '←' : '→'}</span>
          </a>
          <a href="#products" className="ha-textlink mt-3 inline-block">
            {copy.ctaSecondary} {rtl ? '←' : '→'}
          </a>
        </div>
      )}
    </div>
  )
}

// Rear elevation of one cabinet, drawn with the same line art as the exploded view.
function ElevationNote({ copy, style }: { copy: Copy; style: React.CSSProperties }) {
  const pad = 34
  const vbW = CAB_W + pad * 2
  const vbH = CAB_H + pad * 2
  return (
    <figure className="ha-elev absolute" style={style} aria-label={copy.elevation.title}>
      <svg viewBox={`${-pad} ${-pad} ${vbW} ${vbH}`} className="block w-full" aria-hidden>
        <defs>
          <marker id="ha-arrow-s" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L10,5 L0,9 z" fill={NAVY} />
          </marker>
        </defs>
        <BackPlateLine />
        <HubBackLine />
        {/* dimensions */}
        <g className="ha-ln ha-ln--fine">
          <line x1={0} y1={-8} x2={0} y2={-26} vectorEffect="non-scaling-stroke" />
          <line x1={CAB_W} y1={-8} x2={CAB_W} y2={-26} vectorEffect="non-scaling-stroke" />
          <line x1={0} y1={-18} x2={CAB_W} y2={-18} markerStart="url(#ha-arrow-s)" markerEnd="url(#ha-arrow-s)" vectorEffect="non-scaling-stroke" />
          <line x1={CAB_W + 8} y1={0} x2={CAB_W + 26} y2={0} vectorEffect="non-scaling-stroke" />
          <line x1={CAB_W + 8} y1={CAB_H} x2={CAB_W + 26} y2={CAB_H} vectorEffect="non-scaling-stroke" />
          <line x1={CAB_W + 18} y1={0} x2={CAB_W + 18} y2={CAB_H} markerStart="url(#ha-arrow-s)" markerEnd="url(#ha-arrow-s)" vectorEffect="non-scaling-stroke" />
        </g>
        <rect x={CAB_W / 2 - 26} y={-29} width={52} height={20} fill="#f2f1ec" />
        <text x={CAB_W / 2} y={-13} textAnchor="middle" className="ha-elev__dim">
          600
        </text>
        <g transform={`translate(${CAB_W + 18} ${CAB_H / 2}) rotate(-90)`}>
          <rect x={-32} y={-11} width={64} height={20} fill="#f2f1ec" />
          <text y={5} textAnchor="middle" className="ha-elev__dim">
            337.5
          </text>
        </g>
      </svg>
      <figcaption className="ha-elev__cap">
        <strong>{copy.elevation.title}</strong>
        <span>{copy.elevation.note}</span>
      </figcaption>
    </figure>
  )
}
