import { useEffect, useRef, useState, type ReactNode } from 'react'
import { SH } from './data'

// Ported from the homepage-structure prototype (LedWall.tsx), unchanged apart from the asset path.
const img = (f: string) => `${SH}/${f}`

/**
 * A video wall drawn as real cabinets: the client's intro video plays across the whole surface,
 * thin seams mark each cabinet, and cabinets switch on one by one in a wave when the wall scrolls into view.
 * Proportions use a 16:9 cabinet (600 x 337.5 mm), the common format of the fine-pitch lines.
 */
export function LedWall({
  cols,
  rows,
  children,
  seams = true,
  powerOnScroll = true,
  dim = 0,
  className = '',
  fill = false,
}: {
  cols: number
  rows: number
  children?: ReactNode
  seams?: boolean
  powerOnScroll?: boolean
  /** 0..1 darkening over the video so on-screen text stays readable */
  dim?: number
  className?: string
  /** fill the parent instead of keeping the cabinet aspect ratio */
  fill?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(!powerOnScroll)

  useEffect(() => {
    if (!powerOnScroll) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    // Fallback: if it is already on screen once laid out, switch on anyway
    const t = window.setTimeout(() => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight && r.bottom > 0) setOn(true)
    }, 600)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [powerOnScroll])

  const tiles = Array.from({ length: cols * rows }, (_, i) => i)
  const total = cols + rows

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-black ${className}`}
      style={fill ? undefined : { aspectRatio: `${cols * 600} / ${rows * 337.5}` }}
    >
      <video
        src={img('intro-video.mp4')}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full scale-[1.55] object-cover"
      />
      {dim > 0 && <div className="absolute inset-0 bg-black" style={{ opacity: dim }} />}

      {/* Cabinets: black until switched on, in a diagonal wave from the bottom left */}
      {powerOnScroll && <div
        className="absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
        aria-hidden
      >
        {tiles.map((i) => {
          const c = i % cols
          const r = Math.floor(i / cols)
          const order = c + (rows - 1 - r)
          return (
            <div
              key={i}
              className="bg-[#0d0e10] transition-opacity duration-300 ease-out"
              style={{
                opacity: on ? 0 : 1,
                transitionDelay: on ? `${(order / total) * 1400}ms` : '0ms',
                boxShadow: seams ? 'inset 0 0 0 0.5px rgba(0,0,0,0.55)' : undefined,
              }}
            />
          )
        })}
      </div>}

      {/* Seams stay visible after power-on */}
      {seams && (
        <svg className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox={`0 0 ${cols} ${rows}`} aria-hidden>
          {Array.from({ length: cols - 1 }, (_, i) => (
            <line key={`c${i}`} x1={i + 1} x2={i + 1} y1={0} y2={rows} stroke="rgba(0,0,0,0.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          {Array.from({ length: rows - 1 }, (_, i) => (
            <line key={`r${i}`} y1={i + 1} y2={i + 1} x1={0} x2={cols} stroke="rgba(0,0,0,0.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      )}

      {children && (
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: on ? 1 : 0, transitionDelay: on ? '1300ms' : '0ms' }}>
          {children}
        </div>
      )}
    </div>
  )
}
