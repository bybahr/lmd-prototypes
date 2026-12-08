import { useEffect, useRef, useState } from 'react'
import {
  SH, HK, aboutLinks, caseIndustries, categories, casesGulf, pressLinks, products, solutions, supportLinks,
  type CategoryId,
} from './data'

type MenuId = 'products' | 'cases' | 'solutions' | 'support' | 'about' | 'press'

const NAV: { id: MenuId; label: string }[] = [
  { id: 'products', label: 'Products' },
  { id: 'cases', label: 'Case Studies' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'support', label: 'Support' },
  { id: 'about', label: 'About Us' },
  { id: 'press', label: 'Press' },
]

export function Header({ onCategory }: { onCategory: (c: CategoryId | 'all') => void }) {
  const [open, setOpen] = useState<MenuId | null>(null)
  const [cat, setCat] = useState<CategoryId>('professional')
  const [mobile, setMobile] = useState(false)
  const [mobileSection, setMobileSection] = useState<MenuId | null>('products')
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setOpen(null), setMobile(false))
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobile])

  const enter = (id: MenuId) => { window.clearTimeout(closeTimer.current); setOpen(id) }
  const leave = () => { closeTimer.current = window.setTimeout(() => setOpen(null), 140) }
  const pick = (c: CategoryId | 'all') => { setOpen(null); setMobile(false); onCategory(c) }

  return (
    <>
      {/* Utility bar, as on leyardhk.com: sales and after-sales contacts up top */}
      <div className="hidden border-b border-[var(--line)] bg-[var(--mist)] text-[12px] text-[var(--ink-2)] md:block">
        <div className="mx-auto flex h-9 max-w-[1360px] items-center justify-between px-6 lg:px-10">
          <span>Leyard Middle East · Riyadh, Saudi Arabia</span>
          <div className="flex items-center gap-6">
            <span>Sales <a className="ml-1 font-medium text-[var(--ink)] hover:underline" href="mailto:sales@leyardme.sa">sales@leyardme.sa</a></span>
            <span>After-sales <a className="ml-1 font-medium text-[var(--ink)] hover:underline" href="mailto:support-emea@leyardgroup.com">support-emea@leyardgroup.com</a></span>
            <span className="flex items-center gap-2 border-l border-[var(--line-2)] pl-6">
              <button className="font-semibold text-[var(--ink)]">EN</button>
              <span className="text-[var(--line-2)]">/</span>
              <button className="hover:text-[var(--ink)]" lang="ar">عربي</button>
            </span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white" onMouseLeave={leave}>
        <div className="mx-auto flex h-[68px] max-w-[1360px] items-center gap-8 px-5 lg:px-10">
          <a href="#top" aria-label="Leyard Middle East home" className="shrink-0">
            <img src={`${SH}/logo-color.png`} alt="Leyard Middle East" className="h-[26px] w-auto lg:h-[28px]" />
          </a>

          <nav className="hidden h-full items-stretch lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <button
                key={n.id}
                onMouseEnter={() => enter(n.id)}
                onFocus={() => enter(n.id)}
                onClick={() => setOpen(open === n.id ? null : n.id)}
                aria-expanded={open === n.id}
                className={`relative flex items-center px-3.5 text-[14px] font-medium tracking-[0.01em] transition-colors xl:px-4 ${
                  open === n.id ? 'text-[var(--red)]' : 'text-[var(--ink)] hover:text-[var(--red)]'
                }`}
              >
                {n.label}
                <span className={`absolute inset-x-3.5 bottom-0 h-[2px] bg-[var(--red)] transition-transform xl:inset-x-4 ${open === n.id ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button aria-label="Search" className="hidden h-10 w-10 items-center justify-center rounded-[3px] text-[var(--ink)] hover:bg-[var(--mist)] sm:flex">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
            <a href="#contact" className="hidden h-10 items-center rounded-[3px] bg-[var(--ink)] px-4 text-[13px] font-semibold text-white hover:bg-[var(--red)] sm:flex">
              Contact sales
            </a>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-[3px] hover:bg-[var(--mist)] lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobile(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
            </button>
          </div>
        </div>

        {/* Mega menu */}
        {open && (
          <div
            className="absolute inset-x-0 top-full hidden border-b border-[var(--line)] bg-white shadow-[0_12px_24px_-16px_rgba(17,34,40,0.25)] lg:block"
            onMouseEnter={() => window.clearTimeout(closeTimer.current)}
          >
            <div className="mx-auto max-w-[1360px] px-10 py-8">
              {open === 'products' && <ProductsMega cat={cat} setCat={setCat} pick={pick} />}
              {open === 'cases' && <CasesMega />}
              {open === 'solutions' && <SolutionsMega />}
              {(open === 'support' || open === 'about' || open === 'press') && <SimpleMega id={open} />}
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {mobile && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-white lg:hidden">
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[var(--line)] px-5">
            <img src={`${SH}/logo-color.png`} alt="Leyard Middle East" className="h-[24px] w-auto" />
            <button aria-label="Close menu" className="flex h-10 w-10 items-center justify-center" onClick={() => setMobile(false)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 5l14 14M19 5 5 19" /></svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 pb-10">
            {NAV.map((n) => (
              <div key={n.id} className="border-b border-[var(--line)]">
                <button
                  className="flex w-full items-center justify-between py-4 text-left text-[17px] font-semibold"
                  onClick={() => setMobileSection(mobileSection === n.id ? null : n.id)}
                  aria-expanded={mobileSection === n.id}
                >
                  {n.label}
                  <span className="text-[var(--ink-3)]">{mobileSection === n.id ? '−' : '+'}</span>
                </button>
                {mobileSection === n.id && (
                  <ul className="grid gap-0.5 pb-4">
                    {n.id === 'products' && (
                      <>
                        {categories.map((c) => (
                          <li key={c.id}>
                            <button onClick={() => pick(c.id)} className="flex w-full justify-between py-2 text-left text-[15px] text-[var(--ink-2)]">
                              {c.label}
                              <span className="num text-[var(--ink-3)]">{products.filter((p) => p.category === c.id).length}</span>
                            </button>
                          </li>
                        ))}
                        <li><button onClick={() => pick('all')} className="py-2 text-[15px] font-semibold text-[var(--red)]">All products →</button></li>
                      </>
                    )}
                    {n.id === 'cases' && caseIndustries.map((x) => <li key={x} className="py-2 text-[15px] text-[var(--ink-2)]">{x}</li>)}
                    {n.id === 'solutions' && solutions.map((x) => <li key={x.name} className="py-2 text-[15px] text-[var(--ink-2)]">{x.name}</li>)}
                    {n.id === 'support' && supportLinks.map((x) => <li key={x} className="py-2 text-[15px] text-[var(--ink-2)]">{x}</li>)}
                    {n.id === 'about' && aboutLinks.map((x) => <li key={x} className="py-2 text-[15px] text-[var(--ink-2)]">{x}</li>)}
                    {n.id === 'press' && pressLinks.map((x) => <li key={x} className="py-2 text-[15px] text-[var(--ink-2)]">{x}</li>)}
                  </ul>
                )}
              </div>
            ))}
            <div className="mt-6 grid gap-3 text-[14px] text-[var(--ink-2)]">
              <a href="#contact" onClick={() => setMobile(false)} className="flex h-12 items-center justify-center rounded-[3px] bg-[var(--ink)] font-semibold text-white">Contact sales</a>
              <p>Sales <a className="font-medium text-[var(--ink)]" href="mailto:sales@leyardme.sa">sales@leyardme.sa</a></p>
              <p>EN / <span lang="ar">عربي</span></p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function ProductsMega({ cat, setCat, pick }: { cat: CategoryId; setCat: (c: CategoryId) => void; pick: (c: CategoryId | 'all') => void }) {
  const items = products.filter((p) => p.category === cat)
  const meta = categories.find((c) => c.id === cat)!
  return (
    <div className="grid grid-cols-12 gap-8">
      <ul className="col-span-3 border-r border-[var(--line)] pr-6">
        {categories.map((c) => (
          <li key={c.id}>
            <button
              onMouseEnter={() => setCat(c.id)}
              onFocus={() => setCat(c.id)}
              onClick={() => pick(c.id)}
              className={`flex w-full items-center justify-between rounded-[3px] px-3 py-2.5 text-left text-[15px] ${
                cat === c.id ? 'bg-[var(--mist)] font-semibold text-[var(--ink)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              {c.label}
              <span className={`num text-[12px] ${cat === c.id ? 'text-[var(--red)]' : 'text-[var(--ink-3)]'}`}>
                {String(products.filter((p) => p.category === c.id).length).padStart(2, '0')}
              </span>
            </button>
          </li>
        ))}
        <li className="mt-3 border-t border-[var(--line)] pt-3">
          <button onClick={() => pick('all')} className="px-3 py-2 text-[14px] font-semibold text-[var(--red)] hover:underline">
            All {products.length} series →
          </button>
        </li>
      </ul>

      <div className="col-span-9">
        <div className="mb-5 flex items-baseline justify-between gap-6">
          <p className="max-w-[46ch] text-[14px] text-[var(--ink-2)]">{meta.blurb}</p>
          <button onClick={() => pick(cat)} className="shrink-0 text-[13px] font-semibold text-[var(--ink)] hover:text-[var(--red)]">
            See all {meta.label} →
          </button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {items.slice(0, 4).map((p) => (
            <button key={p.id} onClick={() => pick(cat)} className="group text-left">
              <div className="relative aspect-[7/5] rounded-[3px] border border-[var(--line)] bg-white transition-colors group-hover:border-[var(--line-2)]">
                <img src={p.img} alt="" className="absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)] object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-3)]">{p.brand}</p>
              <p className="text-[14px] font-semibold">{p.name}</p>
              <p className="num text-[12.5px] text-[var(--ink-2)]">
                {p.pitch ? `${p.pitch[0]}–${p.pitch[1]} mm pitch` : `${p.specLabel}: ${p.specValue}`}
              </p>
            </button>
          ))}
          {items.length < 4 && (
            <div className="col-span-1 flex flex-col justify-between rounded-[3px] bg-[var(--mist)] p-5" style={{ gridColumn: `span ${4 - items.length}` }}>
              <p className="display text-[15px]">Made in<br />Saudi Arabia</p>
              <p className="mt-6 text-[13px] text-[var(--ink-2)]">
                LED walls from 0.9 to 3.9 mm, Full HD to 4K, produced in the Kingdom and delivered within weeks.
              </p>
              <a href="#made-in-ksa" className="mt-4 text-[13px] font-semibold text-[var(--red)]">Why local production →</a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CasesMega() {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-3">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">By industry</p>
        <ul className="grid gap-1">
          {caseIndustries.map((x) => (
            <li key={x}><a href="#cases" className="block py-1.5 text-[15px] text-[var(--ink-2)] hover:text-[var(--red)]">{x}</a></li>
          ))}
        </ul>
      </div>
      <div className="col-span-9 grid grid-cols-3 gap-5">
        {[
          { title: 'Riyadh Museum Lobby', meta: 'LN2.9 · 155 m²', img: `${HK}/photos/riyadh-museum-lobby.jpg` },
          casesGulf[0] && { title: 'Roadside advertising, Bahrain', meta: casesGulf[0].facts!, img: casesGulf[0].img },
          { title: 'LEAP 2025, Riyadh', meta: 'Rental LED · P2.6', img: `${HK}/photos/leap-2025.jpg` },
        ].map((c) => (
          <a key={c.title} href="#cases" className="group">
            <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-[var(--mist)]">
              <img src={c.img} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <p className="mt-3 text-[14px] font-semibold">{c.title}</p>
            <p className="num text-[13px] text-[var(--ink-2)]">{c.meta}</p>
          </a>
        ))}
      </div>
    </div>
  )
}

function SolutionsMega() {
  return (
    <div className="grid grid-cols-4 gap-x-6 gap-y-3">
      {solutions.map((s) => (
        <a key={s.name} href="#solutions" className="group flex items-center gap-3 rounded-[3px] p-1.5 hover:bg-[var(--mist)]">
          <img src={s.img} alt="" className="h-12 w-16 shrink-0 rounded-[2px] object-cover" />
          <span className="text-[15px] font-medium text-[var(--ink)] group-hover:text-[var(--red)]">{s.name}</span>
        </a>
      ))}
    </div>
  )
}

function SimpleMega({ id }: { id: 'support' | 'about' | 'press' }) {
  const links = id === 'support' ? supportLinks : id === 'about' ? aboutLinks : pressLinks
  return (
    <div className="grid grid-cols-12 gap-8">
      <ul className="col-span-4 grid content-start gap-1">
        {links.map((x) => (
          <li key={x}><a href="#" className="block py-1.5 text-[15px] text-[var(--ink-2)] hover:text-[var(--red)]">{x}</a></li>
        ))}
      </ul>
      <div className="col-span-8 grid grid-cols-2 gap-5 border-l border-[var(--line)] pl-8 text-[14px]">
        <div>
          <p className="font-semibold">Sales</p>
          <p className="mt-1 text-[var(--ink-2)]">+966 555 902 751<br />sales@leyardme.sa</p>
        </div>
        <div>
          <p className="font-semibold">After-sales service</p>
          <p className="mt-1 text-[var(--ink-2)]">+49 7121 2614170<br />support-emea@leyardgroup.com</p>
        </div>
        <p className="col-span-2 text-[13px] text-[var(--ink-3)]">Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329</p>
      </div>
    </div>
  )
}
