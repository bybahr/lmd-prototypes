import { useEffect } from 'react'
import './styles.css'
import Header from './Header'
import Hero from './Hero'

export default function Page() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Leyard Middle East · LED video walls made in Saudi Arabia'
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <div className="hc min-h-screen bg-[var(--hc-paper)] text-[var(--hc-navy)]" id="top">
      <Header />
      <main>
        <Hero />
      </main>
    </div>
  )
}
