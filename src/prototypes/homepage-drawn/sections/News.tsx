import type { CSSProperties } from 'react'
import { news } from '../data'
import { Arrow, Confirm, InView, Photo, photo } from '../ui'

/*
 * News and events on a time line drawn like a dimension line: it draws in from the left,
 * each item hangs from a tick, and the line runs on to the next event.
 */
export default function News() {
  return (
    <section id="news" className="bg-white pb-24 lg:pb-36">
      <InView className="wrap" threshold={0.15}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="hd-display t-l rise">News and events</h2>
          <a href="#news" className="lnk rise" style={{ '--d': '0.1s' } as CSSProperties}>
            All news <Arrow />
          </a>
        </div>

        {/* Desktop: horizontal line with ticks */}
        <div className="relative mt-14 hidden lg:block">
          <div className="absolute inset-x-0 top-[34px] h-px">
            <span className="bar-draw absolute inset-0 bg-[var(--hd-navy)]" />
          </div>
          <div className="grid grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,0.6fr)] gap-8">
            {news.map((n, i) => (
              <article key={n.title} className="group">
                <div className="rise relative h-[68px]" style={{ '--d': `${0.25 + i * 0.15}s` } as CSSProperties}>
                  <span className="hd-display text-[15px]">{n.date}</span>
                  <span className="absolute left-0 top-[28px] h-[13px] w-px bg-[var(--hd-navy)]" />
                  <span className="absolute left-0 top-[41px] h-[27px] w-px bg-[var(--hd-line)]" />
                </div>
                <div className="rise" style={{ '--d': `${0.35 + i * 0.15}s` } as CSSProperties}>
                  <Photo src={photo(n.photo)} alt={n.title} ratio="4 / 3" corner={i === news.length - 1 ? 'tr' : undefined} size="s" />
                  <p className="t-cap mute mt-4">
                    {n.kind} · {n.place}
                  </p>
                  <h3 className="t-s mt-1.5 font-semibold group-hover:text-[var(--hd-red)]">
                    <a href="#news">{n.title}</a>
                  </h3>
                  <p className="t-small mute mt-2">{n.text}</p>
                </div>
              </article>
            ))}
            <div className="rise relative" style={{ '--d': '1s' } as CSSProperties}>
              <span className="hd-display text-[15px] text-[var(--hd-red)]">Next</span>
              <span className="absolute left-0 top-[28px] h-[13px] w-px bg-[var(--hd-red)]" />
              <p className="t-small mt-[52px] max-w-[18ch]">
                The next show we’ll be at, with dates and stand number. <Confirm />
              </p>
            </div>
          </div>
        </div>

        {/* Phone and tablet: vertical line */}
        <ol className="relative mt-12 border-s border-[var(--hd-navy)] ps-6 lg:hidden">
          {news.map((n) => (
            <li key={n.title} className="relative pb-12">
              <span className="absolute -start-[30px] top-[7px] h-px w-[13px] bg-[var(--hd-navy)]" />
              <p className="hd-display text-[14px]">{n.date}</p>
              <div className="mt-4 max-w-[520px]">
                <Photo src={photo(n.photo)} alt={n.title} ratio="16 / 10" />
              </div>
              <p className="t-cap mute mt-3">
                {n.kind} · {n.place}
              </p>
              <h3 className="t-s mt-1 font-semibold">{n.title}</h3>
              <p className="t-small mute mt-1.5">{n.text}</p>
            </li>
          ))}
          <li className="relative">
            <span className="absolute -start-[30px] top-[7px] h-px w-[13px] bg-[var(--hd-red)]" />
            <p className="hd-display text-[14px] text-[var(--hd-red)]">Next</p>
            <p className="t-small mt-2">
              The next show we’ll be at. <Confirm />
            </p>
          </li>
        </ol>
      </InView>
    </section>
  )
}
