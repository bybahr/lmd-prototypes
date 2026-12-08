import { useCallback, useState } from 'react'
import './hk-catalog.css'
import { Catalog } from './Catalog'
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

  return (
    <div className="hkc min-h-screen">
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
