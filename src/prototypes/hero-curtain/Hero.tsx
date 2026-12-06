import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { copy, type Lang } from './copy'

/*
 * Approach D, "The Curtain", as a staircase of LED cabinets.
 * The cabinets (16:9, like Leyard TVF cabinets) start at the top-right corner
 * and step down unevenly toward the middle, with some missing, like an
 * unfinished staircase. Layers:
 *   1. paper
 *   2. flat grey, clipped below the stepped curtain line
 *   3. the line drawing of every cabinet (always on top of the backgrounds)
 *   4. the client's intro video spanning the whole staircase, clipped to the
 *      cabinets that have turned on
 * A cabinet turns on once the line has passed most of it: its drawing slips
 * up and away and its slice of the picture shows.
 */

// Rows top to bottom, written left to right; the rightmost column touches the edge.
const PATTERN = ['#######', '##.####', '..#####', '...#.##', '...####', '.....##', '....#.#', '......#']
const COLS = PATTERN[0].length
const ROWS = PATTERN.length
const GAP = 4
const TILE_MS = 320

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.7 + t * 0.3
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

type Cell = { x: number; y: number; w: number; h: number; r: number; c: number }
type Layout = { cells: Cell[]; box: { x: number; y: number; w: number; h: number }; W: number; H: number }

function useMedia(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

/** Flat from the near edge, a soft step down past the middle, flat to the far edge. */
function geometry(W: number, H: number, mobile: boolean) {
  const xs = W * (mobile ? 0.5 : 0.57)
  const sw = mobile ? Math.max(90, W * 0.22) : Math.min(260, Math.max(150, W * 0.13))
  const D = mobile ? Math.max(40, H * 0.06) : Math.min(120, Math.max(60, H * 0.1))
  return { xs, sw, D }
}

function layoutFor(W: number, H: number, mobile: boolean, rtl: boolean): Layout {
  // Desktop: the staircase spans from the right edge to about the middle,
  // starting under the header. Phone: it sits in the lower part of the screen.
  const top = mobile ? Math.max(470, H * 0.56) : 84
  const spanW = mobile ? W * 0.94 : W * 0.53
  const spanH = mobile ? H - top - 24 : H * 0.78 - top
  const cw = Math.min((spanW - GAP * (COLS - 1)) / COLS, ((spanH - GAP * (ROWS - 1)) / ROWS) * (16 / 9))
  const chh = (cw * 9) / 16
  const cells: Cell[] = []
  PATTERN.forEach((row, r) =>
    row.split('').forEach((mark, c) => {
      if (mark !== '#') return
      const fromRight = COLS - 1 - c
      const xr = W - (fromRight + 1) * cw - fromRight * GAP
      cells.push({ x: rtl ? W - xr - cw : xr, y: top + r * (chh + GAP), w: cw, h: chh, r, c })
    }),
  )
  const bw = COLS * cw + (COLS - 1) * GAP
  const bh = ROWS * chh + (ROWS - 1) * GAP
  return { cells, box: { x: rtl ? 0 : W - bw, y: top, w: bw, h: bh }, W, H }
}

/**
 * The intro video is 16:9 with black letterbox bands baked in (picture is about
 * 70% of its height). Size it so the picture itself covers the staircase.
 */
function videoBox(b: Layout['box']) {
  const PICTURE = 0.7
  const h = Math.max(b.h / PICTURE, (b.w * 9) / 16)
  const w = (h * 16) / 9
  return { left: b.x + (b.w - w) / 2, top: b.y + (b.h - h) / 2, width: w, height: h }
}

export default function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const rtl = lang === 'ar'
  const mobile = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const greyRef = useRef<HTMLDivElement>(null)
  const videoWrapRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const lineSvgRef = useRef<SVGSVGElement>(null)

  const [layout, setLayout] = useState<Layout | null>(null)
  const [step, setStep] = useState(reduced ? 2 : 0)

  // Measure and lay out the staircase.
  useLayoutEffect(() => {
    const sticky = stickyRef.current
    if (!sticky) return
    const measure = () => setLayout(layoutFor(sticky.clientWidth, sticky.clientHeight, mobile, rtl))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(sticky)
    return () => ro.disconnect()
  }, [mobile, rtl])

  // Scroll: curtain + cabinets.
  useLayoutEffect(() => {
    const section = sectionRef.current
    const grey = greyRef.current
    const vwrap = videoWrapRef.current
    if (!section || !grey || !vwrap || !layout) return
    const { cells, W, H } = layout
    const rev = new Float32Array(cells.length).fill(reduced ? 1 : 0)
    let raf = 0
    let prev = 0

    const tick = (now: number) => {
      raf = 0
      const dt = prev ? Math.min(64, now - prev) : 16
      prev = now
      const rect = section.getBoundingClientRect()
      const p = reduced ? 1 : clamp(-rect.top / Math.max(1, rect.height - H))

      const { xs, sw, D } = geometry(W, H, mobile)
      const start = H - (mobile ? 18 : 28)
      const end = mobile ? layout.box.y - 24 : -6
      const yR = start + (end - start) * ease(clamp((p - 0.02) / 0.86))
      const yL = yR - D
      const X = (x: number) => (rtl ? W - x : x)
      const k = sw / 2
      const edge = `M ${X(-4)} ${yL} L ${X(xs)} ${yL} C ${X(xs + k)} ${yL} ${X(xs + sw - k)} ${yR} ${X(xs + sw)} ${yR} L ${X(W + 4)} ${yR}`
      grey.style.clipPath = p >= 0.995 ? 'none' : `path('${edge} L ${X(W + 4)} ${H + 4} L ${X(-4)} ${H + 4} Z')`
      lineRef.current?.setAttribute('d', edge)
      if (lineSvgRef.current) lineSvgRef.current.style.opacity = p > 0.92 ? '0' : '1'

      const yAt = (x: number) => {
        const u = rtl ? W - x : x
        if (u <= xs) return yL
        if (u >= xs + sw) return yR
        const s = (u - xs) / sw
        return yL + D * s * s * (3 - 2 * s)
      }

      let d = ''
      let moving = false
      cells.forEach((cell, i) => {
        const target = yAt(cell.x + cell.w / 2) < cell.y + cell.h * 0.3 ? 1 : 0
        if (rev[i] !== target) {
          const a = dt / TILE_MS
          rev[i] = target > rev[i] ? Math.min(1, rev[i] + a) : Math.max(0, rev[i] - a)
          moving = true
        }
        const on = easeOut(rev[i])
        if (on > 0.001) {
          // the picture rises into the cabinet from the bottom; the drawing slips up
          const y0 = cell.y + cell.h * (1 - on)
          d += `M ${cell.x} ${y0} H ${cell.x + cell.w} V ${cell.y + cell.h} H ${cell.x} Z `
        }
      })
      vwrap.style.clipPath = d ? `path('${d}')` : 'inset(100% 0 0 0)'
      setStep(p < 0.12 ? 0 : p < 0.86 ? 1 : 2)
      if (moving) req()
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    req()
    window.addEventListener('scroll', req, { passive: true })
    return () => {
      window.removeEventListener('scroll', req)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [layout, mobile, rtl, reduced])

  const drawing = useMemo(() => {
    if (!layout) return null
    const { cells } = layout
    // draw in from the top-right corner outward
    const far = (c: Cell) => (rtl ? c.c : COLS - 1 - c.c) + c.r
    const first = cells[cells.length - 1] // the last step of the stairs
    return (
      <svg className="hc-sk pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {cells.map((c) => (
          <g key={`${c.r}-${c.c}`}>
            <rect x={c.x + 0.5} y={c.y + 0.5} width={c.w - 1} height={c.h - 1} pathLength={1} className="hc-draw hc-cab" style={{ ['--d' as string]: `${far(c) * 0.07}s` }} />
            <rect
              x={c.x + c.w * 0.06}
              y={c.y + c.h * 0.1}
              width={c.w * 0.88}
              height={c.h * 0.8}
              pathLength={1}
              className="hc-draw hc-cab-in"
              style={{ ['--d' as string]: `${far(c) * 0.07 + 0.25}s` }}
            />
          </g>
        ))}
        {/* one dimension, under the last cabinet of the stairs */}
        {!mobile && first && (
          <g className="hc-fade" style={{ ['--d' as string]: '1.4s' }}>
            <line x1={first.x} y1={first.y + first.h + 14} x2={first.x + first.w} y2={first.y + first.h + 14} className="hc-cab-in" />
            <line x1={first.x} y1={first.y + first.h + 9} x2={first.x} y2={first.y + first.h + 19} className="hc-cab-in" />
            <line x1={first.x + first.w} y1={first.y + first.h + 9} x2={first.x + first.w} y2={first.y + first.h + 19} className="hc-cab-in" />
            <text x={first.x + first.w / 2} y={first.y + first.h + 34} textAnchor="middle" className="hc-cab-t">
              1 cabinet · 16:9
            </text>
          </g>
        )}
      </svg>
    )
  }, [layout, mobile, rtl])

  const side = rtl ? 'right-[max(24px,5vw)]' : 'left-[max(24px,5vw)]'
  const band = 'calc(28px + clamp(60px, 10svh, 120px))'

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? '100svh' : mobile ? '230svh' : '280svh' }}
      aria-label="A staircase of Leyard LED cabinets, from drawing to lit"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[var(--hc-paper)] text-[var(--hc-navy)]">
        {/* 2. grey below the curtain */}
        <div ref={greyRef} className="absolute inset-0 bg-[var(--hc-grey)]" style={{ clipPath: 'inset(100% 0 0 0)' }} />

        {/* 3. the drawing */}
        {drawing}

        {/* 4. the picture, in the cabinets that are on */}
        <div ref={videoWrapRef} className="absolute inset-0" style={{ clipPath: 'inset(100% 0 0 0)' }}>
          {layout && (
            <video
              className="absolute max-w-none object-cover"
              style={videoBox(layout.box)}
              src="/shared/leyardme/intro-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          )}
        </div>

        {/* the curtain line: flat red */}
        <svg ref={lineSvgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path ref={lineRef} fill="none" stroke="var(--hc-red)" strokeWidth="2" />
        </svg>

        {/* ---------- Copy ---------- */}
        <div dir={rtl ? 'rtl' : 'ltr'} className={rtl ? 'hc-ar' : ''}>
          {mobile ? (
            <div className="absolute inset-x-5 top-[88px] z-10">
              <h1>
                <span className="block text-[19px] font-medium">{t.h1Small}</span>
                <span className={`block text-[54px] font-bold leading-[0.95] ${rtl ? '' : 'hc-display'}`}>{t.h1Big}</span>
              </h1>
              <p className="mt-4 max-w-[36ch] text-[14px] leading-relaxed opacity-80">{t.lede}</p>
              <div className="mt-5 flex items-center gap-5">
                <a href="#contact" className="rounded-[2px] bg-[var(--hc-red)] px-4 py-3 text-[14px] font-semibold text-white">
                  {t.cta}
                </a>
                <a href="#products" className="text-[14px] font-semibold underline decoration-1 underline-offset-4">
                  {t.links[2][0]}
                </a>
              </div>
              <Caption t={t} step={step} mobile />
            </div>
          ) : (
            <>
              <div className={`absolute z-10 ${side} top-[max(116px,15svh)] w-[min(34vw,460px)]`}>
                <p className="text-[18px] leading-[1.55]">{t.lede}</p>
                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 rounded-[2px] bg-[var(--hc-red)] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#93212a]"
                >
                  {t.cta}
                  <span aria-hidden className={rtl ? 'rotate-180' : ''}>
                    →
                  </span>
                </a>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
                  {t.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="underline decoration-[var(--hc-navy)]/30 decoration-1 underline-offset-[5px] transition-colors hover:decoration-[var(--hc-red)]">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                <Caption t={t} step={step} />
              </div>

              {/* the headline rests on the curtain line */}
              <h1 className={`absolute z-10 ${side}`} style={{ bottom: `calc(${band} + 18px)` }}>
                <span className="block text-[clamp(22px,2.1vw,32px)] font-medium">{t.h1Small}</span>
                <span
                  className={`-mb-[0.12em] block font-bold leading-[0.9] ${rtl ? 'text-[clamp(64px,7vw,120px)]' : 'hc-display text-[clamp(64px,min(7vw,15svh),124px)]'}`}
                >
                  {t.h1Big}
                </span>
              </h1>

              {/* facts from the brief, in the band under the line */}
              <dl
                className={`absolute bottom-0 z-10 ${side} flex items-center`}
                style={{ height: band, width: rtl ? 'calc(43vw - max(24px,5vw) - 24px)' : 'calc(57vw - max(24px,5vw) - 24px)' }}
              >
                {t.facts.map(([k, v], i) => (
                  <div key={k} className={`min-w-0 flex-1 px-4 first:ps-0 ${i ? 'border-s border-[var(--hc-navy)]/20' : ''}`}>
                    <dt className="text-[14px] font-semibold leading-tight xl:text-[15px]">{k}</dt>
                    <dd className="mt-1 text-[12px] leading-snug opacity-70">{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Caption({ t, step, mobile }: { t: (typeof copy)[Lang]; step: number; mobile?: boolean }) {
  return (
    <div className={`${mobile ? 'mt-6' : 'mt-12'} border-t border-[var(--hc-navy)]/20 pt-4`}>
      <div className={`${mobile ? 'text-[16px]' : 'text-[22px]'} font-semibold`}>{t.product.name}</div>
      <p className={`mt-1 ${mobile ? 'text-[13px]' : 'text-[15px]'} opacity-75`}>{t.product.spec}</p>
      <p key={step} className={`hc-fade mt-3 ${mobile ? 'text-[13px]' : 'text-[14px]'} opacity-60`} style={{ ['--d' as string]: '0s' }} aria-live="polite">
        {t.stages[step]}
      </p>
    </div>
  )
}
