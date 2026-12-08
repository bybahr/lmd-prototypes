import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

/** True once the element has scrolled into view. */
export function useInView<T extends Element>(threshold = 0.15): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

/** Load and decode images up front so swaps never wait on the network or decoder. */
export function usePreload(srcs: string[]) {
  useEffect(() => {
    const keep = srcs.map((src) => {
      const img = new Image()
      img.decoding = 'async'
      img.src = src
      img.decode?.().catch(() => {})
      return img
    })
    return () => {
      keep.length = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcs.join('|')])
}

/**
 * Progress (0..1) through a tall element whose child is sticky at `offset` px from the top.
 * 0 when the pin engages (element top reaches `offset`), 1 when it releases.
 */
export function useScrollProgress<T extends HTMLElement>(offset = 0): [RefObject<T | null>, number] {
  const ref = useRef<T>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - (window.innerHeight - offset)
      const v = total > 0 ? Math.min(1, Math.max(0, (offset - r.top) / total)) : 0
      setP(v)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [offset])
  return [ref, p]
}
