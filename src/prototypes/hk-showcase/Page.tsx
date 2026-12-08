import { useEffect } from 'react'
import './styles.css'
import Header from './Header'
import Hero from './Hero'
import Intro from './Intro'
import Showcase from './Showcase'
import Industries from './Industries'
import Products from './Products'
import Factory from './Factory'
import Planner from './Planner'
import News from './News'
import Contact from './Contact'
import Footer from './Footer'

const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600;700&display=swap'

export default function Page() {
  useEffect(() => {
    document.title = 'Leyard Middle East · Showcase prototype'
    if (!document.querySelector(`link[href="${FONT_HREF}"]`)) {
      const l = document.createElement('link')
      l.rel = 'stylesheet'
      l.href = FONT_HREF
      document.head.appendChild(l)
    }
  }, [])

  return (
    <div className="hks min-h-screen">
      <Header />
      <main>
        <Hero />
        <Intro />
        <Showcase />
        <Industries />
        <Products />
        <Planner />
        <Factory />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
