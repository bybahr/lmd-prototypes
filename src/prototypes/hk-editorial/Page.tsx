import { useEffect } from 'react'
import './styles.css'
import Header from './Header'
import Hero from './Hero'
import { Green, Intro, MadeInSaudi, Milestone } from './Story'
import { Cases, Featured, Products } from './Work'
import { Contact, Footer, News } from './Press'
import { Planner } from './Planner'

// hk-editorial: leyardhk.com's homepage model, laid out like a design-led
// architecture/engineering firm site. Order follows HK: landmark hero, intro + stats,
// anniversary (here: the Saudi JV), product milestone, featured cases,
// product grid, wall planner, case grid, green, news, contact.
export default function Page() {
  useEffect(() => {
    document.title = 'Leyard Middle East · hk-editorial'
  }, [])
  return (
    <div className="hke min-h-screen overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Intro />
        <MadeInSaudi />
        <Milestone />
        <Featured />
        <Products />
        <Planner />
        <Cases />
        <Green />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
