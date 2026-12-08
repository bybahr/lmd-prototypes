import type { ReactNode } from 'react'
import { industries } from './data'
import { usePreload, useScrollProgress } from './hooks'
import { Arrow } from './Header'

export default function Industries() {
  const HEADER = 72 // sticky header height; the pin sits right under it
  const [ref, p] = useScrollProgress<HTMLDivElement>(HEADER)
  const n = industries.length
  const active = Math.min(n - 1, Math.floor(p * n))
  usePreload(industries.map((it) => it.img))
  const ind = industries[active]

  const jump = (k: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER
    const total = el.offsetHeight - (window.innerHeight - HEADER)
    window.scrollTo({ top: top + ((k + 0.5) / n) * total, behavior: 'smooth' })
  }

  return (
    <section id="solutions" className="mt-16 md:mt-24">
      {/* Desktop: pinned, scroll swaps photo and text */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${n * 85 + 40}vh` }}>
        <div className="sticky top-[72px] h-[calc(100vh-72px)] overflow-hidden">
          <div className="mx-auto flex h-full max-w-[1440px] flex-col px-10 pb-10 pt-10">
            <div className="flex items-end justify-between gap-10 border-t border-[var(--line)] pt-8">
              <h2 className="display text-[30px] xl:text-[40px]">Solutions by industry</h2>
              <ol className="flex gap-1">
                {industries.map((it, k) => (
                  <li key={it.name}>
                    <button
                      onClick={() => jump(k)}
                      aria-label={it.name}
                      aria-current={k === active}
                      className="group flex w-[72px] flex-col gap-2 text-left xl:w-[92px]"
                    >
                      <span className={`display text-[13px] transition-colors ${k === active ? 'text-[var(--red)]' : 'text-[var(--mute)] group-hover:text-[var(--ink)]'}`}>
                        {String(k + 1).padStart(2, '0')}
                      </span>
                      <span className="relative block h-[2px] bg-[var(--line)]">
                        <span
                          className="absolute inset-0 origin-left bg-[var(--red)] "
                          style={{ transform: `scaleX(${k < active ? 1 : k === active ? Math.min(1, p * n - k) : 0})` }}
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 grid min-h-0 flex-1 grid-cols-12 gap-x-6">
              <div className="col-span-5 flex flex-col justify-between pr-8">
                <div key={active}>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">
                    {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                  </p>
                  <Swap>
                    <h3 className="display mt-6 text-[30px] leading-[1.12] xl:text-[38px]">{ind.name}</h3>
                  </Swap>
                  <Swap delay={70}>
                    <p className="mt-6 text-[20px] font-medium">{ind.line}</p>
                    <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-[var(--mute)]">{ind.body}</p>
                  </Swap>
                  <Swap delay={140}>
                    <p className="mt-8 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">Often specified</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {ind.products.map((x) => (
                        <li key={x} className="rounded-[2px] border border-[var(--line)] px-3 py-1.5 text-[13.5px]">
                          {x}
                        </li>
                      ))}
                    </ul>
                  </Swap>
                </div>
                <a href="#" className="inline-flex items-center gap-2 text-[14.5px] font-medium text-[var(--red)]">
                  <span className="link-u">Explore {ind.name.toLowerCase()}</span> <Arrow />
                </a>
              </div>

              <figure className="col-span-7 flex min-h-0 flex-col">
                <div className="scoop-br relative min-h-0 flex-1 overflow-hidden bg-[var(--soft)] [--r:120px]">
                  {industries.map((it, k) => (
                    <div
                      key={it.name}
                      className="absolute inset-0"
                      style={{ opacity: k === active ? 1 : 0, zIndex: k === active ? 1 : 0 }}
                      aria-hidden={k !== active}
                    >
                      <img src={it.img} alt={it.caption} className="h-full w-full object-cover" decoding="async" />
                    </div>
                  ))}
                </div>
                <figcaption className="mt-3 text-[13.5px] text-[var(--mute)]">{ind.caption}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: a swipeable strip, one industry per card */}
      <div className="lg:hidden">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <h2 className="display border-t border-[var(--line)] pt-14 text-[26px] md:text-[34px]">Solutions by industry</h2>
          <p className="mt-4 max-w-[46ch] text-[15.5px] text-[var(--mute)]">Swipe through the spaces we equip most across the Kingdom.</p>
        </div>
        <div className="no-bar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-10">
          {industries.map((it, k) => (
            <article key={it.name} className="w-[82vw] max-w-[420px] shrink-0 snap-start">
              <div className="scoop-br aspect-[4/3] overflow-hidden [--r:56px]">
                <img src={it.img} alt={it.caption} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <p className="display mt-5 text-[12px] text-[var(--red)]">{String(k + 1).padStart(2, '0')}</p>
              <h3 className="display mt-2 text-[19px]">{it.name}</h3>
              <p className="mt-3 text-[15px] font-medium">{it.line}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--mute)]">{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Swap({ children }: { children: ReactNode; delay?: number }) {
  return <div>{children}</div>
}
