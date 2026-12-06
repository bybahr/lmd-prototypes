import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import type { Copy } from '../copy'
import {
  basis,
  bump,
  CAB_D,
  CAB_H,
  CAB_W,
  clamp,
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

const DEG = Math.PI / 180
const EX_FACE = 250
const EX_HUB = 170
const EX_HANDLE = 105
const GRID = 8 // 8 x 8 cabinets of 600 x 337.5 mm = 4.8 x 2.7 m wall
const FOCUS = { r: 3, c: 4 }

type Layout = ReturnType<typeof makeLayout>

function makeLayout(w: number, h: number, rtl: boolean) {
  const phone = w < 768
  const mx = (x: number) => (rtl ? w - x : x)
  if (phone) {
    const cabFace = Math.min(w * 0.84, 520)
    const Wf = Math.min(w * 0.92, 560)
    return {
      phone,
      w,
      h,
      cabFace,
      sExplode: (cabFace / CAB_W) * 0.66,
      sFace: cabFace / CAB_W,
      cExplode: [w / 2, h * 0.66] as Vec2,
      cFace: [w / 2, h * 0.64] as Vec2,
      Wf,
      Hf: (Wf * 9) / 16,
      Cw: [w / 2, h * 0.7] as Vec2,
    }
  }
  const cabFace = Math.min(w * 0.42, h * 0.6 * (16 / 9), 720)
  const Wf = Math.min(w * 0.47, h * 0.52 * (16 / 9), 980)
  return {
    phone,
    w,
    h,
    cabFace,
    sExplode: (cabFace / CAB_W) * 0.74,
    sFace: cabFace / CAB_W,
    cExplode: [mx(w * 0.655), h * 0.5] as Vec2,
    cFace: [mx(w * 0.645), h * 0.5] as Vec2,
    Wf,
    Hf: (Wf * 9) / 16,
    Cw: [mx(w * 0.665), h * 0.45] as Vec2,
  }
}

// ---------- timeline ----------

function timeline(p: number) {
  const explode = 1 - easeInOut(range(p, 0.24, 0.48))
  const fill = smooth(range(p, 0.4, 0.54))
  const spin = easeInOut(range(p, 0.5, 0.68))
  const lit = smooth(range(p, 0.6, 0.7))
  const zoom = easeInOut(range(p, 0.26, 0.68))
  const pull = range(p, 0.7, 0.9)
  return {
    explode,
    fill,
    spin,
    lit,
    zoom,
    pull,
    wallOn: p >= 0.7,
    labels: 1 - range(p, 0.2, 0.3),
    venueLine: smooth(range(p, 0.8, 0.88)) * (1 - smooth(range(p, 0.9, 0.97))),
    venueFill: smooth(range(p, 0.85, 0.97)),
    blueprint: 1 - smooth(range(p, 0.84, 0.95)),
    sheet: 1 - range(p, 0.86, 0.94),
    stage: [1 - range(p, 0.2, 0.27), range(p, 0.3, 0.36) * (1 - range(p, 0.62, 0.68)), range(p, 0.72, 0.8)],
    ctas: smooth(range(p, 0.86, 0.95)),
    tags: smooth(range(p, 0.92, 1)),
  }
}

// ---------- cabinet faces ----------

type Face = {
  key: string
  origin: Vec3
  A: 'u' | 'v' | 'w'
  B: 'u' | 'v' | 'w'
  normal?: ['u' | 'v' | 'w', 1 | -1]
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
    {
      key: 'back',
      origin: [0, 0, 0],
      A: 'u',
      B: 'v',
      normal: ['w', -1],
      center: [CAB_W / 2, CAB_H / 2, 0],
      line: (hd) => <BackPlateLine hidden={hd} />,
      fill: <BackPlateFill />,
    },
    {
      key: 'top',
      origin: [0, 0, 0],
      A: 'u',
      B: 'w',
      normal: ['v', -1],
      center: [CAB_W / 2, 0, CAB_D / 2],
      line: (hd) => <TopLine hidden={hd} />,
      fill: <TopFill />,
    },
    {
      key: 'bottom',
      origin: [0, CAB_H, 0],
      A: 'u',
      B: 'w',
      normal: ['v', 1],
      center: [CAB_W / 2, CAB_H, CAB_D / 2],
      line: (hd) => <TopLine hidden={hd} />,
      fill: <TopFill dark />,
    },
    {
      key: 'left',
      origin: [0, 0, 0],
      A: 'w',
      B: 'v',
      normal: ['u', -1],
      center: [0, CAB_H / 2, CAB_D / 2],
      line: (hd) => <SideLine hidden={hd} />,
      fill: <SideFill />,
    },
    {
      key: 'right',
      origin: [CAB_W, 0, 0],
      A: 'w',
      B: 'v',
      normal: ['u', 1],
      center: [CAB_W, CAB_H / 2, CAB_D / 2],
      line: (hd) => <SideLine hidden={hd} />,
      fill: <SideFill />,
    },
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
    {
      key: 'hub',
      origin: [0, 0, hubW],
      A: 'u',
      B: 'v',
      normal: ['w', -1],
      center: [CAB_W / 2, CAB_H / 2, hubW],
      line: (hd) => <HubBackLine hidden={hd} />,
      fill: <HubBackFill />,
    },
    {
      key: 'hub-top',
      origin: [hx, hy, hubW],
      A: 'w',
      B: 'u',
      normal: ['v', -1],
      center: [hx + hw / 2, hy, hubW + HUB_D / 2],
      line: (hd) => <HubSideLine len={hw} hidden={hd} />,
      fill: <HubSideFill len={hw} shade={22} />,
    },
    {
      key: 'hub-bottom',
      origin: [hx, hy + hh, hubW],
      A: 'w',
      B: 'u',
      normal: ['v', 1],
      center: [hx + hw / 2, hy + hh, hubW + HUB_D / 2],
      line: (hd) => <HubSideLine len={hw} hidden={hd} />,
      fill: <HubSideFill len={hw} shade={0} />,
    },
    {
      key: 'hub-left',
      origin: [hx, hy, hubW],
      A: 'w',
      B: 'v',
      normal: ['u', -1],
      center: [hx, hy + hh / 2, hubW + HUB_D / 2],
      line: (hd) => <HubSideLine len={hh} hidden={hd} />,
      fill: <HubSideFill len={hh} shade={10} />,
    },
    {
      key: 'hub-right',
      origin: [hx + hw, hy, hubW],
      A: 'w',
      B: 'v',
      normal: ['u', 1],
      center: [hx + hw, hy + hh / 2, hubW + HUB_D / 2],
      line: (hd) => <HubSideLine len={hh} hidden={hd} />,
      fill: <HubSideFill len={hh} shade={10} />,
    },
    {
      key: 'handle',
      origin: [0, handleDy, HANDLE_W],
      A: 'u',
      B: 'v',
      center: [CAB_W / 2, handleDy - 13, HANDLE_W],
      line: () => <HandleLine />,
      fill: <HandleFill />,
    },
    {
      key: 'pins',
      origin: [0, 0, CAB_D / 2],
      A: 'u',
      B: 'v',
      center: [CAB_W / 2, -5, CAB_D / 2],
      line: () => <PinsLine />,
      fill: <PinsFill />,
    },
  ]
}

// ---------- callouts ----------

type Callout = { n: string; title: string; sub?: string; at: Vec3; off: Vec2; phone?: Vec2 }

function callouts(e: number): Callout[] {
  const faceW = CAB_D + EX_FACE * e
  const hubW = -HUB_D - EX_HUB * e
  return [
    { n: '01', title: 'MicroLED display surface', sub: 'Front, 16:9 · P0.9 to P1.8', at: [520, 34, faceW], off: [-70, -84], phone: [-20, -64] },
    { n: '02', title: 'Ribbed rear housing', sub: 'Diagonal ribs to centre', at: [470, CAB_H - 74, 0], off: [50, 140] },
    { n: '03', title: 'Corner lock points', sub: '4 per cabinet', at: [22, CAB_H - 22, 0], off: [70, 96] },
    { n: '04', title: 'Rear service hub', sub: 'Red release strip', at: [HUB_RECT.x + 10, HUB_RECT.y + 30, hubW], off: [130, -40], phone: [-40, 96] },
    { n: '05', title: 'Carry handle', sub: 'Top edge', at: [300, -26 - EX_HANDLE * e, HANDLE_W], off: [70, -54] },
  ]
}

// Person silhouette, height 1, feet at y = 1, centred on x = 0.
const PERSON =
  'M-0.034,0.128 L-0.04,0.158 C-0.1,0.168 -0.128,0.186 -0.134,0.23 L-0.152,0.47 L-0.122,0.478 L-0.104,0.3 L-0.098,0.52 L-0.086,0.995 L-0.022,0.995 L0,0.6 L0.022,0.995 L0.086,0.995 L0.098,0.52 L0.104,0.3 L0.122,0.478 L0.152,0.47 L0.134,0.23 C0.128,0.186 0.1,0.168 0.04,0.158 L0.034,0.128 Z'

// ---------- component ----------

export default function AssemblyHero({ copy, rtl }: { copy: Copy; rtl: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const vp = useViewport()
  const p = useHeroProgress(sectionRef, reduced)
  const L: Layout = useMemo(() => makeLayout(vp.w, vp.h, rtl), [vp.w, vp.h, rtl])
  const t = timeline(p)

  // Camera for the cabinet.
  const yawDrift = 214 + 8 * range(p, 0, 0.5)
  const cam: Camera = {
    yaw: lerp(yawDrift, 360, t.spin) * DEG,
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

  // ---------- wall camera (pull-back along a curved path) ----------
  const { Wf, Hf, Cw } = L
  const wx = Cw[0] - Wf / 2
  const wy = Cw[1] - Hf / 2
  const cellW = Wf / GRID
  const cellH = Hf / GRID
  const d: Vec2 = [((FOCUS.c + 0.5) / GRID - 0.5) * Wf, ((FOCUS.r + 0.5) / GRID - 0.5) * Hf]
  const s0 = L.cabFace / cellW
  const pe = easeInOut(t.pull)
  const ws = Math.exp(lerp(Math.log(s0), 0, pe))
  const P0 = L.cFace
  const P1: Vec2 = [Cw[0] + d[0], Cw[1] + d[1]]
  const bend = L.phone ? [0, -L.h * 0.08] : [(rtl ? 1 : -1) * L.w * 0.06, -L.h * 0.12]
  const Q: Vec2 = [(P0[0] + P1[0]) / 2 + bend[0], (P0[1] + P1[1]) / 2 + bend[1]]
  const pq = easeOut(t.pull)
  const P: Vec2 = [
    (1 - pq) * (1 - pq) * P0[0] + 2 * (1 - pq) * pq * Q[0] + pq * pq * P1[0],
    (1 - pq) * (1 - pq) * P0[1] + 2 * (1 - pq) * pq * Q[1] + pq * pq * P1[1],
  ]
  const T: Vec2 = [P[0] - Cw[0] - ws * d[0], P[1] - Cw[1] - ws * d[1]]
  const worldSvg = `translate(${Cw[0] + T[0]} ${Cw[1] + T[1]}) scale(${ws}) translate(${-Cw[0]} ${-Cw[1]})`
  const worldCss = {
    transformOrigin: `${Cw[0]}px ${Cw[1]}px`,
    transform: `translate(${T[0]}px, ${T[1]}px) scale(${ws})`,
  }

  // Venue geometry in final screen space (1 m = k px)
  const k = Wf / 4.8
  const floorY = wy + Hf + 0.85 * k
  const people = L.phone
    ? [{ x: Cw[0] + 1.2 * k, h: 1.74 * k, y: floorY + 0.12 * k }]
    : [
        { x: Cw[0] + 0.55 * k, h: 1.76 * k, y: floorY + 0.12 * k },
        { x: Cw[0] + 0.98 * k, h: 1.64 * k, y: floorY + 0.16 * k },
      ]

  // cells, ordered by distance from the focus cell
  const cells = useMemo(() => {
    const out: { r: number; c: number; dn: number }[] = []
    let max = 0
    for (let r = 0; r < GRID; r++)
      for (let c = 0; c < GRID; c++) {
        const dd = Math.hypot(r - FOCUS.r, (c - FOCUS.c) * 1.0)
        max = Math.max(max, dd)
        out.push({ r, c, dn: dd })
      }
    return out.map((x) => ({ ...x, dn: x.dn / max }))
  }, [])
  const appear = (dn: number) => smooth(range(p, 0.7 + dn * 0.08, 0.735 + dn * 0.08))
  const litAt = (dn: number) => smooth(range(p, 0.78 + dn * 0.09, 0.815 + dn * 0.09))
  const allLit = range(p, 0.86, 0.92)

  // ---------- video + glow ----------
  const videoRef = useRef<HTMLVideoElement>(null)
  const glowRef = useRef<HTMLCanvasElement>(null)
  const reflRef = useRef<HTMLCanvasElement>(null)
  const videoWanted = p > 0.72
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (videoWanted) v.play().catch(() => {})
    else v.pause()
  }, [videoWanted])
  useEffect(() => {
    if (!videoWanted) return
    let raf = 0
    const draw = () => {
      const v = videoRef.current
      if (v && v.readyState >= 2) {
        for (const c of [glowRef.current, reflRef.current]) {
          const ctx = c?.getContext('2d')
          if (c && ctx) ctx.drawImage(v, 0, 0, c.width, c.height)
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [videoWanted])

  // ---------- callouts in screen space ----------
  // Callouts keep their LTR placement: the drawing itself is never mirrored.
  const sx = 1
  const co = callouts(t.explode)
    .filter((c) => !L.phone || c.phone)
    .map((c) => {
      const a = project(cam, b, c.at)
      const k2 = Math.min(1, L.w / 1440)
      const off: Vec2 = L.phone && c.phone ? [c.phone[0] * sx, c.phone[1]] : [c.off[0] * k2 * sx, c.off[1] * k2]
      const e: Vec2 = [a[0] + off[0], a[1] + off[1]]
      let dir = Math.sign(off[0]) || 1
      const tw = 40 + 7.4 * Math.max(c.title.length, (c.sub ?? '').length * 0.85)
      if (dir > 0 && e[0] + tw > L.w - 24) dir = -1
      if (dir < 0 && e[0] - tw < 24) dir = 1
      return { ...c, a, e, dir }
    })

  // Dimension lines on the exploded LED face
  const dimW = CAB_D + EX_FACE * t.explode
  const dim = (p1: Vec3, p2: Vec3, o1: Vec3, o2: Vec3, label: string) => {
    const A = project(cam, b, p1)
    const B = project(cam, b, p2)
    const A0 = project(cam, b, o1)
    const B0 = project(cam, b, o2)
    let ang = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI
    if (ang > 90) ang -= 180
    if (ang < -90) ang += 180
    return { A, B, A0, B0, mid: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2] as Vec2, ang, label }
  }
  const dims = [
    dim([0, -30, dimW], [CAB_W, -30, dimW], [0, 0, dimW], [CAB_W, 0, dimW], '600'),
    dim([-30, 0, dimW], [-30, CAB_H, dimW], [0, 0, dimW], [0, CAB_H, dimW], '337.5'),
  ]
  const pitchAnchor = project(cam, b, [560, CAB_H - 40, dimW])
  const pitchC: Vec2 = [pitchAnchor[0] - 70 * sx, pitchAnchor[1] + 190]
  const pl = Math.hypot(pitchAnchor[0] - pitchC[0], pitchAnchor[1] - pitchC[1]) || 1
  const pitchEnd: Vec2 = [pitchC[0] + ((pitchAnchor[0] - pitchC[0]) / pl) * 52, pitchC[1] + ((pitchAnchor[1] - pitchC[1]) / pl) * 52]

  const stage = p < 0.3 ? 0 : p < 0.68 ? 1 : 2
  const sheetTitle = ['LED CABINET · EXPLODED VIEW', 'LED CABINET · ASSEMBLY', 'LED VIDEO WALL · INSTALLED'][stage]
  const sheetSpec = ['P1.2 · 16:9 · 600 × 337.5 mm', 'P1.2 · 16:9 · 600 × 337.5 mm', `${GRID} × ${GRID} CABINETS · 4.8 × 2.7 m`][stage]

  const finalWall = { x: wx, y: wy, w: Wf, h: Hf }

  return (
    <section
      ref={sectionRef}
      className="ha-hero relative"
      style={{ height: reduced ? '100svh' : L.phone ? '300svh' : '350vh' }}
      aria-label="Planar DirectLight Pro cabinet, from engineering drawing to installed video wall"
    >
      <div dir="ltr" className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#050708]">
        {/* 1. blueprint paper */}
        <div className="ha-blueprint absolute inset-0" style={{ opacity: t.blueprint }} />

        {/* 2. venue, filled (behind the screen) */}
        <svg className="absolute inset-0 h-full w-full" style={{ opacity: t.venueFill }} aria-hidden>
          <defs>
            <linearGradient id="ha-vwall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a0e10" />
              <stop offset="1" stopColor="#12181b" />
            </linearGradient>
            <linearGradient id="ha-vfloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d1214" />
              <stop offset="1" stopColor="#040606" />
            </linearGradient>
            <linearGradient id="ha-cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f5ecdc" stopOpacity="0.16" />
              <stop offset="1" stopColor="#f5ecdc" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g transform={worldSvg}>
            <rect x={-L.w * 2} y={-L.h * 2} width={L.w * 5} height={floorY + L.h * 2} fill="url(#ha-vwall)" />
            {Array.from({ length: 70 }, (_, i) => {
              const x = Cw[0] + (i - 35) * 0.32 * k
              return <line key={i} x1={x} y1={-L.h} x2={x} y2={floorY} stroke="#ffffff" strokeOpacity={0.035} />
            })}
            {[-3.4, -2.6, 2.6, 3.4].map((m) => {
              const x = Cw[0] + m * k
              const y = wy - 0.42 * k
              return (
                <g key={m}>
                  <path d={`M${x - 3},${y} L${x - 0.55 * k},${floorY} L${x + 0.55 * k},${floorY} L${x + 3},${y} Z`} fill="url(#ha-cone)" />
                  <ellipse cx={x} cy={y} rx={0.08 * k} ry={0.025 * k} fill="#fff6e8" />
                </g>
              )
            })}
            <rect x={wx - 0.12 * k} y={wy - 0.12 * k} width={Wf + 0.24 * k} height={Hf + 0.24 * k} fill="#030404" stroke="#1d2427" />
            <rect x={-L.w * 2} y={floorY} width={L.w * 5} height={L.h * 3} fill="url(#ha-vfloor)" />
            <line x1={-L.w * 2} y1={floorY} x2={L.w * 3} y2={floorY} stroke="#2a3337" />
            {Array.from({ length: 25 }, (_, i) => {
              const x0 = Cw[0] + (i - 12) * 0.9 * k
              const x1 = Cw[0] + (i - 12) * 0.9 * k * 5
              return <line key={i} x1={x0} y1={floorY} x2={x1} y2={floorY + 4 * k} stroke="#ffffff" strokeOpacity={0.04} />
            })}
          </g>
        </svg>

        {/* 3. the real screen: video with glow and floor reflection */}
        <div className="pointer-events-none absolute inset-0" style={{ ...worldCss, opacity: t.wallOn ? 1 : 0 }} aria-hidden>
          <canvas
            ref={glowRef}
            width={32}
            height={18}
            className="absolute"
            style={{
              left: wx - Wf * 0.25,
              top: wy - Hf * 0.3,
              width: Wf * 1.5,
              height: Hf * 1.6,
              filter: `blur(${Math.max(30, Wf * 0.08)}px) saturate(1.4)`,
              opacity: 0.55 * allLit,
            }}
          />
          <canvas
            ref={reflRef}
            width={32}
            height={18}
            className="ha-reflection absolute"
            style={{
              left: wx,
              top: floorY,
              width: Wf,
              height: Hf * 0.7,
              filter: `blur(${Math.max(10, Wf * 0.025)}px)`,
              opacity: 0.4 * allLit * t.venueFill,
            }}
          />
          <div className="absolute overflow-hidden" style={{ left: wx, top: wy, width: Wf, height: Hf, opacity: p > 0.775 ? 1 : 0 }}>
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
            <div className="ha-pixel-texture absolute inset-0" />
          </div>
        </div>

        {/* 4. drawing layer: wall cells, venue lines, cabinet, callouts */}
        <svg className="ha-drawing absolute inset-0 h-full w-full" aria-hidden>
          <Defs />

          {/* wall + venue line art, in world space */}
          <g transform={worldSvg} style={{ opacity: t.wallOn ? 1 : 0 }}>
            <g opacity={t.venueLine} className="ha-ln">
              <rect x={wx - 0.12 * k} y={wy - 0.12 * k} width={Wf + 0.24 * k} height={Hf + 0.24 * k} vectorEffect="non-scaling-stroke" />
              <line x1={-L.w} y1={floorY} x2={L.w * 2} y2={floorY} vectorEffect="non-scaling-stroke" />
              {Array.from({ length: 25 }, (_, i) => {
                const x0 = Cw[0] + (i - 12) * 0.9 * k
                return <line key={i} x1={x0} y1={floorY} x2={Cw[0] + (i - 12) * 0.9 * k * 5} y2={floorY + 4 * k} className="ha-ln--grid" vectorEffect="non-scaling-stroke" />
              })}
              {[-3.4, -2.6, 2.6, 3.4].map((m) => (
                <circle key={m} cx={Cw[0] + m * k} cy={wy - 0.42 * k} r={0.06 * k} vectorEffect="non-scaling-stroke" />
              ))}
              {/* height dimension: floor to top of wall */}
              <line x1={wx + Wf + 0.45 * k} y1={wy} x2={wx + Wf + 0.45 * k} y2={wy + Hf} vectorEffect="non-scaling-stroke" />
              <text x={wx + Wf + 0.55 * k} y={wy + Hf / 2} className="ha-dimtext" style={{ fontSize: 11 / ws }}>
                2.7 m
              </text>
              <line x1={wx} y1={wy + Hf + 0.4 * k} x2={wx + Wf} y2={wy + Hf + 0.4 * k} vectorEffect="non-scaling-stroke" />
              <text x={Cw[0]} y={wy + Hf + 0.36 * k} textAnchor="middle" className="ha-dimtext" style={{ fontSize: 11 / ws }}>
                4.8 m
              </text>
            </g>

            {cells.map(({ r, c, dn }) => {
              const x = wx + c * cellW
              const y = wy + r * cellH
              const isF = r === FOCUS.r && c === FOCUS.c
              const a = isF ? 1 : appear(dn)
              const l = litAt(dn)
              if (isF) {
                return (
                  <g key={`${r}-${c}`} opacity={1 - l} transform={`translate(${x} ${y}) scale(${cellW / CAB_W})`}>
                    <FaceDark />
                    <FaceLit />
                  </g>
                )
              }
              const op = a * (1 - l)
              if (op <= 0.001) return null
              return (
                <g key={`${r}-${c}`} opacity={op}>
                  <rect x={x} y={y} width={cellW} height={cellH} fill="#0e1c21" />
                  <rect x={x} y={y} width={cellW} height={cellH} className="ha-ln" vectorEffect="non-scaling-stroke" />
                  <path
                    d={`M${x + cellW * 0.42},${y + cellH / 2} L${x + cellW * 0.58},${y + cellH / 2} M${x + cellW / 2},${y + cellH * 0.38} L${x + cellW / 2},${y + cellH * 0.62}`}
                    className="ha-ln ha-ln--fine"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              )
            })}
            {/* red flash as each cabinet lights */}
            {cells.map(({ r, c, dn }) => {
              const f = bump(litAt(dn))
              if (f <= 0.01) return null
              return (
                <rect
                  key={`f-${r}-${c}`}
                  x={wx + c * cellW}
                  y={wy + r * cellH}
                  width={cellW}
                  height={cellH}
                  fill="#AF272F"
                  fillOpacity={f * 0.25}
                  stroke="#ff4d55"
                  strokeOpacity={f}
                  strokeWidth={1.4}
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
            {/* faint cabinet seams over the lit picture */}
            <g opacity={0.22 * range(p, 0.8, 0.9) * (1 - 0.6 * t.venueFill)}>
              {Array.from({ length: GRID - 1 }, (_, i) => (
                <g key={i}>
                  <line x1={wx + (i + 1) * cellW} y1={wy} x2={wx + (i + 1) * cellW} y2={wy + Hf} stroke="#000" vectorEffect="non-scaling-stroke" />
                  <line x1={wx} y1={wy + (i + 1) * cellH} x2={wx + Wf} y2={wy + (i + 1) * cellH} stroke="#000" vectorEffect="non-scaling-stroke" />
                </g>
              ))}
            </g>

            {/* people for scale (illustrative) */}
            {people.map((pp, i) => (
              <g key={i} transform={`translate(${pp.x} ${pp.y - pp.h}) scale(${pp.h})`}>
                <circle cx={0} cy={0.068} r={0.064} fill="#020303" opacity={t.venueFill} />
                <path d={PERSON} fill="#020303" opacity={t.venueFill} />
                <g opacity={t.venueLine} className="ha-ln">
                  <circle cx={0} cy={0.068} r={0.064} vectorEffect="non-scaling-stroke" />
                  <path d={PERSON} vectorEffect="non-scaling-stroke" />
                </g>
              </g>
            ))}
          </g>

          {/* the cabinet */}
          {!t.wallOn && (
            <g className="ha-cabinet">
              {faces.map(({ f, vis }) => {
                const m = planeMatrix(cam, b, f.origin, f.A, f.B)
                const lineOp = 1 - 0.82 * t.fill
                return (
                  <g key={f.key} transform={m}>
                    {vis && t.fill > 0 && !(frontFacing && (f.key.startsWith('hub') || f.key === 'back')) && <g opacity={t.fill}>{f.fill}</g>}
                    {lineOp > 0.01 && (!vis ? t.fill < 0.6 : true) && <g opacity={lineOp}>{f.line(!vis && f.key !== 'face')}</g>}
                  </g>
                )
              })}
            </g>
          )}

          {/* dimensions + pixel pitch magnifier */}
          {t.labels > 0.01 && (
            <g opacity={t.labels} className="ha-annot">
              {dims.map((dm) => (
                <g key={dm.label}>
                  <line x1={dm.A0[0]} y1={dm.A0[1]} x2={dm.A[0] + (dm.A[0] - dm.A0[0]) * 0.25} y2={dm.A[1] + (dm.A[1] - dm.A0[1]) * 0.25} className="ha-ln ha-ln--fine" />
                  <line x1={dm.B0[0]} y1={dm.B0[1]} x2={dm.B[0] + (dm.B[0] - dm.B0[0]) * 0.25} y2={dm.B[1] + (dm.B[1] - dm.B0[1]) * 0.25} className="ha-ln ha-ln--fine" />
                  <line x1={dm.A[0]} y1={dm.A[1]} x2={dm.B[0]} y2={dm.B[1]} className="ha-ln" markerStart="url(#ha-arrow)" markerEnd="url(#ha-arrow)" />
                  <g transform={`translate(${dm.mid[0]} ${dm.mid[1]}) rotate(${dm.ang})`}>
                    <rect x={-22} y={-8} width={44} height={14} fill="#0f2229" />
                    <text y={3} textAnchor="middle" className="ha-dimtext">
                      {dm.label}
                    </text>
                  </g>
                </g>
              ))}
              {!L.phone && (
                <g>
                  <line x1={pitchAnchor[0]} y1={pitchAnchor[1]} x2={pitchEnd[0]} y2={pitchEnd[1]} className="ha-ln ha-ln--fine" />
                  <circle cx={pitchAnchor[0]} cy={pitchAnchor[1]} r={3} className="ha-ln" />
                  <circle cx={pitchC[0]} cy={pitchC[1]} r={52} fill="#0b1c22" className="ha-ln" />
                  <g clipPath="url(#ha-mag)" transform={`translate(${pitchC[0]} ${pitchC[1]})`}>
                    {Array.from({ length: 36 }, (_, i) => {
                      const gx = (i % 6) - 2.5
                      const gy = Math.floor(i / 6) - 2.5
                      return <rect key={i} x={gx * 19 - 4} y={gy * 19 - 4} width={8} height={8} rx={1.5} fill={(i + Math.floor(i / 6)) % 3 === 0 ? '#ff6b72' : '#9be7f2'} opacity={0.8} />
                    })}
                    <line x1={-0.5 * 19} y1={30} x2={0.5 * 19} y2={30} className="ha-ln" markerStart="url(#ha-arrow)" markerEnd="url(#ha-arrow)" />
                  </g>
                  <text x={pitchC[0]} y={pitchC[1] + 70} textAnchor="middle" className="ha-labeltext">
                    PIXEL PITCH · 1.2 mm
                  </text>
                  <text x={pitchC[0]} y={pitchC[1] + 84} textAnchor="middle" className="ha-subtext">
                    DETAIL A · NOT TO SCALE
                  </text>
                </g>
              )}
            </g>
          )}

          {t.labels > 0.01 &&
            co.map((c) => (
              <g key={c.n} opacity={t.labels} className="ha-annot">
                <circle cx={c.a[0]} cy={c.a[1]} r={3} fill="#ff4d55" />
                <polyline points={`${c.a[0]},${c.a[1]} ${c.e[0]},${c.e[1]} ${c.e[0] + 22 * c.dir},${c.e[1]}`} className="ha-ln ha-ln--leader" />
                <g transform={`translate(${c.e[0] + 28 * c.dir} ${c.e[1]})`}>
                  <rect x={c.dir > 0 ? 0 : -22} y={-9} width={22} height={14} fill="#AF272F" />
                  <text x={c.dir > 0 ? 11 : -11} y={2} textAnchor="middle" className="ha-numtext">
                    {c.n}
                  </text>
                  <text x={c.dir > 0 ? 30 : -30} y={2} textAnchor={c.dir > 0 ? 'start' : 'end'} className="ha-labeltext">
                    {c.title.toUpperCase()}
                  </text>
                  {c.sub && (
                    <text x={c.dir > 0 ? 30 : -30} y={17} textAnchor={c.dir > 0 ? 'start' : 'end'} className="ha-subtext">
                      {c.sub}
                    </text>
                  )}
                </g>
              </g>
            ))}
        </svg>

        {/* 5. copy-side shade so text stays readable over the venue */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: t.venueFill,
            background: L.phone
              ? 'linear-gradient(180deg, rgba(3,5,6,.92) 0%, rgba(3,5,6,.6) 34%, rgba(3,5,6,0) 52%)'
              : `linear-gradient(${rtl ? 270 : 90}deg, rgba(3,5,6,.9) 0%, rgba(3,5,6,.55) 30%, rgba(3,5,6,0) 46%)`,
          }}
        />

        {/* 6. sheet frame + title block */}
        <SheetFrame opacity={t.sheet} phone={L.phone} title={sheetTitle} spec={sheetSpec} stage={stage} rtl={rtl} />

        {/* 7. copy */}
        <div
          dir={rtl ? 'rtl' : 'ltr'}
          className={`ha-copy absolute z-10 ${L.phone ? 'inset-x-5 top-[84px]' : 'top-1/2 -translate-y-1/2'}`}
          style={L.phone ? undefined : { [rtl ? 'right' : 'left']: 'max(5vw, 32px)', width: 'min(33vw, 520px)' }}
        >
          <div className="grid">
            {copy.stages.map((s, i) => {
              const o = t.stage[i]
              return (
                <div
                  key={i}
                  className="[grid-area:1/1]"
                  style={{ opacity: o, transform: `translateY(${(1 - o) * (i === 0 ? -14 : 14)}px)`, pointerEvents: o > 0.5 ? 'auto' : 'none' }}
                  aria-hidden={o < 0.5}
                >
                  <p className="ha-eyebrow">{s.eyebrow}</p>
                  <h1 className={`ha-h1 ${rtl ? 'ha-h1--ar' : ''}`}>{s.title}</h1>
                  <p className="ha-body">{s.body}</p>
                </div>
              )
            })}
          </div>
          <div
            className="mt-7 flex flex-wrap gap-3"
            style={{ opacity: t.ctas, transform: `translateY(${(1 - t.ctas) * 12}px)`, pointerEvents: t.ctas > 0.5 ? 'auto' : 'none' }}
          >
            <a href="#contact" className="ha-btn ha-btn--red">
              {copy.ctaPrimary}
              <span aria-hidden>{rtl ? '←' : '→'}</span>
            </a>
            <a href="#products" className="ha-btn ha-btn--ghost">
              {copy.ctaSecondary}
            </a>
          </div>
        </div>

        {/* spec tags on the finished wall */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: t.tags }} aria-hidden={t.tags < 0.5}>
          <div className="ha-tag absolute" style={{ left: finalWall.x, top: finalWall.y - 30 }}>
            <span className="ha-tag__dot" /> Planar DirectLight Pro · MicroLED
          </div>
          {!L.phone && (
            <div className="ha-tag absolute" style={{ left: finalWall.x + finalWall.w, top: finalWall.y + finalWall.h + 10, transform: 'translateX(-100%)' }}>
              {GRID} × {GRID} cabinets · 16:9
            </div>
          )}
          <div className="ha-note absolute bottom-4" style={{ [rtl ? 'left' : 'right']: 20 }}>
            Venue and people illustrative · video from leyardme.sa
          </div>
        </div>

        {/* progress steps */}
        <Steps p={p} labels={copy.steps} phone={L.phone} rtl={rtl} hide={t.ctas} />

        {/* scroll hint */}
        {!reduced && (
          <div className="ha-scrollhint absolute bottom-6 left-1/2 -translate-x-1/2" style={{ opacity: 1 - range(p, 0, 0.05) }}>
            <span>{copy.scroll}</span>
            <i />
          </div>
        )}
      </div>
    </section>
  )
}

function Steps({ p, labels, phone, rtl, hide }: { p: number; labels: readonly string[]; phone: boolean; rtl: boolean; hide: number }) {
  if (phone) return null
  const marks = [0, 0.3, 0.68]
  return (
    <div
      dir={rtl ? 'rtl' : 'ltr'}
      className="ha-steps absolute bottom-10"
      style={{ [rtl ? 'right' : 'left']: 'max(5vw, 32px)', opacity: 1 - hide * 0.6 }}
    >
      {labels.map((l, i) => {
        const active = p >= marks[i] - 0.001 && (i === 2 || p < marks[i + 1])
        const done = i < 2 && p >= marks[i + 1]
        return (
          <div key={l} className={`ha-step ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}`}>
            <span className="ha-step__n">0{i + 1}</span>
            <span>{l}</span>
          </div>
        )
      })}
      <div className="ha-steps__bar">
        <i style={{ transform: `scaleX(${clamp(p)})`, transformOrigin: rtl ? 'right' : 'left' }} />
      </div>
    </div>
  )
}

function SheetFrame({ opacity, phone, title, spec, stage, rtl }: { opacity: number; phone: boolean; title: string; spec: string; stage: number; rtl: boolean }) {
  if (opacity <= 0.01) return null
  const zones = ['A', 'B', 'C', 'D']
  return (
    <div className="pointer-events-none absolute inset-0" style={{ opacity }} aria-hidden>
      <div className="ha-sheet absolute inset-3 md:inset-5">
        {!phone && (
          <>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <span key={`t${n}`} className="ha-zone" style={{ left: `${(n - 0.5) * (100 / 6)}%`, bottom: 2 }}>
                {n}
              </span>
            ))}
            {zones.map((z, i) => (
              <span key={z} className="ha-zone" style={{ top: `${(i + 0.5) * 25}%`, right: 4 }}>
                {z}
              </span>
            ))}
          </>
        )}
      </div>
      <div className={`ha-titleblock absolute ${phone ? 'hidden' : rtl ? 'bottom-5 left-5' : 'bottom-5 right-5'}`}>
        <div className="ha-tb-row ha-tb-row--head">
          <span>LEYARD MIDDLE EAST</span>
          <span>DWG 00{stage + 1}</span>
        </div>
        <div className="ha-tb-row">
          <span>PLANAR DIRECTLIGHT PRO</span>
          <span>SHEET {stage + 1}/3</span>
        </div>
        <div className="ha-tb-row">
          <span>{title}</span>
          <span>NTS</span>
        </div>
        {!phone && (
          <>
            <div className="ha-tb-row">
              <span>{spec}</span>
              <span>RIYADH · KSA</span>
            </div>
            <div className="ha-tb-row ha-tb-row--note">
              <span>Traced from product photography. Dimensions nominal, part names to confirm.</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Defs() {
  return (
    <defs>
      <linearGradient id="ha-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#68737a" />
        <stop offset="0.45" stopColor="#40494e" />
        <stop offset="0.7" stopColor="#30373b" />
        <stop offset="1" stopColor="#555f65" />
      </linearGradient>
      <linearGradient id="ha-sheen" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
        <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.8" stopColor="#fff" stopOpacity="0.07" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="ha-recess" cx="0.5" cy="0.5" r="0.6">
        <stop offset="0" stopColor="#0c0f10" />
        <stop offset="1" stopColor="#272e31" />
      </radialGradient>
      <linearGradient id="ha-hub" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4a5459" />
        <stop offset="1" stopColor="#1b2023" />
      </linearGradient>
      <linearGradient id="ha-top" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#7d888e" />
        <stop offset="0.5" stopColor="#5a646a" />
        <stop offset="1" stopColor="#6d777d" />
      </linearGradient>
      <linearGradient id="ha-side" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3b4347" />
        <stop offset="1" stopColor="#22282b" />
      </linearGradient>
      <radialGradient id="ha-lit" cx="0.5" cy="0.45" r="0.75">
        <stop offset="0" stopColor="#e23a43" />
        <stop offset="0.55" stopColor="#AF272F" />
        <stop offset="1" stopColor="#5e0f15" />
      </radialGradient>
      <linearGradient id="ha-face-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.08" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <pattern id="ha-pixels-dark" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.1" fill="#20282c" />
      </pattern>
      <pattern id="ha-pixels-lit" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0,0 H5 M0,0 V5" stroke="#000" strokeOpacity="0.3" strokeWidth="1.2" />
      </pattern>
      <marker id="ha-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,1 L10,5 L0,9 z" fill="#9be7f2" />
      </marker>
      <clipPath id="ha-mag">
        <circle cx="0" cy="0" r="51" />
      </clipPath>
    </defs>
  )
}
