import { useEffect, useState } from 'react'
import type { Copy } from '../copy'

const HREFS = ['#products', '#markets', '#projects', '#about', '#services', '#contact']

export default function Header({ copy, onLang }: { copy: Copy; onLang: () => void }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    // Solid once the hero has been scrolled through.
    const on = () => {
      const hero = document.querySelector('.ha-hero') as HTMLElement | null
      const end = hero ? hero.offsetTop + hero.offsetHeight - window.innerHeight : 600
      setSolid(window.scrollY > end - 10)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`ha-header fixed inset-x-0 top-0 z-50 border-b border-transparent ${solid || open ? 'is-solid' : ''}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 md:h-[72px] md:px-8">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East, home">
          <img src="/shared/leyardme/logo-white.png" alt="Leyard Middle East" className="h-[22px] w-auto md:h-[26px]" />
        </a>
        <nav className="ms-6 hidden items-center gap-7 lg:flex" aria-label="Main">
          {copy.nav.map((n, i) => (
            <a key={n} href={HREFS[i]} className="ha-navlink">
              {n}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-3">
          <button onClick={onLang} className="ha-navlink h-9 rounded-[2px] border border-white/20 px-3 text-[13px] hover:border-white/50" aria-label="Switch language">
            {copy.langSwitch}
          </button>
          <a href="#contact" className="ha-btn ha-btn--red hidden !h-9 !px-4 !text-[13px] sm:inline-flex">
            {copy.sales}
          </a>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-white/20 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="relative block h-[10px] w-4">
              <i className={`absolute left-0 h-px w-4 bg-white transition ${open ? 'top-1 rotate-45' : 'top-0'}`} />
              <i className={`absolute left-0 h-px w-4 bg-white transition ${open ? 'top-1 -rotate-45' : 'top-[9px]'}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {copy.nav.map((n, i) => (
            <a key={n} href={HREFS[i]} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 text-[17px] text-white/85">
              {n}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="ha-btn ha-btn--red mt-5 w-full justify-center">
            {copy.sales}
          </a>
        </nav>
      )}
    </header>
  )
}
