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
  const regionalCount = heroSlides.filter((x) => x.group === 'Regional').length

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
        className="scoop-bl relative h-[52vh] min-h-[340px] w-full overflow-hidden bg-[var(--ink)] md:h-[70vh] md:max-h-[780px] md:min-h-[520px] [--r:96px] md:[--r:164px]"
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
                alt={`${sl.title}, ${sl.place}`}
                className="h-full w-full object-cover"
                loading={k === 0 ? 'eager' : 'lazy'}
              />
            </div>
          )
        })}
        {/* Group marker sits on the image edge, flat, not over the middle of the picture */}
        <div className="absolute right-0 top-0 z-10 bg-white px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] md:px-5 md:py-3">
          <span className={s.group === 'Regional' ? 'text-[var(--red)]' : 'text-[var(--ink)]'}>{s.group === 'Regional' ? 'Regional project' : 'Global landmark'}</span>
        </div>
      </div>

        {/* Counter sits inside the scooped corner */}
        <div className="pointer-events-none absolute bottom-3 left-4 md:bottom-5 md:left-7">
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
                <a href="#projects" className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--red)]">
                  <span className="link-u">View project</span> <Arrow />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Progress, grouped: regional first, then global landmarks */}
        <div className="mt-10 flex items-end gap-4 md:mt-12">
          <div className="flex min-w-0 flex-1 gap-2 md:gap-3">
            {heroSlides.map((sl, k) => (
              <button
                key={sl.img}
                onClick={() => go(k)}
                className="group min-w-0 flex-1 text-left"
                aria-label={`Show ${sl.title}`}
                aria-current={k === i}
              >
                {(k === 0 || k === regionalCount) && (
                  <span className="mb-2 hidden text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[var(--mute)] md:block">
                    {k === 0 ? 'Regional' : 'Global'}
                  </span>
                )}
                {k !== 0 && k !== regionalCount && <span className="mb-2 hidden h-[17px] md:block" />}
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

const saudiFacts = [
  { t: 'Made in the Kingdom', d: 'Our own production facility in Saudi Arabia makes LED video walls for the region.' },
  { t: 'Made in Saudi · Vision 2030', d: 'A joint venture with Saudi Engineer Holding Group, which holds 51%.' },
  { t: 'Delivered within weeks', d: 'Producing locally keeps pricing steady and lead times short.' },
  { t: 'Local sales and service', d: 'Every project is backed by our teams in Saudi Arabia.' },
]

/** Persistent statement above the project slider: the Saudi factory is the first thing people read. */
function MadeInSaudi() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setOn(true), 60)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-8 px-5 pb-8 pt-8 md:px-10 md:pb-12 md:pt-14">
      <div className={`rise col-span-12 lg:col-span-6 ${on ? 'on' : ''}`}>
        <h1 className="display text-[30px] leading-[1.08] sm:text-[40px] xl:text-[54px]">
          LED walls,
          <br />
          made in <span className="text-[var(--red)]">Saudi Arabia.</span>
        </h1>
        <p className="mt-5 max-w-[48ch] text-[16.5px] leading-relaxed text-[var(--mute)]">
          With our own production facility in the Kingdom, we make LED video walls for customers across the region, backed by Leyard's 30+
          years of display experience.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href="#made-in-saudi"
            className="inline-flex h-11 items-center gap-3 rounded-[3px] bg-[var(--red)] px-5 text-[14.5px] font-medium text-white transition-colors hover:bg-[#93202a]"
          >
            Our Saudi factory <Arrow />
          </a>
          <a href="#projects" className="inline-flex items-center gap-2 text-[14.5px] font-medium">
            <span className="link-u">See projects in the region</span> <Arrow />
          </a>
        </div>
      </div>
      <dl className="col-span-12 grid grid-cols-2 gap-x-5 gap-y-6 self-end lg:col-span-5 lg:col-start-8 lg:gap-x-8 lg:gap-y-8">
        {saudiFacts.map((f, k) => (
          <div
            key={f.t}
            className={`rise border-t pt-4 ${k === 0 ? 'border-[var(--red)]' : 'border-[var(--ink)]'} ${on ? 'on' : ''}`}
            style={{ transitionDelay: `${150 + k * 80}ms` }}
          >
            <dt className="text-[15px] font-semibold leading-snug md:text-[16.5px]">{f.t}</dt>
            <dd className="mt-1.5 text-[13.5px] leading-snug text-[var(--mute)] md:text-[14.5px]">{f.d}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
