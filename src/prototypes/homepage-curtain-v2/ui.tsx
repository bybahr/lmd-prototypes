import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'

export const img = (f: string) => `/shared/leyardme/${f}`
export const photo = (f: string) => `/homepage-curtain-v2/photos/${f}.jpg`

export function useMedia(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

export const useReduced = () => useMedia('(prefers-reduced-motion: reduce)')

/** Adds `is-in` once the element enters the viewport. */
export function useInView<T extends Element>(opts: { once?: boolean; margin?: string } = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  const { once = true, margin = '0px 0px -12% 0px' } = opts
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) setInView(false)
      },
      { rootMargin: margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once, margin])
  return [ref, inView] as const
}

/**
 * Scroll progress of an element through the viewport, written straight to the
 * callback on every frame (no re-render). `mode: 'pin'` measures a tall section
 * with a sticky child: 0 when its top reaches the top of the viewport, 1 when
 * its bottom reaches the bottom. `mode: 'pass'` runs from the element's top
 * entering at the bottom to its bottom leaving at the top.
 */
export function useProgress(ref: RefObject<HTMLElement | null>, cb: (p: number) => void, mode: 'pin' | 'pass' = 'pass') {
  const cbRef = useRef(cb)
  cbRef.current = cb
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const tick = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = mode === 'pin' ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height)
      cbRef.current(Math.min(1, Math.max(0, p)))
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener('scroll', req, { passive: true })
    window.addEventListener('resize', req)
    return () => {
      window.removeEventListener('scroll', req)
      window.removeEventListener('resize', req)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, mode])
}

/** A block that rises into place when it scrolls into view. */
export function Rise({ children, className = '', delay = 0, as: Tag = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'p' | 'figure' }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <Tag ref={ref as never} className={`hv-rise ${inView ? 'is-in' : ''} ${className}`} style={{ ['--d' as string]: `${delay}s` }}>
      {children}
    </Tag>
  )
}

/** Rectangle with one scooped (concave) corner that sinks in as it comes into view. */
export function Scoop({
  children,
  corner = 'tr',
  size,
  className = '',
  style,
}: {
  children: ReactNode
  corner?: 'tl' | 'tr' | 'bl' | 'br'
  size?: string
  className?: string
  style?: CSSProperties
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ margin: '0px 0px -20% 0px' })
  return (
    <div
      ref={ref}
      className={`hv-scoop hv-scoop-${corner} ${inView ? 'is-in' : ''} ${className}`}
      style={{ ...(size ? { ['--hv-scoop-size' as string]: size } : {}), ...style }}
    >
      {children}
    </div>
  )
}

/**
 * The hero's curtain line as a divider: flat, a soft step down, flat.
 * `at` is where the step starts (0..1 of the width), `drop` its height in px.
 * Draws in from the left when it comes into view.
 */
export function StepLine({
  at = 0.57,
  drop = 40,
  className = '',
  flip = false,
  stroke = 'var(--hv-red)',
  sw: swFrac = 0.13,
  draw = true,
}: {
  at?: number
  drop?: number
  className?: string
  flip?: boolean
  stroke?: string
  sw?: number
  draw?: boolean
}) {
  const [ref, inView] = useInView<SVGSVGElement>({ margin: '0px 0px -8% 0px' })
  const W = 1000
  const xs = at * W
  const sw = swFrac * W
  const y0 = flip ? drop + 1 : 1
  const y1 = flip ? 1 : drop + 1
  const k = sw / 2
  const d = `M 0 ${y0} L ${xs} ${y0} C ${xs + k} ${y0} ${xs + sw - k} ${y1} ${xs + sw} ${y1} L ${W} ${y1}`
  return (
    <svg ref={ref} className={`block w-full overflow-visible ${className}`} viewBox={`0 0 ${W} ${drop + 2}`} preserveAspectRatio="none" style={{ height: drop + 2 }} aria-hidden>
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: inView || !draw ? 0 : 1,
          transition: draw ? 'stroke-dashoffset 1.6s cubic-bezier(0.65,0,0.35,1)' : undefined,
        }}
      />
    </svg>
  )
}

export function Confirm({ children = 'To confirm' }: { children?: ReactNode }) {
  return <span className="hv-confirm">{children}</span>
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`h-[0.9em] w-[0.9em] shrink-0 ${className}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M1 8h13M9 3l5 5-5 5" />
    </svg>
  )
}

/** A small label above a heading: plain text, no dots or slashes. */
export function Kicker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`hv-small font-semibold text-[var(--hv-red)] ${className}`}>{children}</p>
}
