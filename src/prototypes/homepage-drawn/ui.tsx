import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

export const img = (f: string) => `/shared/leyardme/${f}`
export const photo = (f: string) => `/homepage-drawn/photos/${f}`

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Sets data-in="true" once the element scrolls into view (immediately with reduced motion). */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion()) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

export function InView({
  as: Tag = 'div',
  className,
  style,
  threshold,
  children,
}: {
  as?: 'div' | 'section' | 'figure' | 'li' | 'ul' | 'article'
  className?: string
  style?: CSSProperties
  threshold?: number
  children: ReactNode
}) {
  const [ref, inView] = useInView<HTMLDivElement>(threshold)
  const T = Tag as 'div'
  return (
    <T ref={ref} data-in={inView} className={className} style={style}>
      {children}
    </T>
  )
}

const jitter = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** White cabinet tiles over an image that switch off in a wave from the bottom-left, like the hero wall. */
export function Tiles({ cols = 8, rows = 5, span = 0.9 }: { cols?: number; rows?: number; span?: number }) {
  return (
    <div className="tiles" aria-hidden style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        const d = ((c + (rows - 1 - r)) / (cols + rows - 2)) * 0.82 + jitter(i) * 0.18
        return <i key={i} style={{ '--d': `${(d * span).toFixed(3)}s` } as CSSProperties} />
      })}
    </div>
  )
}

type Corner = 'tl' | 'tr' | 'bl' | 'br'

/** A photo with optional scooped corner and optional cabinet-by-cabinet reveal. */
export function Photo({
  src,
  alt,
  corner,
  size,
  reveal,
  className = '',
  imgClassName = '',
  ratio,
  position,
}: {
  src: string
  alt: string
  corner?: Corner
  size?: 's'
  reveal?: { cols: number; rows: number }
  className?: string
  imgClassName?: string
  ratio?: string
  position?: string
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2)
  return (
    <div
      ref={ref}
      data-in={inView}
      data-c={corner}
      data-sz={size}
      className={`relative overflow-hidden bg-[var(--hd-fog)] ${corner ? 'scoop' : ''} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        style={position ? { objectPosition: position } : undefined}
      />
      {reveal && <Tiles cols={reveal.cols} rows={reveal.rows} />}
    </div>
  )
}

/** Shift an element on scroll, centred on the viewport. speed > 0 moves faster than the page, < 0 slower. */
export function useParallax<T extends HTMLElement>(speed: number) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    const mq = window.matchMedia('(min-width: 1024px)')
    let raf = 0
    const update = () => {
      raf = 0
      if (!mq.matches) {
        el.style.transform = ''
        return
      }
      const parent = el.parentElement!
      const r = parent.getBoundingClientRect()
      const centre = r.top + r.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(centre * speed).toFixed(1)}px, 0)`
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [speed])
  return ref
}

export function Arrow({ dir = 'right', size = 14 }: { dir?: 'right' | 'left' | 'up-right'; size?: number }) {
  const rot = dir === 'left' ? 180 : dir === 'up-right' ? -45 : 0
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function Confirm({ children = 'to confirm' }: { children?: ReactNode }) {
  return <span className="tag-confirm">{children}</span>
}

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
