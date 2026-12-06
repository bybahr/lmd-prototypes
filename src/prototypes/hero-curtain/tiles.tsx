/*
 * The four tiles. Each tile shows a crop of a real product photo from
 * public/shared/leyardme/, and its line drawing is traced over that same photo:
 * every coordinate below is a pixel position in the source image, and the SVG
 * viewBox equals the tile's crop, so drawing and photo line up exactly.
 */
import type { ReactNode } from 'react'

const dl = (d: number) => ({ ['--d' as string]: `${d}s` })

function R({ x, y, w, h, d = 0, thin = false }: { x: number; y: number; w: number; h: number; d?: number; thin?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} pathLength={1} className={`hc-draw ${thin ? 'thin' : 'line'}`} style={dl(d)} />
}
function P({ p, d = 0, thin = false, dash = false }: { p: string; d?: number; thin?: boolean; dash?: boolean }) {
  // dashed construction lines fade in; solid lines draw themselves
  if (dash) return <path d={p} className="hc-fade dash" style={dl(d)} />
  return <path d={p} pathLength={1} className={`hc-draw ${thin ? 'thin' : 'line'}`} style={dl(d)} />
}
function T({ x, y, size, children, d = 1.2, anchor = 'middle', rotate = 0 }: { x: number; y: number; size: number; children: ReactNode; d?: number; anchor?: 'start' | 'middle' | 'end'; rotate?: number }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      className="hc-fade"
      style={dl(d)}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  )
}

export type Crop = { x: number; y: number; w: number; h: number }

export function TileSketch({ crop, delay, children }: { crop: Crop; delay: number; children: (d: number) => ReactNode }) {
  return (
    <svg viewBox={`${crop.x} ${crop.y} ${crop.w} ${crop.h}`} className="hc-sk absolute inset-0 h-full w-full" aria-hidden>
      {children(delay)}
    </svg>
  )
}

/* ---------- Leyard M135 · product-m135.webp (700x500) ---------- */
function M135Sketch(o: number) {
  const M = (x: number) => 678 - x // stand is symmetric about x = 339
  const half = (
    <>
      <P p="M210,430 L128,441 L124,445 L124,452 L132,452 L210,439" d={o + 0.7} />
      <P p="M207,428 L162,421 L148,422 L148,430 L160,430 L205,433" d={o + 0.75} />
      <R x={127} y={452} w={14} h={7} d={o + 0.9} />
      <circle cx={134} cy={462} r={3.6} pathLength={1} className="hc-draw line" style={dl(o + 0.95)} />
      <P p="M255,439 L265,439 L265,449 L260,453 L255,449 Z" d={o + 0.9} />
    </>
  )
  return (
    <>
      <R x={85} y={34} w={507} h={286} d={o} />
      <P p="M86,319 L591,35" d={o + 0.8} dash />
      <T x={338.5} y={168} size={17} rotate={-29.4} d={o + 1.2}>
        135″
      </T>
      <R x={85} y={320} w={507} h={19} d={o + 0.3} />
      {[325, 328.5, 331.5, 334.5].map((y, i) => (
        <P key={y} p={`M87,${y} L590,${y}`} d={o + 0.4 + i * 0.05} thin />
      ))}
      <R x={212} y={339} w={254} h={5} d={o + 0.45} />
      <R x={213} y={344} w={15} h={78} d={o + 0.5} />
      <R x={450} y={344} w={15} h={78} d={o + 0.5} />
      <R x={207} y={421} w={27} h={9} d={o + 0.65} />
      <R x={444} y={421} w={27} h={9} d={o + 0.65} />
      <R x={205} y={430} w={268} h={8} d={o + 0.65} />
      {half}
      <g transform={`translate(${M(0)} 0) scale(-1 1)`}>{half}</g>
      <P p="M70,466 L608,466" d={o + 1} thin />
    </>
  )
}

/* ---------- Leyard TVF · product-tvf.webp (700x500): rear of one cabinet, front panel ahead ---------- */
function TVFSketch(o: number) {
  return (
    <>
      {/* rear cabinet, visible above and right of the front panel */}
      <P p="M157,125 L157,64 Q157,60 161,60 L370,60 L370,47 L415,47 L415,60 L621,60 Q625,60 625,64 L625,334 Q625,338 621,338 L541,338" d={o} />
      <R x={157} y={60} w={33} h={35} d={o + 0.4} thin />
      <P p="M157,60 L190,95 M190,60 L157,95" d={o + 0.5} thin />
      <R x={592} y={60} w={33} h={35} d={o + 0.4} thin />
      <P p="M592,60 L625,95 M625,60 L592,95" d={o + 0.5} thin />
      <R x={590} y={304} w={35} h={34} d={o + 0.4} thin />
      <P p="M590,338 L607,304 L625,338" d={o + 0.5} thin />
      <P p="M222,68 Q393,172 563,68" d={o + 0.3} thin />
      <P p="M580,108 Q540,207 572,306" d={o + 0.35} thin />
      <P p="M604,100 L604,304" d={o + 0.35} thin />
      <R x={372} y={78} w={41} h={33} d={o + 0.45} />
      <P p="M566,154 Q556,200 566,245 L571,245 Q561,200 571,154 Z" d={o + 0.55} thin />
      <R x={285} y={113} w={43} h={12} d={o + 0.5} thin />
      {/* front LED panel */}
      <R x={72} y={125} w={469} h={280} d={o + 0.15} />
      <P p="M72,405 L541,125" d={o + 0.8} dash />
    </>
  )
}

/* ---------- Leyard MGP Complete · product-mgp-complete.webp (700x500): the four sizes, person for scale ---------- */
const MGP = [
  { x: 66, top: 208, r: 244, s: '108″' },
  { x: 123, top: 181, r: 350, s: '136″' },
  { x: 237, top: 160, r: 501, s: '163″' },
  { x: 333, top: 112, r: 682, s: '217″' },
]
const PERSON =
  'M32,388.5 L28,388.5 L25.5,385 L27.5,370 L25.5,363 L26.5,341 L23.5,318 L25.5,292 L19.5,279 L19.5,271 L22.5,267 L26.5,247 L31,243.5 L36,243.5 L41.5,251 L41.5,266 L46.5,269 L57.5,284 L57.5,289 L48.5,295 L51.5,306 L49.5,308 L49.5,325 L47.5,336 L43.5,342 L43.5,355 L40.5,369 L40.5,373 L47.5,384 L43,385.5 L34.5,379 L33.5,374 L35.5,369 L35.5,361 L34,358.5 L31.5,366 Z'
function MGPSketch(o: number) {
  const B = 307
  return (
    <>
      {MGP.slice()
        .reverse()
        .map((m, i) => {
          // each screen is partly hidden by the smaller one in front of it
          const front = MGP[MGP.indexOf(m) - 1]
          const path = front
            ? `M${m.x},${front.top} L${m.x},${m.top} L${m.r},${m.top} L${m.r},${B} L${front.r},${B}`
            : `M${m.x},${B} L${m.x},${m.top} L${m.r},${m.top} L${m.r},${B} Z`
          return <P key={m.s} p={path} d={o + i * 0.15} />
        })}
      {MGP.map((m, i) => {
        const ang = (Math.atan2(m.top - B, m.r - m.x) * 180) / Math.PI
        return (
          <g key={m.s}>
            <P p={`M${m.x + 6},${B - 4} L${m.r - 6},${m.top + 4}`} d={o + 0.7 + i * 0.1} dash />
            <T x={m.r - 46} y={m.top + 34} size={16} rotate={ang} d={o + 1.1 + i * 0.1}>
              {m.s}
            </T>
          </g>
        )
      })}
      <P p={PERSON} d={o + 0.6} />
      <P p="M14,389 L690,389" d={o + 0.9} thin />
    </>
  )
}

/* ---------- Planar Clarity Matrix G3 · clarity-matrix-g3-414x276-1-2.webp (414x276): 3x3 LCD wall + controller ---------- */
// Wall corners measured from the photo; the seams come from the perspective
// transform of those corners and match the visible seams (x ~ 155 and ~251).
const CM = {
  tl: [31, 11.5],
  tr: [326.5, 55],
  br: [326, 229],
  bl: [30, 264],
}
const SEAMS_V = ['M155.2,29.8 L154.5,249.3', 'M250.8,43.9 L250.2,238']
const SEAMS_H = ['M30.7,95.6 L326.3,113', 'M30.3,179.8 L326.2,171']
function ClaritySketch(o: number) {
  const q = `M${CM.tl} L${CM.tr} L${CM.br} L${CM.bl} Z`
  return (
    <>
      <P p={q} d={o} />
      {[...SEAMS_V, ...SEAMS_H].map((s, i) => (
        <P key={s} p={s} d={o + 0.35 + i * 0.08} thin />
      ))}
      {/* depth of the panel edge on the near (left) side */}
      <P p="M31,11.5 L35,12 L34,264.5 L30,264" d={o + 0.5} thin />
      {/* video wall controller */}
      <P p="M283.5,229 L375,224.5 L387.5,229 L386,249.5 L284,249.5 L281.5,248 L281.5,230 Z" d={o + 0.6} />
      <P p="M283.5,229 L386,229" d={o + 0.8} thin />
      <P p="M292,240 L372,240" d={o + 0.85} thin />
    </>
  )
}

export type Tile = {
  id: string
  src: string
  photo: { w: number; h: number }
  crop: Crop
  /** layout in the composition, in % of its width/height */
  at: { l: number; t: number; w: number; h: number }
  screen?: Crop // where the intro video goes (photo px)
  sketch: (o: number) => ReactNode
  delay: number
}

// Composition: 100 x 73 units. Left column M135 over MGP; right column, set lower, TVF over Clarity.
// Tile heights follow each crop's aspect ratio, so photos are never distorted.
const U = { w: 100, h: 73 }
const place = (l: number, t: number, w: number, c: Crop) => {
  const h = (w * c.h) / c.w
  return { l: (l / U.w) * 100, t: (t / U.h) * 100, w: (w / U.w) * 100, h: (h / U.h) * 100 }
}

export const COMPOSITION_ASPECT = U.w / U.h

export const TILES: Tile[] = [
  {
    id: 'm135',
    src: '/shared/leyardme/product-m135.webp',
    photo: { w: 700, h: 500 },
    crop: { x: 60, y: 14, w: 560, h: 460 },
    at: place(0, 0, 56, { x: 60, y: 14, w: 560, h: 460 }),
    screen: { x: 86, y: 35, w: 506, h: 284 },
    sketch: M135Sketch,
    delay: 0,
  },
  {
    id: 'mgp',
    src: '/shared/leyardme/product-mgp-complete.webp',
    photo: { w: 700, h: 500 },
    crop: { x: 6, y: 96, w: 690, h: 306 },
    at: place(0, 48, 56, { x: 6, y: 96, w: 690, h: 306 }),
    sketch: MGPSketch,
    delay: 0.5,
  },
  {
    id: 'tvf',
    src: '/shared/leyardme/product-tvf.webp',
    photo: { w: 700, h: 500 },
    crop: { x: 46, y: 24, w: 608, h: 400 },
    at: place(58, 12, 42, { x: 46, y: 24, w: 608, h: 400 }),
    sketch: TVFSketch,
    delay: 0.25,
  },
  {
    id: 'clarity',
    src: '/shared/leyardme/clarity-matrix-g3-414x276-1-2.webp',
    photo: { w: 414, h: 276 },
    crop: { x: 14, y: 0, w: 390, h: 276 },
    at: place(58, 41.6, 42, { x: 14, y: 0, w: 390, h: 276 }),
    sketch: ClaritySketch,
    delay: 0.75,
  },
]

/** Position a photo-space box inside a tile, as % of the tile. */
export function inTile(crop: Crop, b: Crop) {
  return {
    left: `${((b.x - crop.x) / crop.w) * 100}%`,
    top: `${((b.y - crop.y) / crop.h) * 100}%`,
    width: `${(b.w / crop.w) * 100}%`,
    height: `${(b.h / crop.h) * 100}%`,
  }
}
