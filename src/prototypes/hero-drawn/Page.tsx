import { useEffect, useState } from 'react'
import './hero-drawn.css'
import Hero from './Hero'
import { nav, navCta, type Lang } from './content'

// Scope for this round: header and hero only.

function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const rtl = lang === 'ar'
  return (
    <header dir={rtl ? 'rtl' : 'ltr'} lang={lang} className="fixed inset-x-0 top-0 z-50 bg-[#f3f3f0]">
      <div className="flex h-[68px] items-center gap-10 px-5 sm:px-10 lg:px-[5vw]">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East home">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[21px] w-auto sm:h-[23px]" />
        </a>
        <nav className="hidden flex-1 items-center gap-8 text-[14.5px] lg:flex">
          {nav[lang].map((n) => (
            <a key={n} href="#top" className="text-[#112228]/75 hover:text-[#112228]">
              {n}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-5 lg:ms-0">
          <div className="flex items-center gap-3 text-[14px]">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={lang === 'en' ? 'font-semibold underline underline-offset-[6px]' : 'text-[#112228]/55'}
            >
              EN
            </button>
            <button
              type="button"
              lang="ar"
              onClick={() => setLang('ar')}
              className={lang === 'ar' ? 'font-semibold underline underline-offset-[6px]' : 'text-[#112228]/55'}
            >
              عربي
            </button>
          </div>
          <a href="#contact" className="hd-btn hd-btn-line hidden !py-2 !text-[13.5px] sm:inline-flex">
            {navCta[lang]}
          </a>
          <button
            type="button"
            className="p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block h-[1.5px] w-6 bg-[#112228]" />
            <span className="mt-1.5 block h-[1.5px] w-6 bg-[#112228]" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#112228]/15 px-5 pb-6 lg:hidden">
          {nav[lang].map((n) => (
            <a key={n} href="#top" onClick={() => setOpen(false)} className="block border-b border-[#112228]/10 py-3.5 text-[16px]">
              {n}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default function Page() {
  const [lang, setLang] = useState<Lang>('en')
  useEffect(() => {
    document.title = 'Leyard Middle East · LED video walls made in Saudi Arabia'
  }, [])
  return (
    <div className="hd" id="top">
      <Header lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <section className="bg-[#112228] px-5 py-16 text-white/70 sm:px-10 lg:px-[5vw]">
        <p className="max-w-xl text-[15px]">
          Hero prototype. The rest of the homepage is out of scope for this round. Arabic is a draft translation.
        </p>
      </section>
    </div>
  )
}
