import { useRef, useState } from 'react'
import { heroSaudi, slides, ui, type Lang } from './content'
import { Arrow } from './Header'

const DUR = 6500

export function Hero({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const startX = useRef<number | null>(null)
  const n = slides.length
  const go = (d: number) => setI((v) => (v + d + n) % n)
  const s = slides[i]
  const rtl = lang === 'ar'

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label={lang === 'en' ? 'Landmark projects' : 'مشاريع بارزة'}
      className={`relative ${paused ? 'hkr-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d1a1f] sm:aspect-[16/9] lg:aspect-auto lg:h-[calc(100svh-116px)] lg:max-h-[860px] lg:min-h-[660px]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current == null) return
          const dx = e.clientX - startX.current
          if (Math.abs(dx) > 50) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1))
          startX.current = null
        }}
      >
        {slides.map((sl, k) => (
          <img
            key={sl.img}
            src={sl.img}
            alt={k === i ? sl.title[lang] : ''}
            aria-hidden={k !== i}
            draggable={false}
            style={{ objectPosition: sl.pos ?? '50% 50%' }}
            className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-[1100ms] ease-out ${
              k === i ? 'hkr-kb z-[1] opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* a white block cut into the photo's lower corner: the made-in-Saudi message stays put, the project caption changes per slide */}
      <div className="relative bg-white lg:absolute lg:bottom-0 lg:start-0 lg:z-[2] lg:w-[min(640px,52vw)]">
        <div className="ps-5 pe-5 pt-7 pb-7 md:ps-10 md:pe-10 lg:pe-12 lg:pt-10 lg:pb-8 xl:ps-[max(56px,calc((100vw-1360px)/2+56px))]">
          <div className="flex items-center gap-3.5">
            <img src="/hk-refined/saudi-made.svg" alt="Saudi Made" className="h-11 w-11 shrink-0" />
            <p className="text-[13px] leading-snug">
              <span className="block font-semibold text-[var(--red)]">{heroSaudi.mark[lang]}</span>
              <span className="block text-[var(--mute)]">{heroSaudi.vision[lang]}</span>
            </p>
          </div>
          <h1 className="hkr-display mt-6 text-[24px] uppercase sm:text-[30px] lg:text-[32px]">{heroSaudi.title[lang]}</h1>
          <p className="mt-4 max-w-[500px] text-[15.5px] leading-relaxed text-[#2f3d42] lg:text-[16px]">{heroSaudi.body[lang]}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#contact" className="inline-flex h-11 items-center gap-2.5 rounded-[3px] bg-[var(--red)] px-5 text-[14px] font-semibold text-white hover:bg-[#93212a]">
              {heroSaudi.cta[lang]}
              <Arrow />
            </a>
            <a href="#made-in-saudi" className="hkr-link">
              <span className="hkr-rule" />
              {heroSaudi.more[lang]}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 border-t border-[var(--line)] pt-5">
            <a href={s.href ?? '#cases'} key={i} className="hkr-fadeup group min-w-0 flex-1">
              <p className="truncate text-[12.5px] text-[var(--mute)]">
                {(s.kicker ?? heroSaudi.showing)[lang]} · {s.place[lang]}
              </p>
              <p className="mt-0.5 truncate text-[15px] font-semibold group-hover:text-[var(--red)]">
                {s.title[lang]} <span className="font-normal text-[var(--mute)]" dir="auto">· {s.spec[lang]}</span>
              </p>
            </a>
            <div className="flex shrink-0 items-center gap-1">
              <button type="button" aria-label={ui.prev[lang]} onClick={() => go(-1)} className="grid h-10 w-10 place-items-center rounded-[3px] border border-[var(--line)] hover:border-[var(--ink)]">
                <Arrow back />
              </button>
              <button type="button" aria-label={ui.next[lang]} onClick={() => go(1)} className="grid h-10 w-10 place-items-center rounded-[3px] border border-[var(--line)] hover:border-[var(--ink)]">
                <Arrow />
              </button>
            </div>
          </div>

          <div className="mt-4 flex gap-2" role="tablist">
            {slides.map((sl, k) => (
              <button
                key={sl.img}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`${k + 1}. ${sl.title[lang]}`}
                onClick={() => setI(k)}
                className="group relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--line)] group-hover:bg-[#c9d1d1]" />
                {k < i && <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--ink)]" />}
                {k === i && (
                  <span
                    key={`p${i}`}
                    className="hkr-progress absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--red)]"
                    style={{ ['--dur' as string]: `${DUR}ms` }}
                    onAnimationEnd={() => go(1)}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
