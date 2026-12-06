import { useEffect, useState } from 'react'
import './styles.css'
import Header from './Header'
import Hero from './Hero'
import type { Lang } from './copy'

export default function Page() {
  const [lang, setLang] = useState<Lang>('en')

  useEffect(() => {
    const prev = document.title
    document.title = 'Leyard Middle East · LED video walls made in Saudi Arabia'
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <div className="hc min-h-screen bg-[var(--hc-paper)] text-[var(--hc-navy)]" id="top">
      <Header lang={lang} setLang={setLang} />
      <main>
        <div id="hc-hero">
          <Hero lang={lang} />
        </div>
      </main>
    </div>
  )
}
