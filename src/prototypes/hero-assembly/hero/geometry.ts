// Orthographic projection helpers for the exploded cabinet drawing.
//
// The cabinet is modelled from public/shared/leyardme/Planar-DirectLight-Pro-Series.webp
// (the 16:9 cabinet on the left of that photo). Units are millimetres.
// Local axes: u to the right, v down, w toward the viewer (out of the LED face).

export const CAB_W = 600
export const CAB_H = 337.5
export const CAB_D = 48 // housing depth, read from the photo's proportions (not a spec)
export const HUB_D = 26 // how far the rear hub stands proud of the back plate

export type Vec2 = [number, number]
export type Vec3 = [number, number, number]

export type Camera = {
  yaw: number // radians, rotation around the vertical axis
  pitch: number // radians, negative looks from above
  scale: number // px per mm
  cx: number // screen x of the cabinet centre
  cy: number
}

export type Basis = { U: Vec2; V: Vec2; W: Vec2; zU: number; zV: number; zW: number }

export function basis(cam: Camera): Basis {
  const ct = Math.cos(cam.yaw)
  const st = Math.sin(cam.yaw)
  const cp = Math.cos(cam.pitch)
  const sp = Math.sin(cam.pitch)
  return {
    U: [ct, st * sp],
    V: [0, cp],
    W: [st, -ct * sp],
    zU: -st * cp,
    zV: sp,
    zW: ct * cp,
  }
}

const CENTER: Vec3 = [CAB_W / 2, CAB_H / 2, CAB_D / 2]

export function project(cam: Camera, b: Basis, p: Vec3): Vec2 {
  const x = p[0] - CENTER[0]
  const y = p[1] - CENTER[1]
  const z = p[2] - CENTER[2]
  return [
    cam.cx + cam.scale * (b.U[0] * x + b.V[0] * y + b.W[0] * z),
    cam.cy + cam.scale * (b.U[1] * x + b.V[1] * y + b.W[1] * z),
  ]
}

export function depth(b: Basis, p: Vec3): number {
  return b.zU * (p[0] - CENTER[0]) + b.zV * (p[1] - CENTER[1]) + b.zW * (p[2] - CENTER[2])
}

type Axis = 'u' | 'v' | 'w'
const axisVec = (b: Basis, a: Axis): Vec2 => (a === 'u' ? b.U : a === 'v' ? b.V : b.W)
const axisZ = (b: Basis, a: Axis): number => (a === 'u' ? b.zU : a === 'v' ? b.zV : b.zW)

/** SVG matrix() that maps a plane's 2D drawing coords (a along axis A, b along axis B) to screen. */
export function planeMatrix(cam: Camera, b: Basis, origin: Vec3, A: Axis, B: Axis): string {
  const o = project(cam, b, origin)
  const a = axisVec(b, A)
  const bb = axisVec(b, B)
  const s = cam.scale
  return `matrix(${a[0] * s} ${a[1] * s} ${bb[0] * s} ${bb[1] * s} ${o[0]} ${o[1]})`
}

/** Depth of a face normal (positive = faces the viewer). */
export function normalZ(b: Basis, axis: Axis, sign: 1 | -1): number {
  return axisZ(b, axis) * sign
}

// ---------- easing & ranges ----------

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeIn = (t: number) => t * t * t
export const smooth = (t: number) => t * t * (3 - 2 * t)
/** 0 → 1 → 0 bump over t in [0,1] */
export const bump = (t: number) => (t <= 0 || t >= 1 ? 0 : Math.sin(Math.PI * t))
