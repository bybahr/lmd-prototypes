import { useEffect, useRef, useState } from 'react'
import { nav } from './data'

export default function Header() {
  const [open, setOpen] = useState<number | null>(null)
  const [mobile, setMobile] = useState(false)
  const [mobileSection, setMobileSection] = useState<number | null>(0)
  const [scrolled, setScrolled] = useState(false)
  const [lang, setLang] = useState<'en' | 'ar'>('en')
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null)
        setMobile(false)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobile])

  const enter = (i: number) => {
    window.clearTimeout(closeTimer.current)
    setOpen(i)
  }
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 140)
  }

  const item = open !== null ? nav[open] : null

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-[border-color] ${
        scrolled || open !== null ? 'border-b border-[var(--line)]' : 'border-b border-transparent'
      }`}
      onMouseLeave={leave}
    >
      {/* utility bar, as on leyardhk.com: sales + after-sales mailboxes and language */}
      <div className="hidden border-b border-[var(--line)] lg:block">
        <div className="wrap flex h-9 items-center justify-end gap-8 text-[12px] text-[var(--mute)]">
          <a className="ulink" href="mailto:sales@leyardme.sa">
            Sales <span className="text-[var(--ink)]">sales@leyardme.sa</span>
          </a>
          <a className="ulink" href="mailto:support-emea@leyardgroup.com">
            After-sales <span className="text-[var(--ink)]">support-emea@leyardgroup.com</span>
          </a>
          <a className="ulink" href="#">
            VR showroom
          </a>
          <span className="flex gap-3">
            <button onClick={() => setLang('en')} className={lang === 'en' ? 'font-semibold text-[var(--ink)]' : ''}>
              EN
            </button>
            <button onClick={() => setLang('ar')} className={lang === 'ar' ? 'font-semibold text-[var(--ink)]' : ''} lang="ar">
              عربي
            </button>
          </span>
        </div>
      </div>

      <div className="wrap flex h-[68px] items-center justify-between gap-6 lg:h-[76px]">
        <a href="#top" aria-label="Leyard Middle East home" className="shrink-0">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[22px] w-auto lg:h-[26px]" />
        </a>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch gap-1 xl:gap-3">
            {nav.map((n, i) => (
              <li key={n.label} className="flex" onMouseEnter={() => enter(i)}>
                <button
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  onFocus={() => enter(i)}
                  className="relative flex items-center px-3 text-[14px] font-medium tracking-[0.01em]"
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-3 bottom-0 h-[2px] bg-[var(--red)] transition-transform duration-300 origin-left ${
                      open === i ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-[3px] bg-[var(--ink)] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[var(--red)] sm:inline-block"
          >
            Contact us
          </a>
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            onClick={() => setMobile(!mobile)}
          >
            <span className={`h-[1.5px] w-6 bg-[var(--ink)] transition-transform ${mobile ? 'translate-y-[3.75px] rotate-45' : ''}`} />
            <span className={`h-[1.5px] w-6 bg-[var(--ink)] transition-transform ${mobile ? '-translate-y-[3.75px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* desktop mega-menu */}
      <div
        className={`absolute inset-x-0 top-full hidden overflow-hidden border-b border-[var(--line)] bg-white transition-[opacity,visibility] duration-200 lg:block ${
          item ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      >
        {item && (
          <div key={item.label} className="wrap fade-in grid grid-cols-12 gap-8 py-12">
            <div className="col-span-3 pr-6">
              <p className="display text-[26px]">{item.label}</p>
              <p className="mt-5 max-w-[30ch] text-[14px] leading-relaxed text-[var(--mute)]">{item.blurb}</p>
              <a href="#" className="ulink mt-8 inline-block text-[14px] font-medium">
                All {item.label.toLowerCase()} →
              </a>
            </div>
            <div className="col-span-6 grid gap-x-8 gap-y-8 border-l border-[var(--line)] pl-10" style={{ gridTemplateColumns: `repeat(${Math.max(item.groups.length, 3)}, minmax(0, 1fr))` }}>
              {item.groups.map((g, gi) => (
                <div key={gi}>
                  <p className="h-5 text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--mute)]">{g.heading}</p>
                  <ul className="mt-4 space-y-2.5">
                    {g.links.map((l) => (
                      <li key={l}>
                        <a href="#" className="ulink text-[15px]">
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a href="#" className="zoom col-span-3 block">
              <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-[var(--soft)]">
                <img src={item.feature.img} alt="" className="h-full w-full object-cover" />
              </div>
              <p className="mt-4 text-[15px] font-medium">{item.feature.title}</p>
              <p className="mt-1 text-[13px] text-[var(--mute)]">{item.feature.caption}</p>
            </a>
          </div>
        )}
      </div>

      {/* mobile menu */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-white transition-[opacity,visibility] lg:hidden ${
          mobile ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="wrap pb-16 pt-4">
          {nav.map((n, i) => (
            <div key={n.label} className="border-b border-[var(--line)]">
              <button
                className="flex w-full items-center justify-between py-5 text-left"
                aria-expanded={mobileSection === i}
                onClick={() => setMobileSection(mobileSection === i ? null : i)}
              >
                <span className="display text-[18px]">{n.label}</span>
                <span className={`text-[22px] font-light transition-transform ${mobileSection === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {mobileSection === i && (
                <div className="grid grid-cols-2 gap-x-6 gap-y-6 pb-7">
                  {n.groups.map((g, gi) => (
                    <div key={gi}>
                      {g.heading && <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--mute)]">{g.heading}</p>}
                      <ul className="mt-2">
                        {g.links.map((l) => (
                          <li key={l} className="text-[15px]">
                            <a href="#" className="block py-1.5">
                              {l}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-8 space-y-2 text-[14px] text-[var(--mute)]">
            <p>
              Sales <a className="text-[var(--ink)]" href="mailto:sales@leyardme.sa">sales@leyardme.sa</a>
            </p>
            <p>
              Phone <a className="text-[var(--ink)]" href="tel:+966555902751">+966 555 902 751</a>
            </p>
            <p className="flex gap-4 pt-3 text-[var(--ink)]">
              <button onClick={() => setLang('en')} className={lang === 'en' ? 'font-semibold' : ''}>
                English
              </button>
              <button onClick={() => setLang('ar')} className={lang === 'ar' ? 'font-semibold' : ''} lang="ar">
                عربي
              </button>
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
