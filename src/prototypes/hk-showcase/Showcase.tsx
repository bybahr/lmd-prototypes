import { useEffect, useRef, useState } from 'react'
import { globalProjects, regionalProjects } from './data'
import type { Project } from './data'
import { Arrow } from './Header'
import { usePreload } from './hooks'

type Entry = Project & { chapter: 0 | 1; idx: number; of: number }

const entries: Entry[] = [
  ...regionalProjects.map((p, k) => ({ ...p, chapter: 0 as const, idx: k, of: regionalProjects.length })),
  ...globalProjects.map((p, k) => ({ ...p, chapter: 1 as const, idx: k, of: globalProjects.length })),
]

const chapters = ['Regional projects', 'Global landmarks']

export default function Showcase() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  usePreload(entries.map((e) => e.img))

  // Active caption = the last one whose top has crossed the middle of the viewport.
  // Read on every animation frame while scrolling, so the photo follows the text exactly.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.5
      let k = 0
      refs.current.forEach((el, idx) => {
        if (el && el.getBoundingClientRect().top <= line) k = idx
      })
      setActive(k)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const a = entries[active]

  return (
    <section id="projects" className="mx-auto max-w-[1440px] px-5 md:px-10">
      <div className="grid grid-cols-12 gap-x-6 border-t border-[var(--line)] pt-16 md:pt-24">
        <h2 className="display col-span-12 text-[28px] md:text-[44px] lg:col-span-7 xl:text-[52px]">
          Close to home,
          <br />
          proven worldwide.
        </h2>
        <p className="col-span-12 mt-6 max-w-[46ch] text-[16.5px] leading-relaxed text-[var(--mute)] lg:col-span-4 lg:col-start-9 lg:mt-3">
          Our work in Saudi Arabia and the Gulf comes first. Behind it stand the Leyard landmarks: stadiums, stages and cities around the
          world.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-x-6 md:mt-20">
        {/* Sticky photo, desktop */}
        <div className="col-span-7 hidden lg:block">
          <div className="sticky top-[96px] flex h-[calc(100vh-128px)] max-h-[780px] flex-col">
            <div className="scoop-tr relative min-h-0 flex-1 overflow-hidden bg-[var(--soft)] [--r:96px]">
              {entries.map((e, k) => (
                <div
                  key={e.img + k}
                  className="absolute inset-0"
                  style={{ opacity: k === active ? 1 : 0, zIndex: k === active ? 1 : 0 }}
                  aria-hidden={k !== active}
                >
                  <img src={e.img} alt={`${e.title}, ${e.place}`} className="h-full w-full object-cover" decoding="async" />
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-6">
              {chapters.map((c, ci) => {
                const list = ci === 0 ? regionalProjects : globalProjects
                const on = a.chapter === ci
                return (
                  <div key={c} className={`flex items-center gap-3 transition-opacity duration-150 ${on ? 'opacity-100' : 'opacity-40'}`}>
                    <span className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${on && ci === 0 ? 'text-[var(--red)]' : ''}`}>
                      {c}
                    </span>
                    <span className="flex gap-1">
                      {list.map((_, k) => (
                        <span
                          key={k}
                          className={`h-[3px] w-5 transition-colors duration-150 ${
                            ci < a.chapter || (on && k <= a.idx) ? (ci === 0 ? 'bg-[var(--red)]' : 'bg-[var(--ink)]') : 'bg-[var(--line)]'
                          }`}
                        />
                      ))}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Captions */}
        <div className="col-span-12 lg:col-span-5 lg:pl-6">
          {entries.map((e, k) => (
            <div key={e.title}>
              {e.idx === 0 && (
                <p
                  className={`display text-[15px] md:text-[17px] ${e.chapter === 0 ? 'text-[var(--red)]' : ''} ${
                    k === 0 ? '' : 'mt-24 lg:mt-0'
                  } lg:pt-[14vh]`}
                >
                  {chapters[e.chapter]}
                </p>
              )}
              <article
                ref={(el) => {
                  refs.current[k] = el
                }}
                data-i={k}
                className={`flex flex-col justify-center py-10 transition-opacity duration-150 lg:min-h-[78vh] lg:py-0 ${
                  k === active ? 'lg:opacity-100' : 'lg:opacity-25'
                }`}
              >
                <div className="scoop-tr mb-6 aspect-[4/3] overflow-hidden [--r:48px] lg:hidden">
                  <img src={e.img} alt={`${e.title}, ${e.place}`} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="display text-[14px] text-[var(--mute)]">{String(e.idx + 1).padStart(2, '0')}</span>
                  <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">
                    {e.sector}
                    {e.year ? ` · ${e.year}` : ''}
                  </span>
                </div>
                <h3 className="display mt-4 text-[24px] md:text-[30px]">{e.title}</h3>
                <p className="mt-2 text-[15px] font-medium">{e.place}</p>
                <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-[var(--mute)]">{e.body}</p>
                {e.spec && <p className="mt-4 text-[14px] font-medium">{e.spec}</p>}
                <a href="#" className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--red)]">
                  <span className="link-u">Read the case study</span> <Arrow />
                </a>
              </article>
            </div>
          ))}
          <div className="pb-8 pt-6 lg:pb-[24vh]">
            <a
              href="#"
              className="inline-flex h-12 items-center gap-3 rounded-[3px] border border-[var(--ink)] px-6 text-[14.5px] font-medium transition-colors hover:bg-[var(--ink)] hover:text-white"
            >
              All projects <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
