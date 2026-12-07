import { useEffect, useState } from 'react'
import type { Copy } from '../copy'

const HREFS = ['#products', '#solutions', '#projects', '#design-your-wall', '#services', '#about', '#news', '#contact']

export default function Header({ copy }: { copy: Copy }) {
  const [open, setOpen] = useState(false)
  // paper while it sits over the hero and the paper part of the page, white over the rest
  const [paper, setPaper] = useState(true)
  useEffect(() => {
    const on = () => {
      const els = document.querySelectorAll<HTMLElement>('.hc-hero, [data-paper]')
      let over = false
      els.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= 36 && r.bottom >= 36) over = true
      })
      setPaper(over)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className="hc-header fixed inset-x-0 top-0 z-50 transition-colors duration-300" style={{ background: paper ? undefined : '#fff' }}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 md:h-[72px] md:px-8">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East, home">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[22px] w-auto md:h-[26px]" />
        </a>
        <nav className="ms-auto hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7" aria-label="Main">
          {copy.nav.map((n, i) => (
            <a key={n} href={HREFS[i]} className="hc-navlink">
              {n}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center lg:hidden">
          <button
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#15191c]/25 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="relative block h-[10px] w-4">
              <i className={`absolute left-0 h-px w-4 bg-[#15191c] transition ${open ? 'top-1 rotate-45' : 'top-0'}`} />
              <i className={`absolute left-0 h-px w-4 bg-[#15191c] transition ${open ? 'top-1 -rotate-45' : 'top-[9px]'}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#15191c]/10 px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {copy.nav.map((n, i) => (
            <a key={n} href={HREFS[i]} onClick={() => setOpen(false)} className="block border-b border-[#15191c]/10 py-3 text-[17px]">
              {n}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
