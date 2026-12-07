import { useEffect, useRef, useState, type RefObject } from 'react'

export { useReducedMotion } from '../hero/useHeroProgress'

export function useMedia(query: string) {
  const [on, setOn] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false))
  useEffect(() => {
    const mq = window.matchMedia(query)
    const f = () => setOn(mq.matches)
    f()
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [query])
  return on
}

/** True once the element has come into view (stays true). */
export function useInView<T extends Element>(opts: { threshold?: number; rootMargin?: string } = {}) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  const { threshold = 0.25, rootMargin = '0px 0px -8% 0px' } = opts
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen, threshold, rootMargin])
  return [ref, seen] as const
}

/**
 * Progress of an element through the viewport, 0..1.
 * mode 'pin': 0 when its top reaches the viewport top, 1 when its bottom reaches the viewport bottom (for sticky sections).
 * mode 'pass': 0 when its top enters at the bottom, 1 when its bottom leaves at the top (for parallax).
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, mode: 'pin' | 'pass', enabled = true) {
  const [p, setP] = useState(0)
  useEffect(() => {
    if (!enabled) return
    let raf = 0
    let last = -1
    const tick = () => {
      const el = ref.current
      if (el) {
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        let v: number
        if (mode === 'pin') {
          const total = r.height - vh
          v = total <= 0 ? 0 : -r.top / total
        } else {
          v = (vh - r.top) / (vh + r.height)
        }
        v = Math.min(1, Math.max(0, v))
        if (Math.abs(v - last) > 0.0005) {
          last = v
          setP(v)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ref, mode, enabled])
  return p
}
