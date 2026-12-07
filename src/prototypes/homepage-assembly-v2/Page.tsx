import { useEffect } from 'react'
import './hero.css'
import './site.css'
import { COPY } from './copy'
import AssemblyHero from './hero/AssemblyHero'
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

const FONTS = 'https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,400..900&display=swap'

function useFonts() {
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONTS
    document.head.appendChild(link)
    const prevTitle = document.title
    document.title = 'Leyard Middle East · LED video walls made in Saudi Arabia'
    return () => {
      link.remove()
      document.title = prevTitle
    }
  }, [])
}

export default function Page() {
  useFonts()
  const copy = COPY.en

  return (
    <div id="top" className="hc-root hv2 min-h-screen" lang="en">
      <Header copy={copy} />
      <main>
        <AssemblyHero copy={copy} rtl={false} />
        <About />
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
