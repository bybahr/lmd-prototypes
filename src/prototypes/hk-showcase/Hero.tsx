import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { heroSlides } from './data'
import { Arrow } from './Header'

const DUR = 7000

export default function Hero() {
  const [i, setI] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [shown, setShown] = useState(false)
  const touch = useRef<number | null>(null)
  const n = heroSlides.length

  const go = useCallback(
    (next: number) => {
      setI((cur) => {
        const target = (next + n) % n
        if (target !== cur) setPrev(cur)
        return target
      })
    },
    [n],
  )

  useEffect(() => {
    const t = window.setTimeout(() => setShown(true), 60)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (paused) return
    const t = window.setTimeout(() => go(i + 1), DUR)
    return () => window.clearTimeout(t)
  }, [i, paused, go])

  const s = heroSlides[i]
  const groupLabel = { Kingdom: 'Kingdom', Regional: 'Regional', 'Global landmark': 'Global' } as const
  const tagLabel = { Kingdom: 'Made in the Kingdom', Regional: 'Regional project', 'Global landmark': 'Global landmark' } as const

  return (
    <>
    <MadeInSaudi />
    <section
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative">
      <div
        className="scoop-bl relative h-[56vh] min-h-[360px] w-full overflow-hidden bg-[var(--ink)] md:h-[80vh] md:max-h-[900px] md:min-h-[560px] [--r:96px] md:[--r:164px]"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return
          const dx = e.changedTouches[0].clientX - touch.current
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1)
          touch.current = null
        }}
      >
        {heroSlides.map((sl, k) => {
          const active = k === i
          const under = k === prev
          return (
            <div
              key={sl.img}
              className={`wipe absolute inset-0 ${active && shown ? 'on' : ''} ${under ? 'on' : ''}`}
              style={{ zIndex: active ? 2 : under ? 1 : 0 }}
              aria-hidden={!active}
            >
              <img
                src={sl.img}
                alt={sl.group === 'Kingdom' ? 'Riyadh skyline with the Kingdom Centre tower' : `${sl.title}, ${sl.place}`}
                className="h-full w-full object-cover"
                style={{ objectPosition: sl.pos ?? '50% 50%' }}
                loading={k === 0 ? 'eager' : 'lazy'}
              />
            </div>
          )
        })}
        {/* Group marker sits on the image edge, flat, not over the middle of the picture */}
        <div className="absolute right-0 top-0 z-10 bg-white px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] md:px-5 md:py-3">
          <span className={s.group === 'Global landmark' ? 'text-[var(--ink)]' : 'text-[var(--red)]'}>{tagLabel[s.group]}</span>
        </div>
      </div>

        {/* Counter sits inside the scooped corner */}
        <div className="pointer-events-none absolute bottom-3 left-5 md:bottom-5 md:left-10">
          <p className="display text-[26px] leading-none text-[var(--red)] md:text-[50px]">{String(i + 1).padStart(2, '0')}</p>
          <p className="mt-1.5 text-[12px] text-[var(--mute)] md:mt-2 md:text-[13px]">of {String(n).padStart(2, '0')}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pt-8 md:px-10 md:pt-10">
        <div key={i} className="grid grid-cols-12 gap-x-6 gap-y-4">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">{s.sector}</p>
              <p className="mt-1 text-[15px]">{s.place}</p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-5">
            <Reveal delay={80}>
              <h2 className="display text-[24px] md:text-[32px] xl:text-[38px]">{s.title}</h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-4">
            <Reveal delay={160}>
              <p className="max-w-[44ch] text-[15.5px] leading-relaxed text-[var(--mute)]">{s.body}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="text-[14px] font-medium">{s.spec}</span>
                <a href={s.cta?.href ?? '#projects'} className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--red)]">
                  <span className="link-u">{s.cta?.label ?? 'View project'}</span> <Arrow />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Progress, grouped: regional first, then global landmarks */}
        <div className="mt-8 flex items-center gap-4 md:mt-12 md:items-end">
          <div className="flex min-w-0 flex-1 gap-2 md:gap-3">
            {heroSlides.map((sl, k) => (
              <button
                key={sl.img}
                onClick={() => go(k)}
                className="group min-w-0 flex-1 py-4 text-left md:py-0"
                aria-label={`Show ${sl.title}`}
                aria-current={k === i}
              >
                {k === 0 || heroSlides[k - 1].group !== sl.group ? (
                  <span className="mb-2 hidden text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[var(--mute)] md:block">
                    {groupLabel[sl.group]}
                  </span>
                ) : (
                  <span className="mb-2 hidden h-[17px] md:block" />
                )}
                <span className="relative block h-[2px] overflow-hidden bg-[var(--line)]">
                  {k < i && <span className="absolute inset-0 bg-[var(--ink)]" />}
                  {k === i && (
                    <span
                      key={`${i}-${paused}`}
                      className={`absolute inset-0 bg-[var(--red)] ${paused ? '' : 'fill'}`}
                      style={{ ['--dur' as string]: `${DUR}ms`, transform: paused ? 'scaleX(1)' : undefined }}
                    />
                  )}
                </span>
                <span
                  className={`mt-3 hidden truncate text-[13px] transition-colors md:block ${
                    k === i ? 'text-[var(--ink)]' : 'text-[var(--mute)] group-hover:text-[var(--ink)]'
                  }`}
                >
                  {sl.short}
                </span>
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-2 md:mb-[22px]">
            <button
              onClick={() => go(i - 1)}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--line)] transition-colors hover:border-[var(--ink)]"
            >
              <Arrow className="rotate-180" />
            </button>
            <button
              onClick={() => go(i + 1)}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-[3px] bg-[var(--ink)] text-white transition-colors hover:bg-[var(--red)]"
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setOn(true), 40)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <div className={`rise ${on ? 'on' : ''}`} style={{ transitionDelay: `${delay + 250}ms` }}>
      {children}
    </div>
  )
}

/** Persistent statement above the project slider: the Saudi factory is the first thing people read. */
function MadeInSaudi() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setOn(true), 60)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-6 px-5 pb-10 pt-10 md:px-10 md:pb-14 md:pt-16">
      <h1 className={`rise display col-span-12 text-[30px] leading-[1.08] sm:text-[42px] lg:col-span-7 xl:text-[56px] ${on ? 'on' : ''}`}>
        LED walls,
        <br />
        made in <span className="text-[var(--red)] lg:whitespace-nowrap">Saudi Arabia.</span>
      </h1>
      <div className={`rise col-span-12 self-end lg:col-span-4 lg:col-start-9 ${on ? 'on' : ''}`} style={{ transitionDelay: '120ms' }}>
        <p className="max-w-[46ch] text-[16.5px] leading-relaxed text-[var(--mute)]">
          With our own production facility in the Kingdom, we make LED video walls for customers across the region, backed by Leyard's 30+
          years of display experience.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href="#made-in-saudi"
            className="inline-flex h-12 items-center gap-3 rounded-[3px] bg-[var(--red)] px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-[#93202a]"
          >
            Our Saudi factory <Arrow />
          </a>
          <a href="#projects" className="inline-flex min-h-11 items-center gap-2 text-[14.5px] font-medium">
            <span className="link-u">See projects in the region</span> <Arrow />
          </a>
        </div>
      </div>
    </div>
  )
}
