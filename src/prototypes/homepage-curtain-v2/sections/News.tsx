import { news, type NewsItem } from '../data'
import { Arrow, Confirm, photo, useInView } from '../ui'

/*
 * News and events on a time ruler, drawn like a dimension line: items hang
 * above and below it, each tied to its point on the ruler by a leader line.
 */

const items = [...news].reverse() // oldest first, left to right

function Entry({ n }: { n: NewsItem }) {
  return (
    <article className="group">
      <a href="#news" className="block">
        <div className="overflow-hidden">
          <img src={photo(n.photo)} alt="" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
        </div>
        <p className="hv-small mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className={n.kind === 'Event' ? 'font-semibold text-[var(--hv-red)]' : 'font-semibold'}>{n.kind}</span>
          <span className="text-[var(--hv-mute)]">
            {n.date}
            {n.place ? `, ${n.place}` : ''}
          </span>
          {n.dateNote && <Confirm>{n.dateNote}</Confirm>}
        </p>
        <h3 className="hv-display mt-2 text-[clamp(15px,1.15vw,18px)] leading-[1.25] transition-colors group-hover:text-[var(--hv-red)]">{n.title}</h3>
        <p className="hv-small mt-2 max-w-[38ch] text-[var(--hv-mute)]">{n.text}</p>
      </a>
    </article>
  )
}

export default function News() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section id="news" className="bg-[var(--hv-white)] py-28 md:py-36" aria-labelledby="news-h">
      <div className="hv-wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="news-h" className="hv-display hv-t-l">
            News and events
          </h2>
          <a href="#news" className="hv-link inline-flex items-center gap-2 text-[var(--hv-red)]">
            All news and events <Arrow />
          </a>
        </div>

        {/* wide: a horizontal ruler */}
        <div ref={ref} className="mt-16 hidden lg:block">
          <div className="grid grid-cols-11 gap-x-6">
            {items.map((n, k) =>
              k % 2 === 0 ? (
                <div key={n.title} className="flex flex-col" style={{ gridColumn: `${1 + 2 * k} / span 3`, gridRow: 1 }}>
                  <Entry n={n} />
                  <div className="ms-0 mt-6 h-10 w-px flex-1 bg-[var(--hv-navy)]/40" style={{ minHeight: 40 }} />
                </div>
              ) : null,
            )}
          </div>

          {/* the ruler */}
          <div className="relative h-14">
            <div
              className="absolute left-0 top-1/2 h-px origin-left bg-[var(--hv-navy)] transition-transform duration-[1.6s] ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ width: '100%', transform: inView ? 'scaleX(1)' : 'scaleX(0)' }}
            />
            <div className="absolute inset-0 grid grid-cols-11 gap-x-6">
              {items.map((n, k) => (
                <div key={n.title} className="relative" style={{ gridColumn: `${1 + 2 * k} / span 1`, gridRow: 1 }}>
                  <span className={`absolute left-[-5px] top-1/2 block h-[11px] w-[11px] -translate-y-1/2 border border-[var(--hv-navy)] ${k === items.length - 1 ? 'bg-[var(--hv-red)] border-[var(--hv-red)]' : 'bg-white'}`} />
                </div>
              ))}
            </div>
            {/* years: 2024 from the start, 2025 from the tick between the third and fourth item */}
            <span className="hv-display absolute left-4 top-[calc(50%+10px)] text-[12px]">2024</span>
            <div className="absolute inset-0 grid grid-cols-11 gap-x-6" aria-hidden>
              <div className="relative" style={{ gridColumn: '6 / span 1', gridRow: 1 }}>
                <span className="absolute left-1/2 top-1/2 h-6 w-px -translate-y-1/2 bg-[var(--hv-navy)]" />
                <span className="hv-display absolute left-[calc(50%+10px)] top-[calc(50%+10px)] text-[12px]">2025</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-11 gap-x-6">
            {items.map((n, k) =>
              k % 2 === 1 ? (
                <div key={n.title} className="flex flex-col" style={{ gridColumn: `${1 + 2 * k} / span 3`, gridRow: 1 }}>
                  <div className="mb-6 h-10 w-px bg-[var(--hv-navy)]/40" />
                  <Entry n={n} />
                </div>
              ) : null,
            )}
          </div>

        </div>

        {/* narrow: a vertical ruler */}
        <ol className="relative mt-12 space-y-14 border-l border-[var(--hv-navy)] pl-7 lg:hidden">
          {[...items].reverse().map((n, k) => (
            <li key={n.title} className="relative">
              <span className={`absolute -left-[34px] top-1 block h-[11px] w-[11px] border ${k === 0 ? 'border-[var(--hv-red)] bg-[var(--hv-red)]' : 'border-[var(--hv-navy)] bg-white'}`} aria-hidden />
              <Entry n={n} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
