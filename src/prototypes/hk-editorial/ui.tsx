import { useEffect, useState, type ReactNode } from 'react'

// Helpers ported from homepage-structure/ui.tsx for the planner, restyled for hk-editorial.

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  )
}

/** Small rectangular tag for things the client still has to confirm. */
export function Confirm({ children = 'Placeholder' }: { children?: ReactNode }) {
  return (
    <span className="inline-block rounded-[2px] border border-[var(--red)]/45 px-1.5 py-0.5 text-[11px] font-medium leading-none text-[var(--red)]">
      {children}
    </span>
  )
}

export function useMedia(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const f = () => setM(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [q])
  return m
}

/**
 * The notched card: the bottom-right corner sinks in, with concave fillets, and an action sits in the notch.
 * The notch is filled with the page colour (white).
 */
export function Notched({
  children,
  action,
  className = '',
  size = 'md',
  bg = '#FFFFFF',
}: {
  children: ReactNode
  action?: ReactNode
  className?: string
  size?: 'sm' | 'md'
  bg?: string
}) {
  const r = 6
  const box = size === 'sm' ? 'h-12 w-12 group-hover:h-14 group-hover:w-14' : 'h-14 w-14 group-hover:h-16 group-hover:w-16'
  const fillet = `radial-gradient(circle at 0 0, transparent ${r - 0.5}px, ${bg} ${r}px)`
  return (
    <div className={`relative overflow-hidden rounded-[4px] ${className}`}>
      {children}
      <div className={`absolute bottom-0 right-0 transition-all duration-300 ease-out ${box}`} style={{ background: bg, borderTopLeftRadius: r }}>
        <span className="absolute right-0" style={{ top: -r, width: r, height: r, background: fillet }} />
        <span className="absolute bottom-0" style={{ left: -r, width: r, height: r, background: fillet }} />
        {action !== undefined && (
          <span
            className="absolute bottom-0 right-0 flex items-center justify-center rounded-[3px] bg-[var(--soft)] text-[var(--ink)] transition-colors group-hover:bg-[var(--red)] group-hover:text-white"
            style={{ top: 5, left: 5 }}
          >
            {action}
          </span>
        )}
      </div>
    </div>
  )
}
