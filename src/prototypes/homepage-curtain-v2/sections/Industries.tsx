import { useEffect, useRef, useState } from 'react'
import { industries, productImage } from '../data'
import { img, photo, useProgress, useReduced } from '../ui'

/*
 * Industries we serve. The section pins; as you scroll, the photo changes
 * (the next one rises in from below) and the text beside it changes with it.
 * The photo's scooped corner sinks in again on every change.
 */

export default function Industries() {
  const reduced = useReduced()
  const ref = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const n = industries.length

  useProgress(
    ref,
    (p) => {
      const k = Math.min(n - 1, Math.floor(p * n * 0.999))
      setI((prev) => (prev === k ? prev : k))
      if (barRef.current) barRef.current.style.transform = `scaleY(${p})`
    },
    'pin',
  )

  // the scooped corner sinks in again on every change
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    el.style.transition = 'none'
    el.classList.remove('is-in')
    void el.offsetWidth
    el.style.transition = ''
    el.classList.add('is-in')
  }, [i])

  if (reduced) return <IndustriesStatic />

  const cur = industries[i]

  return (
    <section ref={ref} id="industries" className="relative bg-[var(--hv-paper)]" style={{ height: `${100 + n * 65}svh` }} aria-labelledby="ind-h">
      <div className="sticky top-0 flex h-[100svh] min-h-[600px] flex-col overflow-hidden pt-[84px] md:pt-[96px]">
        <div className="hv-wrap grid h-full min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-6 pb-8 md:gap-8 lg:grid-cols-12 lg:grid-rows-1 lg:gap-10 lg:pb-12">
          {/* photos: each new one rises in from below */}
          <div ref={frameRef} className="hv-scoop hv-scoop-tr is-in relative min-h-0 overflow-hidden lg:col-span-7">
            {industries.map((ind, k) => (
              <img
                key={ind.photo}
                src={photo(ind.photo)}
                alt={k === i ? `${ind.name}: ${ind.pictured}` : ''}
                aria-hidden={k !== i}
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  clipPath: k <= i ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
                  transform: k === i ? 'scale(1)' : k < i ? 'scale(1.04)' : 'scale(1.08)',
                  transition: 'clip-path 0.9s cubic-bezier(0.7,0,0.2,1), transform 1.4s cubic-bezier(0.2,0.7,0.2,1)',
                  zIndex: k,
                }}
              />
            ))}
          </div>

          {/* text */}
          <div className="relative flex min-h-0 flex-col lg:col-span-5 lg:pl-4">
            <h2 id="ind-h" className="hv-small font-semibold text-[var(--hv-red)]">
              Industries we serve
            </h2>
            <div className="relative mt-4 flex-1 lg:mt-auto">
              <div key={cur.name} className="hv-ind-in">
                <p className="hv-small tabular-nums text-[var(--hv-mute)]">
                  {String(i + 1).padStart(2, '0')} of {String(n).padStart(2, '0')}
                </p>
                <h3 className="hv-display mt-3 text-[clamp(24px,2.9vw,48px)] leading-[1.05]">{cur.name}</h3>
                <p className="mt-4 max-w-[38ch] text-[clamp(16px,1.35vw,22px)] leading-[1.42] md:mt-6">{cur.need}</p>
                <div className="mt-6 hidden items-center gap-6 sm:flex md:mt-10">
                  {cur.fit.map((f) => (
                    <a key={f} href="#products" className="group flex items-center gap-3">
                      {productImage[f] ? (
                        <span className="grid h-14 w-14 place-items-center bg-white p-1.5">
                          <img src={img(productImage[f])} alt="" className="h-full w-full object-contain" />
                        </span>
                      ) : (
                        <span className="h-14 w-14 border border-[var(--hv-navy)]/20" aria-hidden />
                      )}
                      <span className="text-[14px] font-semibold leading-tight group-hover:text-[var(--hv-red)]">{f}</span>
                    </a>
                  ))}
                </div>
                <p className="hv-tiny mt-6 text-[var(--hv-mute)] md:mt-10">Pictured: {cur.pictured}</p>
              </div>
            </div>
          </div>
        </div>

        {/* progress: a thin red rule down the right edge */}
        <div className="absolute bottom-12 right-[max(8px,1.6vw)] top-[96px] hidden w-px bg-[var(--hv-line)] lg:block" aria-hidden>
          <div ref={barRef} className="h-full w-full origin-top bg-[var(--hv-red)]" style={{ transform: 'scaleY(0)' }} />
        </div>
      </div>
    </section>
  )
}

function IndustriesStatic() {
  return (
    <section id="industries" className="hv-wrap bg-[var(--hv-paper)] py-28" aria-labelledby="ind-h">
      <h2 id="ind-h" className="hv-small font-semibold text-[var(--hv-red)]">
        Industries we serve
      </h2>
      <div className="mt-10 space-y-16">
        {industries.map((ind) => (
          <div key={ind.name} className="grid gap-6 md:grid-cols-12 md:gap-10">
            <img src={photo(ind.photo)} alt={`${ind.name}: ${ind.pictured}`} className="aspect-[16/10] w-full object-cover md:col-span-7" loading="lazy" />
            <div className="md:col-span-5">
              <h3 className="hv-display hv-t-m">{ind.name}</h3>
              <p className="mt-4">{ind.need}</p>
              <p className="hv-small mt-4 text-[var(--hv-mute)]">Often specified: {ind.fit.join(', ')}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
