import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { categories, products } from '../data'
import { Arrow, InView, img } from '../ui'

export default function Products() {
  const rail = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ p: 0, w: 0.3 })

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const on = () => {
      const max = el.scrollWidth - el.clientWidth
      setPos({ p: max > 0 ? el.scrollLeft / max : 0, w: el.clientWidth / el.scrollWidth })
    }
    on()
    el.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      el.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const step = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 24), behavior: 'smooth' })
  }

  return (
    <section id="products" className="bg-white pb-24 lg:pb-36">
      <InView className="wrap grid gap-8 lg:grid-cols-12">
        <h2 className="hd-display t-l rise lg:col-span-9">
          A screen for
          <br className="hidden sm:block" /> every wall we’re handed
        </h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2.5 lg:col-span-8">
          {categories.map((c, i) => (
            <li key={c} className="rise" style={{ '--d': `${0.05 + i * 0.03}s` } as CSSProperties}>
              <a href="#products" className="t-small border-b border-transparent pb-0.5 hover:border-[var(--hd-navy)]">
                {c}
              </a>
            </li>
          ))}
        </ul>
      </InView>

      <div
        ref={rail}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 sm:px-10 lg:mt-16 lg:px-[5vw]"
        style={{ scrollPaddingInline: 'var(--rail-pad, 20px)' }}
      >
        {products.map((p, i) => (
          <a
            key={p.name}
            href="#products"
            data-card
            className="group w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[27vw]"
          >
            <div
              className="plate scoop relative aspect-[5/4] overflow-hidden"
              data-c="tr"
              data-sz="s"
              data-on={i === 0 ? 'true' : undefined}
            >
              <img
                src={img(p.image)}
                alt={`${p.brand} ${p.name}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain p-[8%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-4 left-4 text-[12.5px] font-semibold text-[var(--hd-navy)]/60">{p.brand}</span>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="t-cap mute">{p.family}</p>
                <h3 className="hd-display t-m mt-1.5">{p.name}</h3>
              </div>
              <span className="mt-6 grid h-9 w-9 shrink-0 place-items-center border border-[var(--hd-navy)]/25 transition-colors group-hover:border-[var(--hd-red)] group-hover:bg-[var(--hd-red)] group-hover:text-white" style={{ borderRadius: 2 }}>
                <Arrow />
              </span>
            </div>
            <p className="t-body mute mt-3 max-w-[36ch]">{p.line}</p>
            <p className="t-small mt-3 font-medium">{p.specs.join('  ·  ')}</p>
          </a>
        ))}
        <div className="w-px shrink-0" aria-hidden />
      </div>

      <div className="wrap mt-10 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-[var(--hd-line)]">
          <span
            className="absolute top-[-1px] h-[3px] bg-[var(--hd-navy)] transition-[left] duration-150"
            style={{ width: `${pos.w * 100}%`, left: `${pos.p * (1 - pos.w) * 100}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous products" onClick={() => step(-1)} className="grid h-11 w-11 place-items-center border border-[var(--hd-navy)]/25 hover:border-[var(--hd-navy)]" style={{ borderRadius: 2 }}>
            <Arrow dir="left" />
          </button>
          <button type="button" aria-label="Next products" onClick={() => step(1)} className="grid h-11 w-11 place-items-center border border-[var(--hd-navy)]/25 hover:border-[var(--hd-navy)]" style={{ borderRadius: 2 }}>
            <Arrow />
          </button>
        </div>
        <a href="#products" className="lnk hidden sm:inline-flex">
          All products <Arrow />
        </a>
      </div>
    </section>
  )
}
