import { useRef } from 'react'
import { industries } from '../data'
import { useMedia, useReducedMotion, useScrollProgress } from '../lib/hooks'

/*
 * 5. Industries we serve.
 * Pinned: as you scroll, the photo changes and the industry name and what it needs change with it.
 * The incoming photo wipes up from the bottom over the last one. The photo frame carries the scooped corner;
 * a small scale on the left counts through the industries like a ruler.
 * Phone and reduced motion: the same content, stacked.
 */

const N = industries.length

export default function Industries() {
  const desktop = useMedia('(min-width: 1024px)')
  const reduced = useReducedMotion()
  const pinned = desktop && !reduced
  const ref = useRef<HTMLElement>(null)
  const p = useScrollProgress(ref, 'pin', pinned)

  if (!pinned) return <Stacked />

  // position along the list, with a short hold on each industry
  const f = p * N
  const idx = Math.min(N - 1, Math.floor(f))
  const local = f - idx // 0..1 within this industry
  // the wipe into the next photo happens in the last 30% of each step
  const wipe = idx < N - 1 ? Math.min(1, Math.max(0, (local - 0.7) / 0.3)) : 0
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const w = ease(wipe)
  const cur = industries[idx]
  const showIdx = w > 0.5 ? idx + 1 : idx
  const shown = industries[showIdx]
  const textOut = w > 0 ? Math.abs(w - 0.5) * 2 : 1 // fades out then in around the midpoint

  return (
    <section id="markets" ref={ref} aria-labelledby="markets-h" style={{ height: `${N * 70 + 30}vh` }} className="relative">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-[72px]">
        <div className="wrap grid w-full grid-cols-12 items-center gap-x-6">
          {/* text */}
          <div className="col-span-5 flex h-[min(72vh,700px)] flex-col justify-between pe-6">
            <div>
              <h2 id="markets-h" className="t-label">
                Industries we serve
              </h2>
              <div className="mt-10 flex items-baseline gap-4">
                <span className="v-d3 tabular-nums">{String(showIdx + 1).padStart(2, '0')}</span>
                <span className="t-small">of {String(N).padStart(2, '0')}</span>
              </div>
            </div>

            <div style={{ opacity: textOut, transform: `translateY(${(1 - textOut) * (w > 0.5 ? 16 : -16)}px)` }}>
              <h3 className="v-d1 min-h-[2.2em]">{shown.name}</h3>
              <p className="t-lead mt-6 max-w-[26em] text-[var(--ink)]">{shown.need}</p>
              <p className="t-small mt-6">
                Often specified: <span className="font-semibold text-[var(--ink)]">{shown.fit.join(', ')}</span>
              </p>
            </div>

            {/* ruler: one tick per industry, the current one red */}
            <div className="flex items-end gap-0" aria-hidden>
              {industries.map((it, i) => (
                <span key={it.name} className="relative flex-1 border-l border-[var(--ink)]" style={{ height: i === showIdx ? 26 : 12 }}>
                  {i === showIdx && <span className="absolute -left-px bottom-0 h-full w-[2px] bg-[var(--red)]" />}
                </span>
              ))}
              <span className="h-[12px] border-l border-[var(--ink)]" />
            </div>
          </div>

          {/* photo */}
          <figure className="col-span-7">
            <div className="scoop scoop--tl relative overflow-hidden" style={{ height: 'min(66vh, 640px)', ['--scoop-to' as string]: '120px' }}>
              <img src={cur.photo} alt={cur.alt} className="ph absolute inset-0" style={{ transform: `scale(${1.04 - 0.04 * local})` }} />
              {idx < N - 1 && (
                <img
                  src={industries[idx + 1].photo}
                  alt=""
                  aria-hidden
                  className="ph absolute inset-0"
                  style={{ clipPath: `inset(${(1 - w) * 100}% 0 0 0)`, transform: `scale(${1.08 - 0.04 * w})` }}
                />
              )}
            </div>
            <figcaption className="cap flex justify-between gap-6">
              <span>{shown.caption}</span>
              <a href="#markets" className="font-semibold text-[var(--ink)] hover:text-[var(--red)]">
                All 16 industries
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
      {/* preload the photos */}
      <div className="hidden">
        {industries.map((it) => (
          <img key={it.photo} src={it.photo} alt="" loading="eager" />
        ))}
      </div>
    </section>
  )
}

function Stacked() {
  return (
    <section id="markets" aria-labelledby="markets-h" className="pb-20 pt-20">
      <div className="wrap">
        <h2 id="markets-h" className="t-label">
          Industries we serve
        </h2>
        <div className="mt-10 flex flex-col gap-16">
          {industries.map((it, i) => (
            <article key={it.name}>
              <div className={`scoop ${i % 2 ? 'scoop--tr' : 'scoop--tl'} overflow-hidden`} style={{ aspectRatio: '4 / 3', ['--scoop-to' as string]: '64px' }}>
                <img src={it.photo} alt={it.alt} className="ph" loading="lazy" />
              </div>
              <p className="cap">{it.caption}</p>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="t-small tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="v-d2">{it.name}</h3>
              </div>
              <p className="t-body mt-3">{it.need}</p>
              <p className="t-small mt-3">
                Often specified: <span className="font-semibold text-[var(--ink)]">{it.fit.join(', ')}</span>
              </p>
            </article>
          ))}
        </div>
        <a href="#markets" className="lnk mt-12">
          All 16 industries
        </a>
      </div>
    </section>
  )
}
