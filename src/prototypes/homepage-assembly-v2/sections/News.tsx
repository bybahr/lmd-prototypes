import { news, type NewsItem } from '../data'
import { useInView, useMedia } from '../lib/hooks'

/*
 * 9. News and events, as a dimensioned timeline. The years are dimension spans along one axis; each story
 * hangs from its date on a leader line, like the callouts on the hero's drawing, on one of two tiers so the
 * real event photos never collide. Phone: the same axis, turned vertical.
 */

const T0 = 2024
const T1 = 2026
const TIER = [44, 330] // leader length per tier, px

function Card({ n }: { n: NewsItem }) {
  return (
    <a href="#news" className="group block">
      {n.photo ? (
        <div className="overflow-hidden rounded-[3px]" style={{ aspectRatio: '3 / 2' }}>
          <img src={n.photo} alt={n.alt} className="ph transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
        </div>
      ) : (
        <div className="scoop scoop--br flex flex-col justify-between bg-[var(--paper)] p-5" style={{ aspectRatio: '3 / 2', ['--scoop-to' as string]: '56px' }}>
          <span className="v-num" style={{ fontSize: 'clamp(40px, 4vw, 64px)' }}>
            30
          </span>
          <span className="t-small">1995–2025</span>
        </div>
      )}
      <p className="t-small mt-4 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="font-semibold text-[var(--red)]">{n.kind}</span>
        <span>·</span>
        <span>{n.date}</span>
        {n.place && (
          <>
            <span>·</span>
            <span>{n.place}</span>
          </>
        )}
        {n.dateConfirm && <span className="confirm ms-1">Date to confirm</span>}
      </p>
      <h3 className="t-title mt-2 group-hover:text-[var(--red)]">{n.title}</h3>
    </a>
  )
}

export default function News() {
  const desktop = useMedia('(min-width: 1024px)')
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const x = (t: number) => ((t - T0) / (T1 - T0)) * 100

  return (
    <section id="news" aria-labelledby="news-h" className="border-t border-[var(--line)] pb-24 pt-20 lg:pb-36 lg:pt-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="news-h" className="v-d1">
            News and events
          </h2>
          <a href="#news" className="lnk self-start sm:self-auto">
            All news
          </a>
        </div>

        {desktop ? (
          <div ref={ref} className="relative mt-20" style={{ height: TIER[1] + 380 }}>
            {/* the axis, with each year as a dimension span */}
            <div className="absolute inset-x-0 top-0">
              {[2024, 2025].map((y) => (
                <div key={y} className="absolute top-0" style={{ left: `${x(y)}%`, width: `${x(y + 1) - x(y)}%` }}>
                  <span className="absolute left-0 top-[-14px] h-7 w-px bg-[var(--ink)]" />
                  <span className="absolute inset-x-0 top-0 h-px bg-[var(--ink)]" />
                  <span className="absolute left-1/2 top-[-34px] -translate-x-1/2 bg-white px-3 text-[13px] font-semibold tabular-nums">{y}</span>
                </div>
              ))}
              <span className="absolute right-0 top-[-14px] h-7 w-px bg-[var(--ink)]" />
              <span className="absolute right-[-4px] top-[16px] text-[12px] text-[var(--ink-2)]">2026</span>
            </div>

            {news.map((n, i) => {
              const tier = TIER[i % 2]
              const left = x(n.t)
              const flip = left > 80 // keep the last cards inside the column
              return (
                <div key={n.title} className="absolute top-0" style={{ left: `${left}%` }}>
                  {/* date point and leader */}
                  <span className="absolute left-[-4px] top-[-4px] h-[9px] w-[9px] rotate-45 bg-[var(--red)]" />
                  <span
                    className="absolute left-0 top-0 w-px origin-top bg-[var(--ink)]"
                    style={{ height: tier, transform: `scaleY(${inView ? 1 : 0})`, transition: `transform .9s cubic-bezier(.22,1,.36,1) ${0.1 * i}s` }}
                  />
                  <div
                    className={`rise absolute w-[clamp(220px,19vw,300px)] ${inView ? 'is-in' : ''}`}
                    style={{ top: tier + 18, [flip ? 'right' : 'left']: 0, ['--d' as string]: `${0.2 + 0.1 * i}s` }}
                  >
                    <Card n={n} />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <ol className="relative mt-12 border-l border-[var(--ink)] ps-7">
            {news.map((n) => (
              <li key={n.title} className="relative pb-14 last:pb-0">
                <span className="absolute left-[-33px] top-1 h-[9px] w-[9px] rotate-45 bg-[var(--red)]" />
                <Card n={n} />
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
