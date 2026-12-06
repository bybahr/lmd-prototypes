import { useEffect, useState } from 'react'
import { copy, type Lang } from './copy'

export default function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = copy[lang]
  const rtl = lang === 'ar'
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => {
      const hero = document.getElementById('hc-hero')
      const end = hero ? hero.offsetTop + hero.offsetHeight - 80 : window.innerHeight
      setSolid(window.scrollY > end)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const ids = ['products', 'markets', 'projects', 'about', 'support', 'contact']

  return (
    <header
      dir={rtl ? 'rtl' : 'ltr'}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${rtl ? 'hc-ar' : ''} ${
        solid || open ? 'border-b border-[var(--hc-navy)]/15 bg-[var(--hc-paper)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[68px] items-center gap-6 px-5 md:h-[76px] md:px-[max(28px,5vw)]">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East, home">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[22px] w-auto md:h-[26px]" />
        </a>
        <nav className="ms-6 hidden items-center gap-7 lg:flex">
          {t.nav.map((n, i) => (
            <a key={n} href={`#${ids[i]}`} className="text-[14px] text-[var(--hc-navy)] transition hover:text-[var(--hc-red)]">
              {n}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-3">
          <div className="flex overflow-hidden rounded-[2px] border border-[var(--hc-navy)]/30 text-[12px] text-[var(--hc-navy)]" role="group" aria-label="Language">
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1.5 transition ${lang === 'en' ? 'bg-[var(--hc-navy)] text-white' : 'hover:text-[var(--hc-red)]'}`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`hc-ar px-2.5 py-1.5 transition ${lang === 'ar' ? 'bg-[var(--hc-navy)] text-white' : 'hover:text-[var(--hc-red)]'}`}
              aria-pressed={lang === 'ar'}
            >
              عربي
            </button>
          </div>
          <a
            href="#contact"
            className="hidden rounded-[2px] bg-[var(--hc-red)] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#93212a] sm:inline-flex"
          >
            {t.sales}
          </a>
          <button
            className="grid h-9 w-9 place-items-center rounded-[2px] border border-[var(--hc-navy)]/30 text-[var(--hc-navy)] lg:hidden"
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
      </div>
      {open && (
        <nav className="border-t border-[var(--hc-navy)]/15 px-5 pb-6 pt-2 lg:hidden">
          {t.nav.map((n, i) => (
            <a
              key={n}
              href={`#${ids[i]}`}
              onClick={() => setOpen(false)}
              className="block border-b border-[var(--hc-navy)]/15 py-3.5 text-[15px] text-[var(--hc-navy)]"
            >
              {n}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-5 flex justify-center rounded-[2px] bg-[var(--hc-red)] py-3 text-sm font-semibold text-white">
            {t.sales}
          </a>
        </nav>
      )}
    </header>
  )
}
