import { useState } from 'react'
import { copy } from './copy'

const ids = ['products', 'markets', 'projects', 'about', 'support', 'contact']

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${open ? 'bg-[var(--hc-paper)]' : ''}`}>
      <div className="flex h-[68px] items-center px-5 md:h-[76px] md:px-[max(28px,5vw)]">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East, home">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[22px] w-auto md:h-[26px]" />
        </a>
        <nav className="ms-auto hidden items-center gap-8 lg:flex">
          {copy.nav.map((n, i) => (
            <a key={n} href={`#${ids[i]}`} className="text-[14px] text-[var(--hc-navy)] transition-colors hover:text-[var(--hc-red)]">
              {n}
            </a>
          ))}
        </nav>
        <button
          className="ms-auto grid h-9 w-9 place-items-center rounded-[2px] border border-[var(--hc-navy)]/30 text-[var(--hc-navy)] lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute inset-x-0 top-0 h-px bg-current transition ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
            <span className={`absolute inset-x-0 top-1.5 h-px bg-current transition ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute inset-x-0 top-3 h-px bg-current transition ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav className="border-t border-[var(--hc-navy)]/15 px-5 pb-6 pt-2 lg:hidden">
          {copy.nav.map((n, i) => (
            <a
              key={n}
              href={`#${ids[i]}`}
              onClick={() => setOpen(false)}
              className="block border-b border-[var(--hc-navy)]/15 py-3.5 text-[15px] text-[var(--hc-navy)]"
            >
              {n}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
