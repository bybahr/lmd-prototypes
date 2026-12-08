import { useState } from 'react'
import { P, caseCats, cases, productCats, products } from './data'

/* Two featured cases, set like a magazine spread */
export function Featured() {
  return (
    <section className="pt-28 lg:pt-48">
      <div className="wrap">
        <h2 className="display text-[34px] sm:text-[56px] lg:text-[84px] xl:text-[104px]">
          Featured
          <br className="hidden sm:block" /> <span className="sm:pl-[1.4em]">cases</span>
        </h2>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-16 lg:mt-20 lg:gap-x-8">
          <a href="#" className="zoom group col-span-12 block lg:col-span-7">
            <div className="aspect-[4/5] overflow-hidden bg-[var(--soft)] sm:aspect-[5/4] lg:aspect-[4/5]">
              <img src={P + 'riyadh-university.jpg'} alt="LED wall at a university in Riyadh" className="h-full w-full object-cover object-[50%_40%]" />
            </div>
            <div className="mt-6 grid grid-cols-7 gap-x-6">
              <p className="col-span-2 text-[13px] text-[var(--mute)]">
                Education
                <br />
                Riyadh, 2025
              </p>
              <h3 className="col-span-5 text-[22px] font-medium leading-[1.2] sm:text-[28px]">
                <span className="ulink">Leyard shines at a university in Riyadh, KSA</span>
              </h3>
            </div>
          </a>

          <a href="#" className="zoom group col-span-12 block lg:col-span-5 lg:pt-[38%]">
            <div className="aspect-[3/2] overflow-hidden bg-[var(--soft)]">
              <img src={P + 'riyadh-conference-room.jpg'} alt="LED wall in a high-end conference room in Riyadh" className="h-full w-full object-cover" />
            </div>
            <div className="mt-6">
              <p className="text-[13px] text-[var(--mute)]">Conference · Riyadh, 2025</p>
              <h3 className="mt-2 text-[22px] font-medium leading-[1.2] sm:text-[28px]">
                <span className="ulink">High-end conference room in Riyadh, KSA</span>
              </h3>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

function Tabs<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="noscroll -mx-4 flex gap-6 overflow-x-auto border-b border-[var(--line)] px-4 sm:mx-0 sm:gap-8 sm:px-0">
      {items.map((c) => (
        <button
          key={c}
          role="tab"
          aria-selected={value === c}
          onClick={() => onChange(c)}
          className={`relative shrink-0 pb-4 text-[14px] transition-colors ${value === c ? 'font-medium text-[var(--ink)]' : 'text-[var(--mute)] hover:text-[var(--ink)]'}`}
        >
          {c}
          {value === c && <span className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--ink)]" />}
        </button>
      ))}
    </div>
  )
}

/* Main products: ruled catalogue grid, first tile at double size */
export function Products() {
  const [cat, setCat] = useState<(typeof productCats)[number]>('All')
  const list = cat === 'All' ? products : products.filter((p) => p.cat === cat)

  return (
    <section id="products" className="pt-28 lg:pt-48">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-8">
          <h2 className="display col-span-12 text-[34px] sm:text-[56px] lg:text-[84px] xl:text-[104px]">Products</h2>
          <p className="col-span-12 mt-6 max-w-[44ch] text-[16px] leading-[1.6] text-[var(--mute)] lg:col-span-5 lg:col-start-5 lg:mt-8">
            LED walls made at our factory in Saudi Arabia, alongside the wider Leyard and Planar range: MicroLED, fine pitch, LCD walls and all-in-one kits.
          </p>
        </div>

        <div className="mt-12">
          <Tabs items={productCats} value={cat} onChange={setCat} label="Product categories" />
        </div>

        <ul key={cat} className="fade-in grid grid-cols-2 border-l border-[var(--line)] md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, k) => {
            const big = cat === 'All' && k === 0
            return (
              <li key={p.name} className={`border-b border-r border-[var(--line)] ${big ? 'col-span-2 md:row-span-2' : ''}`}>
                <a href="#" className="zoom group flex h-full flex-col p-4 sm:p-6">
                  <div className={`flex items-center justify-center overflow-hidden ${big ? 'aspect-[4/3] md:aspect-auto md:flex-1' : 'aspect-[7/5]'}`}>
                    <img src={p.img} alt={`${p.family} ${p.name}`} className="max-h-full w-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="mt-4 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[12px] text-[var(--mute)]">{p.family}</p>
                      <p className={`font-medium ${big ? 'text-[22px] sm:text-[28px]' : 'text-[15px] sm:text-[17px]'}`}>{p.name}</p>
                      <p className="mt-1 text-[13px] leading-snug text-[var(--mute)]">{p.spec}</p>
                    </div>
                    <span className="hidden text-[18px] transition-transform group-hover:translate-x-1 sm:block" aria-hidden>
                      →
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
          {cat === 'All' && (
            <li className="hidden border-b border-r border-[var(--line)] lg:col-span-2 lg:block">
              <div className="flex h-full flex-col justify-between bg-[var(--soft)] p-6">
                <p className="max-w-[26ch] text-[22px] font-medium leading-snug">Not sure which wall fits your space?</p>
                <div className="flex flex-wrap gap-6 text-[14px] font-medium">
                  <a href="#planner" className="ulink">
                    Plan your wall ↓
                  </a>
                  <a href="#contact" className="ulink">
                    Ask our Riyadh team
                  </a>
                </div>
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}

/* Classic cases: broken grid with varied crops */
const rhythm = [
  'lg:col-span-7 aspect-[4/3]',
  'lg:col-span-5 lg:mt-24 aspect-[4/5]',
  'lg:col-span-4 aspect-[1/1]',
  'lg:col-span-4 lg:mt-16 aspect-[4/5]',
  'lg:col-span-4 aspect-[4/3]',
  'lg:col-span-5 lg:col-start-2 aspect-[4/3]',
  'lg:col-span-6 lg:mt-20 aspect-[16/10]',
  'lg:col-span-12 aspect-[21/9]',
]

export function Cases() {
  const [cat, setCat] = useState<(typeof caseCats)[number]>('All')
  const [more, setMore] = useState(false)
  const all = cat === 'All' ? [...cases].sort((a, b) => (a.region === b.region ? 0 : a.region === 'me' ? -1 : 1)) : cases.filter((c) => c.cat === cat)
  const list = more || cat !== 'All' ? all : all.slice(0, 8)

  return (
    <section id="cases" className="pt-28 lg:pt-48">
      <div className="wrap">
        <h2 className="display text-[34px] sm:text-[56px] lg:text-[84px] xl:text-[104px]">
          <span className="block">Classic</span>
          <span className="block text-right lg:pr-[8%]">cases</span>
        </h2>

        <div className="mt-12">
          <Tabs
            items={caseCats}
            value={cat}
            onChange={(v) => {
              setCat(v)
              setMore(false)
            }}
            label="Case categories"
          />
        </div>

        <ul key={cat} className="fade-in mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          {list.map((c, k) => {
            const r = cat === 'All' ? rhythm[k % rhythm.length] : 'lg:col-span-6 aspect-[4/3]'
            const aspect = r.split(' ').find((x) => x.startsWith('aspect-'))
            const layout = r
              .split(' ')
              .filter((x) => !x.startsWith('aspect-'))
              .join(' ')
            const wide = r.includes('col-span-12')
            return (
              <li key={c.title} className={`${layout} ${wide ? 'sm:col-span-2' : ''}`}>
                <a href="#" className="zoom group block">
                  <div className={`${aspect} overflow-hidden bg-[var(--soft)]`}>
                    <img src={c.img} alt={`${c.title}, ${c.place}`} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="text-[17px] font-medium leading-snug sm:text-[19px]">
                      <span className="ulink">{c.title}</span>
                    </h3>
                    <span className="shrink-0 text-[13px] tabular-nums text-[var(--mute)]">{c.year}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--mute)]">
                    {c.cat} · {c.place}
                    {c.region === 'me' && <span className="ml-2 text-[var(--red)]">Middle East</span>}
                  </p>
                </a>
              </li>
            )
          })}
          {list.length === 0 && <li className="text-[var(--mute)] lg:col-span-12">No cases in this category yet.</li>}
        </ul>

        {cat === 'All' && !more && (
          <div className="mt-16 flex justify-center">
            <button onClick={() => setMore(true)} className="rounded-[3px] border border-[var(--ink)] px-6 py-3 text-[14px] font-medium transition-colors hover:bg-[var(--ink)] hover:text-white">
              Show all {cases.length} cases
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
