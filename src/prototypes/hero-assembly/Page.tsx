import { useEffect, useState } from 'react'
import './assembly.css'
import { COPY, type Lang } from './copy'
import AssemblyHero from './hero/AssemblyHero'
import Header from './sections/Header'
import Sections from './sections/Sections'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Michroma&family=Mona+Sans:wght@400..700&family=JetBrains+Mono:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap'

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
  // ?lang=ar opens the Arabic (RTL) view directly, handy for the meeting.
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(window.location.search).get('lang') === 'ar' ? 'ar' : 'en'))
  const rtl = lang === 'ar'
  const copy = COPY[lang]

  return (
    <div id="top" className="ha-root min-h-screen" dir={rtl ? 'rtl' : 'ltr'} lang={lang}>
      <Header copy={copy} onLang={() => setLang(rtl ? 'en' : 'ar')} />
      <main>
        <AssemblyHero copy={copy} rtl={rtl} />
        <Sections />
      </main>
    </div>
  )
}
