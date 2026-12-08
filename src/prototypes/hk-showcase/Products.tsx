import { useState } from 'react'
import { productCats, products } from './data'
import { Arrow } from './Header'

export default function Products() {
  const [cat, setCat] = useState<(typeof productCats)[number]>('All')
  const list = cat === 'All' ? products : products.filter((p) => p.cat === cat)

  return (
    <section id="products" className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-32">
      <div className="grid grid-cols-12 gap-x-6 border-t border-[var(--line)] pt-16 md:pt-24">
        <h2 className="display col-span-12 text-[28px] md:text-[44px] lg:col-span-6 xl:text-[52px]">Products</h2>
        <p className="col-span-12 mt-6 max-w-[46ch] text-[16.5px] leading-relaxed text-[var(--mute)] lg:col-span-4 lg:col-start-9 lg:mt-3">
          LED walls made in Saudi Arabia, alongside the Leyard and Planar ranges: MicroLED, fine pitch, LCD video walls and control.
        </p>
      </div>

      <div className="no-bar -mx-5 mt-12 overflow-x-auto px-5 md:mx-0 md:px-0">
        <div role="tablist" aria-label="Product categories" className="flex min-w-max gap-1 border-b border-[var(--line)]">
          {productCats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative px-4 pb-4 pt-1 text-[14.5px] transition-colors first:pl-0 ${
                cat === c ? 'font-medium text-[var(--ink)]' : 'text-[var(--mute)] hover:text-[var(--ink)]'
              }`}
            >
              {c}
              <span
                className={`absolute bottom-[-1px] left-4 right-4 h-[2px] [button:first-child>&]:left-0 bg-[var(--red)] transition-transform duration-300 ${
                  cat === c ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
        {cat === 'All' && (
          <a href="#made-in-saudi" className="group col-span-2 flex flex-col">
            <div className="scoop-tr relative aspect-[16/10] overflow-hidden rounded-[3px] bg-[var(--soft)] [--r:56px] md:aspect-[29/10]">
              <img
                src="/hk-showcase/photos/leyard-manufacturing-base.jpg"
                alt="A Leyard manufacturing base"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="display text-[18px] text-[var(--red)] md:text-[20px]">LED walls made in Saudi Arabia</h3>
                <p className="mt-2 max-w-[48ch] text-[14.5px] leading-snug text-[var(--mute)]">
                  Produced in the Kingdom for steadier pricing and delivery within weeks.
                </p>
                <p className="mt-2 text-[12.5px] text-[var(--mute)]">Stand-in photo: a Leyard base in China, until the Saudi line is photographed.</p>
              </div>
              <Arrow className="mt-1 shrink-0 text-[var(--red)] transition-transform group-hover:translate-x-1" />
            </div>
          </a>
        )}
        {list.map((p) => (
          <a key={p.name} href="#" className="group flex flex-col">
            <div className="flex aspect-[7/5] items-center justify-center overflow-hidden rounded-[3px] bg-[var(--soft)]">
              <img
                src={p.img}
                alt={p.name}
                className="h-full w-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </div>
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">{p.cat}</p>
            <h3 className="mt-1 text-[17px] font-semibold">{p.name}</h3>
            <p className="mt-1 text-[14.5px] leading-snug text-[var(--mute)]">{p.line}</p>
          </a>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href="#"
          className="inline-flex h-12 items-center gap-3 rounded-[3px] border border-[var(--ink)] px-6 text-[14.5px] font-medium transition-colors hover:bg-[var(--ink)] hover:text-white"
        >
          All products <Arrow />
        </a>
        <a href="#" className="link-u text-[14.5px] font-medium">
          Download brochures and specifications
        </a>
      </div>
    </section>
  )
}
