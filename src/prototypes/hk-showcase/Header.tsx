import { useEffect, useRef, useState } from 'react'
import { nav } from './data'

export default function Header() {
  const [open, setOpen] = useState<number | null>(null)
  const [mobile, setMobile] = useState(false)
  const [mobileSub, setMobileSub] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null)
        setMobile(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobile])

  const enter = (i: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(i), open === null ? 120 : 0)
  }
  const leave = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(null), 160)
  }

  const item = open !== null ? nav[open] : null

  return (
    <>
      {/* Utility bar, like HK's top strip with the sales and service mailboxes */}
      <div className="border-b border-[var(--line)] text-[12.5px] text-[var(--mute)]">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <p className="hidden sm:block">Leyard Middle East · LED walls made in Saudi Arabia</p>
          <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
            <a href="mailto:sales@leyardme.sa" className="link-u hidden md:inline">
              Sales: sales@leyardme.sa
            </a>
            <a href="tel:+966555902751" className="link-u hidden lg:inline">
              +966 555 902 751
            </a>
            <a href="#" className="link-u hidden md:inline">
              Service request
            </a>
            <div className="flex items-center gap-3 text-[var(--ink)]">
              <button className="font-semibold">EN</button>
              <span className="h-3 w-px bg-[var(--grey)]" />
              <button className="text-[var(--mute)] hover:text-[var(--ink)]" lang="ar">
                عربي
              </button>
            </div>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white transition-[box-shadow] duration-300 ${
          scrolled || open !== null ? 'shadow-[0_1px_0_var(--line)]' : ''
        }`}
        onMouseLeave={leave}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#" aria-label="Leyard Middle East home" className="shrink-0">
            <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[26px] w-auto md:h-[30px]" />
          </a>

          <nav className="hidden h-full lg:block" aria-label="Main">
            <ul className="flex h-full items-stretch">
              {nav.map((n, i) => (
                <li key={n.label} className="flex" onMouseEnter={() => enter(i)}>
                  <button
                    className={`relative flex items-center px-4 text-[15px] font-medium transition-colors xl:px-5 ${
                      open === i ? 'text-[var(--red)]' : 'hover:text-[var(--red)]'
                    }`}
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                    onFocus={() => setOpen(i)}
                  >
                    {n.label}
                    <span
                      className={`absolute inset-x-4 bottom-0 h-[2px] bg-[var(--red)] transition-transform duration-300 xl:inset-x-5 ${
                        open === i ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      style={{ transformOrigin: 'left' }}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button aria-label="Search" className="hidden h-10 w-10 items-center justify-center rounded-[3px] hover:bg-[var(--soft)] md:flex">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <a
              href="#contact"
              className="hidden h-10 items-center rounded-[3px] bg-[var(--red)] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#93202a] sm:flex"
            >
              Talk to sales
            </a>
            <button
              className="flex h-10 w-10 items-center justify-center lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobile(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 7h18M3 12h18M3 17h12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mega-menu */}
        <div
          className={`mega absolute inset-x-0 top-full hidden border-t border-[var(--line)] bg-white lg:block ${item ? 'open' : ''}`}
          onMouseEnter={() => window.clearTimeout(timer.current)}
        >
          {item && (
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 pb-12 pt-10">
              <div className="col-span-3">
                <p className="display text-[22px] text-[var(--ink)]">{item.label}</p>
                <p className="mt-4 max-w-[30ch] text-[14.5px] leading-relaxed text-[var(--mute)]">{item.intro}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--red)]">
                  All {item.label.toLowerCase()} <Arrow />
                </a>
              </div>
              <div className={`${item.feature ? 'col-span-6' : 'col-span-9'} grid grid-cols-3 gap-8`}>
                {item.cols.map((c, ci) => (
                  <div key={ci} className={item.cols.length === 1 ? 'col-span-3' : ''}>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">{c.title}</p>
                    <ul className={`mt-4 ${item.cols.length === 1 ? 'grid grid-cols-3 gap-x-8' : ''}`}>
                      {c.items.map((it) => (
                        <li key={it}>
                          <a href="#" className="block py-[7px] text-[15px] hover:text-[var(--red)]">
                            {it}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {item.feature && (
                <a href="#" className="group col-span-3 block">
                  <div className="scoop-tr aspect-[4/3] overflow-hidden bg-[var(--soft)]" style={{ ['--r' as string]: '36px' }}>
                    <img
                      src={item.feature.img}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-[15px] font-medium">{item.feature.title}</p>
                  <p className="text-[13.5px] text-[var(--mute)]">{item.feature.sub}</p>
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-white transition-transform duration-500 lg:hidden ${
          mobile ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
        style={{ transitionTimingFunction: 'var(--ease)' }}
        aria-hidden={!mobile}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[var(--line)] px-5">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[26px] w-auto" />
          <button className="flex h-10 w-10 items-center justify-center" aria-label="Close menu" onClick={() => setMobile(false)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-10">
          {nav.map((n, i) => (
            <div key={n.label} className="border-b border-[var(--line)]">
              <button
                className="flex w-full items-center justify-between py-5 text-left"
                onClick={() => setMobileSub(mobileSub === i ? null : i)}
                aria-expanded={mobileSub === i}
              >
                <span className="display text-[17px]">{n.label}</span>
                <span className={`text-[var(--red)] transition-transform ${mobileSub === i ? 'rotate-45' : ''}`}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </span>
              </button>
              {mobileSub === i && (
                <div className="pb-5">
                  {n.cols.map((c, ci) => (
                    <ul key={ci}>
                      {c.items.map((it) => (
                        <li key={it}>
                          <a href="#" className="block py-2 text-[15px] text-[var(--mute)]">
                            {it}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href="#contact"
            onClick={() => setMobile(false)}
            className="mt-8 flex h-12 items-center justify-center rounded-[3px] bg-[var(--red)] text-[15px] font-medium text-white"
          >
            Talk to sales
          </a>
          <p className="mt-6 text-[13.5px] text-[var(--mute)]">sales@leyardme.sa · +966 555 902 751</p>
        </div>
      </div>
    </>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  )
}
