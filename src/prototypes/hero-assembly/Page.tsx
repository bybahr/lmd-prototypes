import { useEffect } from 'react'
import './assembly.css'
import { COPY } from './copy'
import AssemblyHero from './hero/AssemblyHero'
import Header from './sections/Header'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,400..900&display=swap'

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
    <div id="top" className="ha-root min-h-screen" lang="en">
      <Header copy={copy} />
      <main>
        <AssemblyHero copy={copy} rtl={false} />
      </main>
    </div>
  )
}
