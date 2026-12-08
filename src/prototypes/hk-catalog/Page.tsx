import { useCallback, useEffect, useState, type MouseEvent } from 'react'
import './hk-catalog.css'
import { Catalog } from './Catalog'
import { products, slides, solutions } from './data'
import type { CategoryId } from './data'
import { Header } from './Header'
import { Planner } from './Planner'
import { Cases, Contact, Footer, Hero, Intro, Milestone, News, Solutions } from './Sections'

export default function Page() {
  const [tab, setTab] = useState<CategoryId | 'all'>('all')

  // Used by the mega-menu, case cards and footer: switch the catalog tab and bring it into view.
  const goTo = useCallback((c: CategoryId | 'all') => {
    setTab(c)
    requestAnimationFrame(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [])

  // Warm every image that swaps on a tab change, slide change, mega-menu or planner pick,
  // so switching never waits on the network or the decoder.
  useEffect(() => {
    const urls = [...products.map((p) => p.img), ...slides.map((s) => s.img), ...solutions.map((s) => s.img)]
    const keep = [...new Set(urls)].map((u) => {
      const im = new Image()
      im.src = u
      im.decode?.().catch(() => {})
      return im
    })
    return () => { keep.length = 0 }
  }, [])

  useEffect(() => {
    const prev = document.title
    document.title = 'Leyard Middle East · LED walls made in Saudi Arabia'
    return () => { document.title = prev }
  }, [])

  // Placeholder links ("#") stay put instead of jumping to the top of the page.
  const holdPlaceholders = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a')
    if (a && a.getAttribute('href') === '#') e.preventDefault()
  }

  return (
    <div className="hkc min-h-screen" onClick={holdPlaceholders}>
      <Header onCategory={goTo} />
      <main>
        <Hero />
        <Solutions />
        <Catalog tab={tab} setTab={setTab} />
        <Planner />
        <Intro />
        <Milestone onCategory={goTo} />
        <Cases onCategory={goTo} />
        <News />
        <Contact />
      </main>
      <Footer onCategory={goTo} />
    </div>
  )
}
