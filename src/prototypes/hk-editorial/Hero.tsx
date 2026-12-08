import { useEffect, useState } from 'react'
import { slides } from './data'

const DURATION = 7000

// The Saudi message stays put; only the landmark project below it rotates.
// Facts from docs/CLIENT-BRIEF.md (leyardme.sa About + LED page, leyardhk.com JV news).
const PILLARS = [
  ['Steady pricing', 'Local production keeps costs predictable'],
  ['Delivery within weeks', 'Shipped from our own plant'],
  ['Vision 2030', 'Supporting the Made in Saudi programme'],
  ['Local sales and service', 'Teams on the ground for every project'],
]

export default function Hero() {
  const [i, setI] = useState(0)
  const s = slides[i]

  useEffect(() => {
    const t = window.setTimeout(() => setI((v) => (v + 1) % slides.length), DURATION)
    return () => window.clearTimeout(t)
  }, [i])

  return (
    <section id="top" className="pt-10 lg:pt-16">
      <div className="wrap">
        {/* Persistent masthead */}
        <h1 className="display max-w-[14ch] text-[34px] sm:text-[56px] lg:text-[80px] xl:text-[96px]">
          LED walls, made in <span className="text-[var(--red)]">Saudi Arabia</span>
        </h1>

        <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-8 lg:mt-10 lg:gap-x-8">
          <div className="col-span-12 flex items-start gap-5 sm:col-span-9 lg:col-span-6">
            <img src="/hk-editorial/saudi-made.svg" alt="Saudi Made" className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
            <p className="max-w-[48ch] text-[17px] leading-[1.6] text-[var(--ink)]/85 lg:text-[19px]">
              Our own factory builds LED video walls for customers across the region, backed by Leyard’s 30 years of display
              engineering.
            </p>
          </div>
          <div className="col-span-12 flex flex-wrap items-center gap-6 lg:col-span-5 lg:col-start-8 lg:justify-end lg:self-end">
            <a href="#planner" className="rounded-[3px] bg-[var(--red)] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[var(--ink)]">
              Plan your wall
            </a>
            <a href="#products" className="ulink py-3 text-[14px] font-medium">
              Explore products
            </a>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 border-t border-[var(--ink)] lg:mt-14 lg:grid-cols-4">
          {PILLARS.map(([t, d], k) => (
            <li key={t} className={`py-5 pr-4 ${k % 2 ? 'pl-4 border-l border-[var(--line)]' : ''} ${k === 2 ? 'border-t border-[var(--line)] lg:border-t-0 lg:border-l lg:pl-4' : ''} ${k === 3 ? 'border-t border-[var(--line)] lg:border-t-0' : ''}`}>
              <p className="text-[15px] font-medium sm:text-[17px]">{t}</p>
              <p className="mt-1 text-[13px] leading-snug text-[var(--mute)]">{d}</p>
            </li>
          ))}
        </ul>

        {/* Landmark projects slider */}
        <div aria-roledescription="carousel" aria-label="Riyadh and landmark projects in the region" className="mt-12 grid grid-cols-12 gap-x-6 lg:mt-16 lg:gap-x-8">
          <div className="order-2 col-span-12 mt-8 flex flex-col lg:order-1 lg:col-span-4 lg:mt-0 lg:pb-2">
            <p className="text-[13px] font-medium text-[var(--mute)]">{s.kicker ?? 'Landmark projects in the region'}</p>
            <div key={i} className="fade-in mt-5 min-h-[248px] sm:min-h-0 lg:mt-8">
              <h2 className="display text-[24px] sm:text-[32px] xl:text-[38px]">{s.title}</h2>
              <p className="mt-5 max-w-[34ch] text-[16px] leading-[1.55] text-[var(--ink)]/80 lg:text-[17px]">{s.line}</p>
              <dl className="mt-7 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-5 text-[14px]">
                <div>
                  <dt className="text-[var(--mute)]">Location</dt>
                  <dd className="mt-1 font-medium">
                    {s.place}
                    {s.year && `, ${s.year}`}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--mute)]">{s.specLabel ?? 'Display'}</dt>
                  <dd className="mt-1 font-medium">{s.spec}</dd>
                </div>
              </dl>
            </div>
            <a href={s.cta?.href ?? '#cases'} className="ulink mt-6 self-start py-2 text-[14px] font-medium lg:mt-8">
              {s.cta?.label ?? 'See the project →'}
            </a>
          </div>

          {/* Photo: bleeds off the right edge on desktop */}
          <div className="order-1 col-span-12 -mx-4 sm:-mx-10 lg:order-2 lg:col-span-8 lg:ml-0 lg:-mr-10 xl:-mr-16 min-[1440px]:mr-[calc((1440px-100vw)/2-64px)]">
            <div className="relative aspect-[5/4] overflow-hidden bg-[var(--soft)] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(76vh,720px)]">
              {slides.map((sl, k) => (
                <img
                  key={sl.img}
                  src={sl.img}
                  alt={`${sl.title}, ${sl.place}`}
                  style={{ objectPosition: sl.pos }}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${k === i ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <span className="numeral absolute bottom-0 left-0 bg-white pr-4 pt-3 text-[56px] text-[var(--ink)] sm:text-[80px] lg:text-[112px]" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Slide selector */}
        <div className="noscroll -mx-4 mt-10 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:mt-14">
          <ol className="grid min-w-[780px] grid-cols-5 gap-6">
            {slides.map((sl, k) => (
              <li key={sl.title}>
                <button onClick={() => setI(k)} className="group block w-full text-left" aria-current={k === i}>
                  <span className="relative block h-[2px] bg-[var(--line)]">
                    {k === i && <span key={i} className="progress absolute inset-0 bg-[var(--red)]" style={{ animationDuration: `${DURATION}ms` }} />}
                    {k < i && <span className="absolute inset-0 bg-[var(--ink)]" />}
                  </span>
                  <span className="mt-4 flex items-baseline gap-3">
                    <span className="text-[12px] tabular-nums text-[var(--mute)]">{String(k + 1).padStart(2, '0')}</span>
                    <span className={`text-[15px] font-medium transition-colors ${k === i ? 'text-[var(--ink)]' : 'text-[var(--ink)]/50 group-hover:text-[var(--ink)]'}`}>
                      {sl.title}
                    </span>
                  </span>
                  <span className="mt-1 block pl-[30px] text-[13px] text-[var(--mute)]">{sl.place}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
