import { useEffect, useRef, useState } from 'react'
import type { Lang } from './content'
import { Header } from './Header'
import { Hero } from './Hero'
import { Planner } from './Planner'
import { CaseGrid, FeaturedCases, Footer, Intro, Milestone, News, Products } from './Sections'
import './hk.css'

export default function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(window.location.search).get('lang') === 'ar' ? 'ar' : 'en'))
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = lang === 'en' ? 'Leyard Middle East | LED and display solutions' : 'ليارد الشرق الأوسط | حلول الشاشات'
    const url = new URL(window.location.href)
    if (lang === 'ar') url.searchParams.set('lang', 'ar')
    else url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
  }, [lang])

  // scroll reveal; re-run when language changes since nodes re-render
  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>('.hkr-reveal:not(.is-in)') ?? []
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [lang])

  return (
    <div ref={root} className="hkr min-h-screen" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <Header lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <Intro lang={lang} />
        <Milestone lang={lang} />
        <FeaturedCases lang={lang} />
        <Products lang={lang} />
        <Planner />
        <CaseGrid lang={lang} />
        <News lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  )
}
