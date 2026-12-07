import { useEffect, useRef, useState } from 'react'
import { families, products } from '../data'
import { Arrow, Rise, Scoop, img } from '../ui'

/*
 * Products. Opens with one product shown large on a bold flat block, the
 * families set as a line of type beside it, then a rail of the range.
 */

export default function Products() {
  const rail = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ at: 0, max: 1, view: 1 })

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const on = () => setPos({ at: el.scrollLeft, max: el.scrollWidth - el.clientWidth, view: el.clientWidth / el.scrollWidth })
    on()
    el.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      el.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const move = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 16) * 2, behavior: 'smooth' })
  }

  const [lead, ...rest] = products

  return (
    <section id="products" className="bg-[var(--hv-paper)] pb-28 pt-28 md:pb-36 md:pt-40" aria-labelledby="products-h">
      <div className="hv-wrap grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 id="products-h" className="hv-display hv-t-xl">
            The range
          </h2>
          {/* lead product on a flat block */}
          <Rise className="relative mt-10 md:mt-14">
            <div className="absolute inset-y-[12%] -left-[var(--hv-gut)] right-[18%] bg-[var(--hv-grey)]" aria-hidden />
            <Scoop corner="br" size="clamp(60px, 9vw, 150px)" className="relative ms-[8%] bg-white">
              <a href="#products" className="group block">
                <div className="aspect-[7/5] p-[2%]">
                  <img src={img(lead.image)} alt={`${lead.brand} ${lead.name}`} className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </a>
            </Scoop>
          </Rise>
        </div>

        <div className="lg:col-span-5 lg:pb-4">
          <p className="hv-small text-[var(--hv-mute)]">
            {lead.brand} · {lead.family}
          </p>
          <h3 className="hv-display hv-t-m mt-2">{lead.name}</h3>
          <p className="hv-lede mt-4 max-w-[30ch]">
            A complete LED wall in one kit: cabinets, processing and mounting, in four standard sizes from 108 to 217 inches.
          </p>
          <a href="#products" className="hv-link mt-6 inline-flex items-center gap-2 text-[var(--hv-red)]">
            See the MGP Complete <Arrow />
          </a>

          <div className="mt-14 border-t border-[var(--hv-line)] pt-6">
            <p className="hv-small text-[var(--hv-mute)]">Browse by family</p>
            <p className="mt-3 text-[clamp(17px,1.3vw,21px)] leading-[1.65]">
              {families.map((f, i) => (
                <span key={f}>
                  <a href="#products" className="hv-link font-medium hover:text-[var(--hv-red)]">
                    {f}
                  </a>
                  {i < families.length - 1 && <span className="mx-2 text-[var(--hv-navy)]/25">|</span>}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* rail of the range */}
      <div className="mt-24 md:mt-32">
        <div className="hv-wrap flex items-end justify-between gap-6">
          <p className="hv-display text-[clamp(16px,1.25vw,20px)]">Across the range</p>
          <div className="flex gap-2">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                onClick={() => move(d)}
                disabled={d < 0 ? pos.at <= 2 : pos.at >= pos.max - 2}
                aria-label={d < 0 ? 'Previous products' : 'Next products'}
                className="grid h-11 w-11 place-items-center rounded-[2px] border border-[var(--hv-navy)]/40 transition-colors hover:border-[var(--hv-navy)] hover:bg-[var(--hv-navy)] hover:text-white disabled:pointer-events-none disabled:opacity-30"
              >
                <Arrow className={d < 0 ? 'rotate-180' : ''} />
              </button>
            ))}
          </div>
        </div>
        <div ref={rail} className="hv-noscroll mt-8 snap-x snap-mandatory overflow-x-auto scroll-px-[var(--hv-gut)]">
          <ul className="flex w-max gap-4 px-[var(--hv-gut)]">
            {rest.map((p, i) => (
              <li key={p.name} className="w-[72vw] snap-start sm:w-[40vw] lg:w-[22vw] lg:min-w-[280px]">
                <a href="#products" className="group block">
                  <div className={`relative bg-white ${i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[4/5]'}`}>
                    <img src={img(p.image)} alt={`${p.brand} ${p.name}`} className="absolute inset-0 h-full w-full object-contain p-[10%] transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
                    <span className="absolute left-4 top-4 text-[12.5px] font-medium text-[var(--hv-mute)]">{p.brand}</span>
                  </div>
                  <p className="hv-small mt-4 text-[var(--hv-mute)]">{p.family}</p>
                  <h3 className="hv-display mt-1 text-[17px] leading-[1.2] transition-colors group-hover:text-[var(--hv-red)]">{p.name}</h3>
                  <p className="hv-small mt-2 max-w-[30ch]">{p.spec}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hv-wrap mt-8">
          <div className="relative h-px bg-[var(--hv-line)]">
            <div
              className="absolute top-[-1px] h-[3px] bg-[var(--hv-navy)] transition-[left] duration-150"
              style={{ width: `${Math.max(8, pos.view * 100)}%`, left: `${(pos.at / Math.max(1, pos.max)) * (100 - Math.max(8, pos.view * 100))}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
