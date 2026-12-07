import { useEffect, useRef, useState } from 'react'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

export function useViewport() {
  const [vp, setVp] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))
  useEffect(() => {
    // Use the large viewport height on phones so the URL bar showing/hiding doesn't jump the layout.
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return vp
}

/**
 * Scroll progress (0..1) through a tall section with a sticky child, smoothed with a lerp
 * so the drawing glides instead of stepping with the wheel.
 * `?p=0.5` in the URL pins the progress (handy for screenshots and reviews).
 */
export function useHeroProgress(ref: React.RefObject<HTMLElement | null>, disabled: boolean) {
  const forced = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('p') : null
  const [p, setP] = useState(() => (forced != null ? Number(forced) : disabled ? 1 : 0))
  const cur = useRef(p)

  useEffect(() => {
    if (forced != null) {
      setP(Number(forced))
      return
    }
    if (disabled) {
      setP(1)
      return
    }
    let raf = 0
    const target = () => {
      const el = ref.current
      if (!el) return 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      return total <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / total))
    }
    const tick = () => {
      const t = target()
      const c = cur.current
      // Hand-off: once the pin releases (or before it starts), catch up much faster so the final
      // frame is complete while the next section scrolls in, instead of lagging behind it.
      const el = ref.current
      const r = el?.getBoundingClientRect()
      const unpinned = !!r && (r.bottom <= window.innerHeight + 1 || r.top >= 0)
      const next = Math.abs(t - c) < 0.0004 ? t : c + (t - c) * (unpinned ? 0.5 : 0.14)
      if (next !== c) {
        cur.current = next
        setP(next)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ref, disabled, forced])

  return p
}
