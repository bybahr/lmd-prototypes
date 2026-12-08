import { useEffect, useRef, useState } from 'react'
import { caseCategories, contact, nav, productsMenu, solutionsMenu, ui, type L, type Lang } from './content'

type MegaKey = 'products' | 'cases' | 'solutions'

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
      <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function Arrow({ className = '', back = false }: { className?: string; back?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className={`${back ? '-scale-x-100 rtl:scale-x-100' : 'rtl:-scale-x-100'} ${className}`}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function LangToggle({ lang, setLang, className = '' }: { lang: Lang; setLang: (l: Lang) => void; className?: string }) {
  return (
    <div className={`flex items-center gap-1 ${className}`} role="group" aria-label="Language">
      {(['en', 'ar'] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="h-3 w-px bg-current opacity-25" aria-hidden />}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`px-1.5 py-1 transition-colors ${lang === l ? 'font-semibold text-[var(--ink)]' : 'text-[var(--mute)] hover:text-[var(--ink)]'}`}
            lang={l}
          >
            {l === 'en' ? 'EN' : 'عربي'}
          </button>
        </span>
      ))}
    </div>
  )
}

export function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = (x: L) => x[lang]
  const [open, setOpen] = useState<MegaKey | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setOpen(null), setDrawer(false))
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawer])

  const enter = (k: MegaKey | null) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(k), k ? 90 : 160)
  }

  return (
    <>
      {/* utility bar: sales contacts and language, scrolls away */}
      <div className="hidden border-b border-[var(--line)] text-[12.5px] text-[var(--mute)] lg:block">
        <div className="hkr-wrap flex h-10 items-center justify-between">
          <div className="flex items-center gap-7">
            <span>
              <span className="text-[var(--ink)]">{t(ui.sales)}</span>{' '}
              <a href={`mailto:${contact.salesEmail}`} className="ms-1.5 hover:text-[var(--red)]">{contact.salesEmail}</a>
              <a href={`tel:${contact.salesPhone.replace(/\s/g, '')}`} className="ms-3 hover:text-[var(--red)]" dir="ltr">{contact.salesPhone}</a>
            </span>
            <span className="hidden xl:inline">
              <span className="text-[var(--ink)]">{t(ui.afterSales)}</span>{' '}
              <a href={`mailto:${contact.supportEmail}`} className="ms-1.5 hover:text-[var(--red)]">{contact.supportEmail}</a>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#made-in-saudi" className="flex items-center gap-2 font-semibold text-[var(--red)] hover:underline">
              <img src="/hk-refined/saudi-made.svg" alt="" className="h-5 w-5" />
              {lang === 'en' ? 'LED walls made in Saudi Arabia' : 'شاشات LED تُصنع في السعودية'}
            </a>
            <span>{t(ui.location)}</span>
            <LangToggle lang={lang} setLang={setLang} />
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={`sticky top-0 z-50 bg-white transition-[border-color] duration-300 ${scrolled || open ? 'border-b border-[var(--line)]' : 'border-b border-transparent'}`}
        onMouseLeave={() => enter(null)}
      >
        <div className="hkr-wrap flex h-[68px] items-center gap-10 lg:h-[76px]">
          <a href="#top" className="shrink-0" aria-label="Leyard Middle East, home">
            <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[22px] w-auto lg:h-[26px]" />
          </a>

          <nav className="hidden h-full flex-1 items-stretch lg:flex" aria-label="Main">
            {nav.map((n) => {
              const isOpen = n.mega && open === n.mega
              return n.mega ? (
                <button
                  key={n.key}
                  type="button"
                  aria-expanded={!!isOpen}
                  onMouseEnter={() => enter(n.mega!)}
                  onClick={() => setOpen(isOpen ? null : n.mega!)}
                  className={`relative flex items-center gap-1.5 px-3.5 text-[13.5px] font-semibold uppercase tracking-[0.06em] transition-colors xl:px-4 rtl:tracking-normal ${isOpen ? 'text-[var(--red)]' : 'hover:text-[var(--red)]'}`}
                >
                  {t(n.label)}
                  <Chevron open={!!isOpen} />
                  <span className={`absolute inset-x-3.5 bottom-0 h-[2px] origin-left bg-[var(--red)] transition-transform duration-300 xl:inset-x-4 ${isOpen ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              ) : (
                <a
                  key={n.key}
                  href="#"
                  onMouseEnter={() => enter(null)}
                  className="flex items-center px-3.5 text-[13.5px] font-semibold uppercase tracking-[0.06em] transition-colors hover:text-[var(--red)] xl:px-4 rtl:tracking-normal"
                >
                  {t(n.label)}
                </a>
              )
            })}
          </nav>

          <div className="ms-auto flex items-center gap-2 lg:gap-4">
            <button type="button" aria-label={t(ui.search)} className="grid h-10 w-10 place-items-center rounded-[3px] hover:bg-[var(--soft)]">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="m12.2 12.2 4 4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <a
              href="#contact"
              className="hidden h-10 items-center rounded-[3px] bg-[var(--red)] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#93212a] sm:inline-flex"
            >
              {t(ui.contactSales)}
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-[3px] hover:bg-[var(--soft)] lg:hidden"
              aria-label={drawer ? t(ui.close) : t(ui.menu)}
              aria-expanded={drawer}
              onClick={() => setDrawer(!drawer)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                {drawer ? (
                  <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.6" />
                ) : (
                  <path d="M2 6h16M2 14h16" stroke="currentColor" strokeWidth="1.6" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* mega menus (desktop) */}
        <div className="absolute inset-x-0 top-full hidden lg:block" onMouseEnter={() => window.clearTimeout(timer.current)}>
          <MegaPanel open={open === 'products'}>
            <ProductsMega lang={lang} />
          </MegaPanel>
          <MegaPanel open={open === 'cases'}>
            <CasesMega lang={lang} />
          </MegaPanel>
          <MegaPanel open={open === 'solutions'}>
            <SolutionsMega lang={lang} />
          </MegaPanel>
        </div>

        {drawer && <Drawer lang={lang} setLang={setLang} onClose={() => setDrawer(false)} />}
      </header>

      {/* scrim behind open mega menu */}
      <div
        aria-hidden
        onMouseEnter={() => enter(null)}
        className={`fixed inset-0 z-40 hidden bg-[#112228]/20 transition-opacity duration-300 lg:block ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
    </>
  )
}

function MegaPanel({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div className="hkr-mega absolute inset-x-0 top-0 border-t border-[var(--line)] bg-white" data-open={open}>
      <div className="hkr-wrap py-10">{children}</div>
    </div>
  )
}

function ProductsMega({ lang }: { lang: Lang }) {
  return (
    <div className="grid grid-cols-12 gap-10">
      <div className="col-span-9 grid grid-cols-4 gap-x-8 gap-y-9">
        {productsMenu.map((col) => (
          <div key={col.title.en}>
            <p className="mb-3.5 border-b border-[var(--line)] pb-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)] rtl:tracking-normal">
              {col.title[lang]}
            </p>
            <ul className="space-y-2.5">
              {col.items.map((it) => (
                <li key={it.label}>
                  <a href="#" className="group block text-[14.5px] leading-snug hover:text-[var(--red)]">
                    <span dir="auto">{it.label}</span>
                    {it.note && <span className="block text-[12.5px] text-[var(--mute)]">{it.note[lang]}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex items-end">
          <a href="#products" className="hkr-link text-[var(--ink)]">
            <span className="hkr-rule" />
            {lang === 'en' ? 'All products' : 'كل المنتجات'}
          </a>
        </div>
      </div>
      <a href="#" className="hkr-zoom group col-span-3 block">
        <div className="overflow-hidden rounded-[4px] bg-[var(--soft)]">
          <img src="/shared/leyardme/product-mgp-complete.webp" alt="" className="aspect-[7/5] w-full object-contain p-4 mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--red)] rtl:tracking-normal">
          {lang === 'en' ? 'Made in Saudi Arabia' : 'صُنع في السعودية'}
        </p>
        <p className="mt-1.5 text-[16px] font-semibold leading-snug group-hover:text-[var(--red)]">
          {lang === 'en' ? 'LED video walls, produced in the Kingdom and delivered within weeks' : 'جدران فيديو LED تُنتج في المملكة وتُسلَّم خلال أسابيع'}
        </p>
      </a>
    </div>
  )
}

function CasesMega({ lang }: { lang: Lang }) {
  return (
    <div className="grid grid-cols-12 gap-10">
      <div className="col-span-7">
        <p className="mb-3.5 border-b border-[var(--line)] pb-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)] rtl:tracking-normal">
          {lang === 'en' ? 'By application' : 'حسب التطبيق'}
        </p>
        <ul className="grid grid-cols-3 gap-x-8 gap-y-3">
          {caseCategories.map((c) => (
            <li key={c.en}>
              <a href="#cases" className="text-[14.5px] hover:text-[var(--red)]">{c[lang]}</a>
            </li>
          ))}
        </ul>
        <a href="#cases" className="hkr-link mt-9">
          <span className="hkr-rule" />
          {lang === 'en' ? 'All case studies' : 'كل دراسات الحالة'}
        </a>
      </div>
      <div className="col-span-5 grid grid-cols-2 gap-5">
        {[
          { img: '/hk-refined/photos/riyadh-museum-lobby.jpg', t: { en: 'Riyadh Museum Lobby', ar: 'ردهة متحف في الرياض' }, m: { en: 'Museum · Riyadh', ar: 'متحف · الرياض' } },
          { img: '/hk-refined/photos/leap-2025.jpg', t: { en: 'Rental LED at LEAP 2025', ar: 'شاشات LED في ليب ٢٠٢٥' }, m: { en: 'Events · Riyadh', ar: 'فعاليات · الرياض' } },
        ].map((c) => (
          <a key={c.img} href="#cases" className="hkr-zoom group block">
            <div className="overflow-hidden rounded-[4px]">
              <img src={c.img} alt="" className="aspect-[4/3] w-full object-cover" />
            </div>
            <p className="mt-3 text-[12.5px] text-[var(--mute)]">{c.m[lang]}</p>
            <p className="mt-0.5 text-[15px] font-semibold group-hover:text-[var(--red)]">{c.t[lang]}</p>
          </a>
        ))}
      </div>
    </div>
  )
}

function SolutionsMega({ lang }: { lang: Lang }) {
  const withImg = solutionsMenu.filter((s) => s.img)
  const rest = solutionsMenu.filter((s) => !s.img)
  return (
    <div className="grid grid-cols-12 gap-10">
      <div className="col-span-8 grid grid-cols-3 gap-5">
        {withImg.map((s) => (
          <a key={s.label.en} href="#" className="hkr-zoom group block">
            <div className="overflow-hidden rounded-[4px]">
              <img src={s.img} alt="" className="aspect-[4/3] w-full object-cover" />
            </div>
            <p className="mt-3 flex items-center justify-between text-[15px] font-semibold group-hover:text-[var(--red)]">
              {s.label[lang]}
              <Arrow className="opacity-0 transition-opacity group-hover:opacity-100" />
            </p>
          </a>
        ))}
      </div>
      <div className="col-span-4">
        <p className="mb-3.5 border-b border-[var(--line)] pb-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)] rtl:tracking-normal">
          {lang === 'en' ? 'More solutions' : 'حلول أخرى'}
        </p>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
          {rest.map((s) => (
            <li key={s.label.en}>
              <a href="#" className="text-[14.5px] hover:text-[var(--red)]">{s.label[lang]}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Drawer({ lang, setLang, onClose }: { lang: Lang; setLang: (l: Lang) => void; onClose: () => void }) {
  const [section, setSection] = useState<string | null>(null)
  const groups: Record<string, { label: string }[]> = {
    products: productsMenu.map((c) => ({ label: c.title[lang] })),
    cases: caseCategories.map((c) => ({ label: c[lang] })),
    solutions: solutionsMenu.map((s) => ({ label: s.label[lang] })),
  }
  return (
    <div className="hkr-fadeup fixed inset-x-0 bottom-0 top-[68px] z-50 overflow-y-auto border-t border-[var(--line)] bg-white lg:hidden">
      <div className="hkr-wrap pb-10 pt-2">
        <ul>
          {nav.map((n) => {
            const isOpen = section === n.key
            return (
              <li key={n.key} className="border-b border-[var(--line)]">
                {n.mega ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setSection(isOpen ? null : n.key)}
                      className="flex w-full items-center justify-between py-4.5 text-[15px] font-semibold uppercase tracking-[0.06em] rtl:tracking-normal"
                    >
                      {n.label[lang]}
                      <Chevron open={isOpen} />
                    </button>
                    {isOpen && (
                      <ul className="hkr-fadeup grid grid-cols-2 gap-x-4 gap-y-3 pb-5">
                        {groups[n.mega].map((g) => (
                          <li key={g.label}>
                            <a href="#" onClick={onClose} className="text-[14.5px] text-[var(--mute)]">{g.label}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <a href="#" onClick={onClose} className="block py-4.5 text-[15px] font-semibold uppercase tracking-[0.06em] rtl:tracking-normal">
                    {n.label[lang]}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
        <div className="mt-8 flex items-center justify-between text-[14px]">
          <LangToggle lang={lang} setLang={setLang} />
          <span className="text-[var(--mute)]">{ui.location[lang]}</span>
        </div>
        <div className="mt-8 space-y-1.5 text-[14px] text-[var(--mute)]">
          <p className="font-semibold text-[var(--ink)]">{ui.sales[lang]}</p>
          <a className="block" href={`mailto:${contact.salesEmail}`}>{contact.salesEmail}</a>
          <a className="block" dir="ltr" href={`tel:${contact.salesPhone.replace(/\s/g, '')}`}>{contact.salesPhone}</a>
        </div>
        <a href="#contact" onClick={onClose} className="mt-8 flex h-12 items-center justify-center rounded-[3px] bg-[var(--red)] text-[15px] font-semibold text-white">
          {ui.contactSales[lang]}
        </a>
      </div>
    </div>
  )
}
