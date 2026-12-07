import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { industries } from '../data'
import { Arrow, photo, reducedMotion } from '../ui'

/*
 * Pinned: as you scroll, the photo switches and the text beside it switches with it.
 * The outgoing photo is cut into cabinets that switch off one by one (the hero's wave),
 * revealing the next industry underneath.
 */
const COLS = 8
const ROWS = 6

const jitter = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function Outgoing({ src, dir }: { src: string; dir: 1 | -1 }) {
  const [go, setGo] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)))
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <div className="absolute inset-0" aria-hidden>
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS
        const r = Math.floor(i / COLS)
        const order = dir === 1 ? c + (ROWS - 1 - r) : COLS - 1 - c + r
        const d = (order / (COLS + ROWS - 2)) * 0.5 + jitter(i) * 0.12
        return (
          <div
            key={i}
            className="absolute overflow-hidden"
            style={{
              left: `${(c * 100) / COLS}%`,
              top: `${(r * 100) / ROWS}%`,
              width: `calc(${100 / COLS}% + 1px)`,
              height: `calc(${100 / ROWS}% + 1px)`,
              opacity: go ? 0 : 1,
              transition: 'opacity 0.12s linear',
              transitionDelay: `${d}s`,
            }}
          >
            <img
              src={photo(src)}
              alt=""
              className="absolute max-w-none object-cover"
              style={{ width: `${COLS * 100}%`, height: `${ROWS * 100}%`, left: `${-c * 100}%`, top: `${-r * 100}%` }}
            />
          </div>
        )
      })}
    </div>
  )
}

export default function Industries() {
  const root = useRef<HTMLElement>(null)
  const [state, setState] = useState({ cur: 0, prev: -1, gen: 0, dir: 1 as 1 | -1 })
  const curRef = useRef(0)
  const n = industries.length

  useEffect(() => {
    const el = root.current
    if (!el) return
    const rm = reducedMotion()
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0
      const i = Math.min(n - 1, Math.floor(p * n))
      if (i !== curRef.current) {
        const prev = curRef.current
        curRef.current = i
        setState((s) => ({ cur: i, prev: rm ? -1 : prev, gen: s.gen + 1, dir: i > prev ? 1 : -1 }))
      }
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [n])

  const jump = (i: number) => {
    const el = root.current
    if (!el) return
    const total = el.offsetHeight - window.innerHeight
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((i + 0.5) / n) * total, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  const ind = industries[state.cur]

  return (
    <section id="industries" ref={root} className="relative bg-white" style={{ height: `${n * 65 + 100}vh` }} aria-label="Industries we serve">
      <div className="sticky top-0 flex h-[100svh] flex-col pt-[68px]">
        <div className="wrap grid min-h-0 flex-1 grid-rows-[minmax(0,44fr)_minmax(0,56fr)] gap-6 py-6 lg:grid-cols-12 lg:grid-rows-1 lg:gap-8 lg:py-[6vh]">
          {/* Photo */}
          <figure className="relative min-h-0 lg:order-2 lg:col-span-7 lg:col-start-6">
            <div className="scoop relative h-full overflow-hidden bg-[var(--hd-fog)]" data-c="bl" data-on="true">
              <img key={`c${state.cur}`} src={photo(ind.photo)} alt={ind.caption} className="absolute inset-0 h-full w-full object-cover" />
              {state.prev >= 0 && <Outgoing key={state.gen} src={industries[state.prev].photo} dir={state.dir} />}
            </div>
            <figcaption className="t-cap mute absolute -bottom-6 right-0 hidden lg:block">{ind.caption}</figcaption>
          </figure>

          {/* Text */}
          <div className="flex min-h-0 flex-col lg:order-1 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[15px] font-semibold">Industries we serve</h2>
              <span className="t-small mute tabular-nums">
                {String(state.cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
              </span>
            </div>

            <div className="hd-copy-stack mt-4 lg:mt-auto">
              {industries.map((it, i) => (
                <div key={it.name} data-on={i === state.cur}>
                  <h3 className="hd-display t-l">{it.name}</h3>
                  <p className="t-lead mt-3 max-w-[34ch] lg:mt-5">{it.needs}</p>
                  <ul className="mt-4 hidden flex-wrap gap-x-5 gap-y-1.5 sm:flex lg:mt-6">
                    {it.points.map((p) => (
                      <li key={p} className="t-small flex items-center gap-2">
                        <span className="h-[7px] w-[7px] bg-[var(--hd-red)]" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="t-small mute mt-4 lg:mt-6">
                    Fits: <span className="font-medium text-[var(--hd-navy)]">{it.fits}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Progress: one cabinet per industry */}
            <div className="mt-auto flex items-center gap-5 pt-5 lg:pt-10">
              <div className="flex flex-1 gap-1">
                {industries.map((it, i) => (
                  <button
                    key={it.name}
                    type="button"
                    aria-label={it.name}
                    onClick={() => jump(i)}
                    className="group h-11 flex-1 py-[19px]"
                  >
                    <span
                      className={`block h-full transition-colors duration-300 ${i === state.cur ? 'bg-[var(--hd-red)]' : i < state.cur ? 'bg-[var(--hd-navy)]' : 'bg-[var(--hd-line)] group-hover:bg-[var(--hd-navy)]/40'}`}
                    />
                  </button>
                ))}
              </div>
              <a href="#industries" className="lnk t-small shrink-0" style={{ '--d': '0s' } as CSSProperties}>
                All industries <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
