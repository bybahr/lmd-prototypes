import { useEffect, useRef, useState } from 'react'
import { productCats, products } from '../data'
import { useInView } from '../lib/hooks'

/*
 * 3. Products. Real LMD products only (images from public/shared/leyardme).
 * A horizontal shelf you can drag, scroll or step through, grouped by category. Each product stands on a
 * paper plinth with the scooped corner; the 700 x 500 catalogue shots sit on it with multiply blending so
 * their white backgrounds disappear.
 */

function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden style={{ transform: dir < 0 ? 'scaleX(-1)' : undefined }}>
      <path d="M0 6h16M11 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export default function Products() {
  const track = useRef<HTMLDivElement>(null)
  const [state, setState] = useState({ atStart: true, atEnd: false, progress: 0, cat: productCats[0].id as string })
  const [headRef, headIn] = useInView<HTMLDivElement>()

  useEffect(() => {
    const el = track.current
    if (!el) return
    const on = () => {
      const max = el.scrollWidth - el.clientWidth
      const x = el.scrollLeft
      // the category whose first item is nearest the left edge
      let cat: string = productCats[0].id
      for (const c of productCats) {
        const first = el.querySelector<HTMLElement>(`[data-cat-start="${c.id}"]`)
        if (first && first.offsetLeft - el.offsetLeft <= x + el.clientWidth * 0.35) cat = c.id
      }
      setState({ atStart: x < 4, atEnd: x > max - 4, progress: max > 0 ? x / max : 0, cat })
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
    const el = track.current
    if (!el) return
    const item = el.querySelector<HTMLElement>('[data-item]')
    const w = item ? item.offsetWidth + 24 : 320
    el.scrollBy({ left: dir * w * Math.max(1, Math.floor(el.clientWidth / w) - 1), behavior: 'smooth' })
  }
  const goCat = (id: string) => {
    const el = track.current
    const first = el?.querySelector<HTMLElement>(`[data-cat-start="${id}"]`)
    if (el && first) el.scrollTo({ left: first.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' })
  }

  const seen = new Set<string>()

  return (
    <section id="products" aria-labelledby="products-h" className="overflow-hidden pb-24 pt-12 lg:pb-32 lg:pt-16">
      <div ref={headRef} className={`wrap rise ${headIn ? 'is-in' : ''}`}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="products-h" className="v-d1">
              The range
            </h2>
            <p className="t-lead mt-6 max-w-[30em]">
              MicroLED and fine-pitch LED, all-in-one walls, LCD video walls and the processors that run them, from
              Leyard and Planar.
            </p>
          </div>
          <div className="flex items-center gap-3 lg:col-span-5 lg:justify-end">
            <a href="#products" className="lnk">
              All products
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6">
          <div className="noscroll -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:px-0" role="group" aria-label="Product categories">
            {productCats.map((c) => (
              <button key={c.id} className="chip" aria-pressed={state.cat === c.id} onClick={() => goCat(c.id)}>
                {c.name}
              </button>
            ))}
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <button className="iconbtn" aria-label="Previous products" disabled={state.atStart} onClick={() => step(-1)}>
              <Arrow dir={-1} />
            </button>
            <button className="iconbtn" aria-label="Next products" disabled={state.atEnd} onClick={() => step(1)}>
              <Arrow dir={1} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="noscroll mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
        style={{ paddingInline: 'var(--gutter)', scrollPaddingInline: 'var(--gutter)' }}
        tabIndex={0}
        aria-label="Products"
      >
        {products.map((p, i) => {
          const start = !seen.has(p.cat)
          seen.add(p.cat)
          return (
            <article
              key={p.name}
              data-item
              data-cat-start={start ? p.cat : undefined}
              className="group w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[calc((min(100vw,1600px)-2*var(--gutter)-3*24px)/3.4)]"
            >
              <a href="#products" className="block">
                <div
                  className="scoop scoop--tr relative flex items-center justify-center overflow-hidden bg-[var(--paper)]"
                  style={{ aspectRatio: '1 / 1', ['--scoop-to' as string]: '72px' }}
                >
                  <img
                    src={p.image}
                    alt={`${p.brand} ${p.name}`}
                    loading={i < 4 ? 'eager' : 'lazy'}
                    className="w-[86%] mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-4 left-5 text-[12px] font-medium text-[var(--ink-2)]">{p.brand}</span>
                </div>
                <h3 className="t-title mt-5 group-hover:text-[var(--red)]">{p.name}</h3>
                <p className="t-small mt-1">{p.spec}</p>
              </a>
            </article>
          )
        })}
      </div>

      <div className="wrap mt-8">
        <div className="relative h-px bg-[var(--line)]">
          <div className="absolute top-[-1px] h-[3px] bg-[var(--ink)]" style={{ width: '18%', left: `${state.progress * 82}%` }} />
        </div>
        <p className="t-small mt-5">
          Which lines are produced in Saudi Arabia: <span className="confirm">to confirm</span>
        </p>
      </div>
    </section>
  )
}
