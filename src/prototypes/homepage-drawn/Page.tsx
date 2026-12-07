import { useEffect, useState } from 'react'
import './styles.css'
import Hero from './Hero'
import { nav, navCta, type Lang } from './content'
import Intro from './sections/Intro'
import Facts from './sections/Facts'
import Products from './sections/Products'
import Planner from './sections/Planner'
import Industries from './sections/Industries'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Trusted from './sections/Trusted'
import News from './sections/News'
import Footer from './sections/Footer'

const anchors = ['#products', '#industries', '#projects', '#design-your-wall', '#support', '#about', '#news', '#contact']

function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const rtl = lang === 'ar'
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 2.4)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header
      dir={rtl ? 'rtl' : 'ltr'}
      lang={lang}
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-[border-color] duration-300 border-b ${scrolled ? 'border-[var(--hd-line)]' : 'border-transparent'}`}
    >
      <div className="flex h-[68px] items-center gap-10 px-5 sm:px-10 lg:px-[5vw]">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East home">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[21px] w-auto sm:h-[23px]" />
        </a>
        <nav className="hidden flex-1 items-center gap-6 whitespace-nowrap text-[14.5px] xl:flex">
          {nav[lang].map((n, i) => (
            <a key={n} href={anchors[i]} className="text-[var(--hd-navy)]/75 hover:text-[var(--hd-navy)]">
              {n}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-5 xl:ms-0">
          <div className="flex items-center gap-3 text-[14px]">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={lang === 'en' ? 'font-semibold underline underline-offset-[6px]' : 'text-[var(--hd-navy)]/55'}
            >
              EN
            </button>
            <button
              type="button"
              lang="ar"
              onClick={() => setLang('ar')}
              className={lang === 'ar' ? 'font-semibold underline underline-offset-[6px]' : 'text-[var(--hd-navy)]/55'}
            >
              عربي
            </button>
          </div>
          <a href="#contact" className="hd-btn hd-btn-line hidden !py-2 !text-[13.5px] sm:inline-flex">
            {navCta[lang]}
          </a>
          <button
            type="button"
            className="p-2 xl:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block h-[1.5px] w-6 bg-[var(--hd-navy)]" />
            <span className="mt-1.5 block h-[1.5px] w-6 bg-[var(--hd-navy)]" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[var(--hd-line)] bg-white px-5 pb-6 xl:hidden">
          {nav[lang].map((n, i) => (
            <a key={n} href={anchors[i]} onClick={() => setOpen(false)} className="block border-b border-[var(--hd-line)] py-3.5 text-[16px]">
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
      {/* Sections are English in this round; the language switch covers header and hero. */}
      <main dir="ltr" lang="en">
        <Intro />
        <Facts />
        <Products />
        <Planner />
        <Industries />
        <Projects />
        <Services />
        <Trusted />
        <News />
      </main>
      <Footer />
    </div>
  )
}
