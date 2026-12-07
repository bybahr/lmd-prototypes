import { news, type NewsItem } from '../data'
import { useInView, useMedia } from '../lib/hooks'

/*
 * 9. News and events, as a dimensioned timeline. The years are dimension spans along one axis; each story
 * hangs from its date on a leader line, like the callouts on the hero's drawing, alternately above and below
 * the axis so no line ever crosses a photo. Phone: the same axis, turned vertical.
 */

const T0 = 2024
const T1 = 2026
const ROW = 400 // height of the band above and below the axis

// a leader line from the date on the axis to the story, like the hero's callouts
function Leader({ up, show, i }: { up?: boolean; show: boolean; i: number }) {
  return (
    <span
      className={`absolute left-0 h-[44px] w-px bg-[var(--ink)] ${up ? 'bottom-0 origin-bottom' : 'top-0 origin-top'}`}
      style={{ transform: `scaleY(${show ? 1 : 0})`, transition: `transform .8s cubic-bezier(.22,1,.36,1) ${0.08 * i}s` }}
    />
  )
}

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
          <div ref={ref} className="relative mt-16">
            {/* stories above the axis */}
            <div className="relative" style={{ height: ROW }}>
              {news.map((n, i) =>
                i % 2 === 0 ? (
                  <div key={n.title} className="absolute bottom-0" style={{ left: `${x(n.t)}%` }}>
                    <div className={`rise absolute bottom-[56px] left-0 w-[clamp(220px,18vw,280px)] ${inView ? 'is-in' : ''}`} style={{ ['--d' as string]: `${0.15 + 0.1 * i}s` }}>
                      <Card n={n} />
                    </div>
                    <Leader up show={inView} i={i} />
                  </div>
                ) : null,
              )}
            </div>
            {/* the axis, with each year as a dimension span */}
            <div className="relative h-px">
              {[2024, 2025].map((y) => (
                <div key={y} className="absolute top-0" style={{ left: `${x(y)}%`, width: `${x(y + 1) - x(y)}%` }}>
                  <span className="absolute left-0 top-[-14px] h-7 w-px bg-[var(--ink)]" />
                  <span className="absolute inset-x-0 top-0 h-px bg-[var(--ink)]" />
                  <span className="absolute left-1/2 top-[-10px] -translate-x-1/2 bg-white px-3 text-[13px] font-semibold tabular-nums">{y}</span>
                </div>
              ))}
              <span className="absolute right-0 top-[-14px] h-7 w-px bg-[var(--ink)]" />
              {news.map((n) => (
                <span key={n.title} className="absolute top-[-4px] h-[9px] w-[9px] -translate-x-1/2 rotate-45 bg-[var(--red)]" style={{ left: `${x(n.t)}%` }} />
              ))}
            </div>
            {/* stories below the axis */}
            <div className="relative" style={{ height: ROW }}>
              {news.map((n, i) =>
                i % 2 === 1 ? (
                  <div key={n.title} className="absolute top-0" style={{ left: `${x(n.t)}%` }}>
                    <Leader show={inView} i={i} />
                    <div className={`rise absolute left-0 top-[56px] w-[clamp(220px,18vw,280px)] ${inView ? 'is-in' : ''}`} style={{ ['--d' as string]: `${0.15 + 0.1 * i}s` }}>
                      <Card n={n} />
                    </div>
                  </div>
                ) : null,
              )}
            </div>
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
