import { useEffect, useState } from 'react'
import './styles.css'
import Hero from './Hero'
import About from './sections/About'
import Facts from './sections/Facts'
import Footer from './sections/Footer'
import Header from './sections/Header'
import Industries from './sections/Industries'
import News from './sections/News'
import Planner from './sections/Planner'
import Products from './sections/Products'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Trusted from './sections/Trusted'
import { useMedia } from './ui'

/** The step in the hero's curtain line, so the first section can carry it on at the same size. */
function useHeroDrop() {
  const mobile = useMedia('(max-width: 767px)')
  const [h, setH] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 800))
  useEffect(() => {
    const on = () => setH(window.innerHeight)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  const H = Math.max(620, h)
  return mobile ? Math.max(40, H * 0.06) : Math.min(120, Math.max(60, H * 0.1))
}

export default function Page() {
  const drop = useHeroDrop()
  useEffect(() => {
    const prev = document.title
    document.title = 'Leyard Middle East · LED video walls made in Saudi Arabia'
    const html = document.documentElement
    const prevBehavior = html.style.scrollBehavior
    html.style.scrollBehavior = 'smooth'
    return () => {
      document.title = prev
      html.style.scrollBehavior = prevBehavior
    }
  }, [])

  return (
    <div className="hv min-h-screen overflow-x-clip bg-[var(--hv-paper)] text-[var(--hv-navy)]" id="top">
      <Header />
      <main>
        <Hero />
        <About heroDrop={drop} />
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
