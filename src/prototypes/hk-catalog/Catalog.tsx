import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { categories, products, type CategoryId, type Product } from './data'

type Env = 'all' | 'indoor' | 'outdoor'

export function Catalog({ tab, setTab }: { tab: CategoryId | 'all'; setTab: (t: CategoryId | 'all') => void }) {
  const [env, setEnv] = useState<Env>('all')

  const list = useMemo(
    () =>
      products.filter(
        (p) =>
          (tab === 'all' || p.category === tab) &&
          (env === 'all' || (env === 'indoor' ? p.env !== 'Outdoor' : p.env !== 'Indoor')),
      ),
    [tab, env],
  )
  const visible = useMemo(() => new Set(list.map((p) => p.id)), [list])

  // On every filter change: keep the chosen tab inside the (scrollable) strip, and if the reader
  // was deep in the grid, bring its top back under the sticky bar so a shorter list never
  // leaves them below the section.
  const strip = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const first = useRef(true)
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    const st = strip.current, active = st?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (st && active) {
      const l = active.offsetLeft - st.offsetLeft, r = l + active.offsetWidth
      if (l < st.scrollLeft) st.scrollTo({ left: l - 16 })
      else if (r > st.scrollLeft + st.clientWidth) st.scrollTo({ left: r - st.clientWidth + 16 })
    }
    // where the bar sits once stuck (it may have scrolled away with the section if the list just got shorter)
    const b = bar.current
    const barBottom = b ? parseFloat(getComputedStyle(b).top) + b.offsetHeight : 0
    const top = grid.current?.getBoundingClientRect().top ?? 0
    if (top < barBottom) {
      // grid top lands just under the sticky bar (above the "n series" row)
      const y = window.scrollY + top - barBottom - 64
      window.scrollTo({ top: y })
      // the browser's scroll anchoring can nudge it back after the list shrinks; reassert next frame
      requestAnimationFrame(() => window.scrollTo({ top: y }))
    }
  }, [tab, env])

  const meta = tab === 'all' ? null : categories.find((c) => c.id === tab)!
  const tabs: { id: CategoryId | 'all'; label: string; n: number }[] = [
    { id: 'all', label: 'All', n: products.length },
    ...categories.map((c) => ({ id: c.id, label: c.label, n: products.filter((p) => p.category === c.id).length })),
  ]

  return (
    <section id="products" className="scroll-mt-[68px] bg-white pt-20 pb-24 md:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <h2 className="display max-w-[16ch] text-[30px] sm:text-[40px] lg:text-[52px]">Our products</h2>
        <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-[var(--ink-2)]">
          Leyard and Planar LED, LCD and cinema walls, sold, installed and serviced from Riyadh.
          Our Saudi plant covers LED from 0.9 to 3.9 mm.
        </p>
      </div>

      {/* Category switcher: sticks under the header while you browse */}
      <div ref={bar} className="sticky top-[68px] z-30 mt-10 border-y border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-[1360px] items-stretch px-5 lg:px-10">
          <div ref={strip} role="tablist" aria-label="Product categories" className="no-scrollbar -mb-px flex flex-1 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`relative flex shrink-0 items-baseline gap-1.5 px-4 py-4 text-[14.5px] whitespace-nowrap transition-colors first:pl-0 ${
                  tab === t.id ? 'font-semibold text-[var(--ink)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                {t.label}
                <span className={`num text-[11px] ${tab === t.id ? 'text-[var(--red)]' : 'text-[var(--ink-3)]'}`}>{t.n}</span>
                <span
                  className={`absolute bottom-0 right-4 h-[2px] bg-[var(--red)] transition-transform ${
                    tab === t.id ? 'scale-x-100' : 'scale-x-0'
                  } ${t.id === 'all' ? 'left-0' : 'left-4'}`}
                />
              </button>
            ))}
          </div>
          <div className="hidden items-center gap-1 border-l border-[var(--line)] pl-5 md:flex" role="group" aria-label="Environment">
            {(['all', 'indoor', 'outdoor'] as Env[]).map((e) => (
              <button
                key={e}
                onClick={() => setEnv(e)}
                aria-pressed={env === e}
                className={`h-8 rounded-[3px] px-3 text-[13px] capitalize ${
                  env === e ? 'bg-[var(--ink)] text-white' : 'text-[var(--ink-2)] hover:bg-[var(--mist)]'
                }`}
              >
                {e === 'all' ? 'Any' : e}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3 py-6">
          <p className="text-[14px] text-[var(--ink-2)]">
            <span className="num font-semibold text-[var(--ink)]">{list.length}</span> series
            {meta && <span className="hidden sm:inline"> · {meta.blurb}</span>}
          </p>
          <div className="flex gap-1 md:hidden" role="group" aria-label="Environment">
            {(['all', 'indoor', 'outdoor'] as Env[]).map((e) => (
              <button
                key={e}
                onClick={() => setEnv(e)}
                aria-pressed={env === e}
                className={`h-8 rounded-[3px] px-2.5 text-[12.5px] capitalize ${env === e ? 'bg-[var(--ink)] text-white' : 'text-[var(--ink-2)] bg-[var(--mist)]'}`}
              >
                {e === 'all' ? 'Any' : e}
              </button>
            ))}
          </div>
        </div>

        <ul ref={grid} className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--line)] lg:grid-cols-3 xl:grid-cols-4">
          {/* All cards stay mounted; filters only toggle visibility, so images never reload. */}
          {products.map((p) => (
            <li key={p.id} className={`card-in bg-white ${visible.has(p.id) ? '' : 'hidden'}`}>
              <ProductCard p={p} />
            </li>
          ))}
          {list.length === 0 && (
            <li className="col-span-full bg-white px-6 py-16 text-center text-[15px] text-[var(--ink-2)]">
              No {env} series in this category yet.{' '}
              <button className="font-semibold text-[var(--red)]" onClick={() => setEnv('all')}>Show all</button>
            </li>
          )}
          {/* fill the last row so the hairline grid stays clean */}
          {list.length % 2 === 1 && <li aria-hidden className="bg-white lg:hidden" />}
          {Array.from({ length: (3 - (list.length % 3)) % 3 }).map((_, i) => (
            <li key={`t${i}`} aria-hidden className="hidden bg-white lg:block xl:hidden" />
          ))}
          {Array.from({ length: (4 - (list.length % 4)) % 4 }).map((_, i) => (
            <li key={`f${i}`} aria-hidden className="hidden bg-white xl:block" />
          ))}
        </ul>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          <a href="#contact" className="group bg-white p-6 hover:bg-[var(--mist)]">
            <p className="text-[16px] font-semibold">Not sure which pitch?</p>
            <p className="mt-1.5 text-[14px] text-[var(--ink-2)]">Send us the room size and viewing distance. Our Riyadh team sizes the wall with you.</p>
            <p className="mt-4 text-[13px] font-semibold text-[var(--red)]">Ask an engineer →</p>
          </a>
          <a href="#" className="group bg-white p-6 hover:bg-[var(--mist)]">
            <p className="text-[16px] font-semibold">Brochures and spec sheets</p>
            <p className="mt-1.5 text-[14px] text-[var(--ink-2)]">Download data sheets, drawings and brochures for every series.</p>
            <p className="mt-4 text-[13px] font-semibold text-[var(--red)]">Go to downloads →</p>
          </a>
          <a href="#" className="group bg-white p-6 hover:bg-[var(--mist)]">
            <p className="text-[16px] font-semibold">EverCare™ lifetime warranty</p>
            <p className="mt-1.5 text-[14px] text-[var(--ink-2)]">Available on select series made by Leyard Saudi Arabia.</p>
            <p className="mt-4 text-[13px] font-semibold text-[var(--red)]">Warranty policy →</p>
          </a>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ p }: { p: Product }) {
  return (
    <a href="#" className="group flex h-full flex-col p-3.5 sm:p-6">
      <div className="relative flex aspect-[4/3] items-center justify-center">
        <img
          src={p.img}
          alt={`${p.brand} ${p.name}`}
          className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {p.tag && (
          <span className="absolute left-0 top-0 rounded-[2px] bg-[var(--ink)] px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-white">
            {p.tag}
          </span>
        )}
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-3 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-3)]">
        <span>{p.brand}</span>
        <span className="hidden sm:inline">{p.env}</span>
      </div>
      <h3 className="mt-1 text-[15px] leading-tight font-semibold sm:text-[19px] tracking-[-0.01em] group-hover:text-[var(--red)]">{p.name}</h3>
      <p className="mt-1 hidden text-[14px] leading-snug text-[var(--ink-2)] sm:block">{p.line}</p>

      <dl className="mt-auto pt-4 text-[12px] sm:pt-5 sm:text-[13px]">
        <div className="border-t border-[var(--line)] pt-3">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
            <dt className="text-[var(--ink-3)]">{p.pitch ? 'Pixel pitch' : p.specLabel}</dt>
            <dd className="num font-semibold sm:text-right">{p.pitch ? `${p.pitch[0]}–${p.pitch[1]} mm` : p.specValue}</dd>
          </div>
          {p.pitch && <div className="hidden sm:block"><PitchScale range={p.pitch} /></div>}
        </div>
        <div className="mt-3 hidden items-baseline justify-between gap-3 border-t border-[var(--line)] pt-3 sm:flex">
          <dt className="text-[var(--ink-3)]">Use</dt>
          <dd className="text-right">{p.use}</dd>
        </div>
      </dl>
    </a>
  )
}

/* Pitch on a log scale from 0.7 to 10 mm, so 0.9 and 1.8 mm don't collapse into one point. */
const MIN = Math.log(0.7)
const MAX = Math.log(10)
const pos = (v: number) => ((Math.log(v) - MIN) / (MAX - MIN)) * 100

function PitchScale({ range }: { range: [number, number] }) {
  return (
    <div className="mt-2.5" aria-hidden>
      <div className="relative h-[6px]">
        <div className="absolute inset-x-0 top-[2px] h-[2px] bg-[var(--line)]" />
        {[1, 2.5, 5, 10].map((t) => (
          <div key={t} className="absolute top-0 h-[6px] w-px bg-[var(--line-2)]" style={{ left: `${pos(t)}%` }} />
        ))}
        <div
          className="absolute top-[1px] h-[4px] bg-[var(--ink)]"
          style={{ left: `${pos(range[0])}%`, width: `${pos(range[1]) - pos(range[0])}%` }}
        />
      </div>
      <div className="num relative mt-1 h-3 text-[10px] text-[var(--ink-3)]">
        {[1, 2.5, 5, 10].map((t) => (
          <span key={t} className="absolute -translate-x-1/2 last:-translate-x-full" style={{ left: `${pos(t)}%` }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
