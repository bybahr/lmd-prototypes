import { useRef } from 'react'
import { aboutLeft, aboutRight, type AboutItem } from '../data'
import { useInView, useMedia, useReducedMotion, useScrollProgress } from '../lib/hooks'

/*
 * 1. Get to know Leyard Middle East.
 * Opens inside the hero's red block: on desktop the block carries straight on from the hero's final frame
 * (same left edge, 36% of the viewport), so the pin releases into it with no seam. The block then ends in the
 * page's recurring shape, a scooped corner. Below it, two columns of people, places and projects scroll at
 * different speeds. No product images here.
 */

function Item({ item, delay = 0 }: { item: AboutItem; delay?: number }) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.2 })
  return (
    <article ref={ref} className={`rise ${inView ? 'is-in' : ''}`} style={{ ['--d' as string]: `${delay}s` }}>
      {item.photo ? (
        <figure>
          <div className="overflow-hidden rounded-[3px]" style={{ aspectRatio: item.photo.ratio }}>
            <img src={item.photo.src} alt={item.photo.alt} className="ph" loading="lazy" />
          </div>
          <figcaption className="cap">{item.photo.caption}</figcaption>
        </figure>
      ) : (
        <WarrantyBlock />
      )}
      <h3 className="v-d3 mt-7">{item.title}</h3>
      <p className="t-body mt-3 max-w-[34em]">{item.text}</p>
    </article>
  )
}

// EverCare has no photo: it is shown as the warranty's own title block, drawn like the hero's sheet.
function WarrantyBlock() {
  return (
    <div className="relative bg-white p-6 sm:p-8" style={{ aspectRatio: '3 / 2' }}>
      <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        <rect x="0.5" y="0.5" width="299" height="199" className="ln" />
      </svg>
      <div className="relative flex h-full flex-col justify-between">
        <div>
          <p className="t-small">Leyard Saudi Arabia</p>
          <p className="v-d2 mt-2">EverCare™</p>
        </div>
        <div>
          {/* a dimension line with no end: lifetime */}
          <svg viewBox="0 0 300 24" className="w-full" aria-hidden>
            <line x1="1" y1="4" x2="1" y2="20" className="ln" />
            <line x1="1" y1="12" x2="270" y2="12" className="ln" />
            <line x1="276" y1="12" x2="282" y2="12" className="ln" />
            <line x1="288" y1="12" x2="292" y2="12" className="ln" />
            <circle cx="1" cy="12" r="2.5" fill="var(--red)" />
          </svg>
          <dl className="mt-3 grid grid-cols-2 gap-x-6 text-[13px]">
            <dt className="text-[var(--ink-2)]">Cover</dt>
            <dd className="text-right font-semibold">Lifetime</dd>
            <dt className="text-[var(--ink-2)]">Applies to</dt>
            <dd className="text-right font-semibold">Select series</dd>
          </dl>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const desktop = useMedia('(min-width: 1024px)')
  const reduced = useReducedMotion()
  const colsRef = useRef<HTMLDivElement>(null)
  const p = useScrollProgress(colsRef, 'pass', desktop && !reduced)
  const [blockRef, blockIn] = useInView<HTMLDivElement>({ threshold: 0.6 })
  // the right column travels faster than the left
  const fast = desktop && !reduced ? (0.5 - p) * 260 : 0
  const slow = desktop && !reduced ? (0.5 - p) * 60 : 0

  return (
    <section id="about" data-paper aria-labelledby="about-h" className="relative" style={{ background: 'linear-gradient(var(--paper) calc(100% - 22vw), #fff calc(100% - 22vw))' }}>
      {/* the red block, carried on from the hero */}
      <div className="relative lg:grid lg:grid-cols-[36vw_1fr]">
        <div className="wrap pb-10 pt-14 lg:max-w-none lg:pb-0 lg:pe-12 lg:pt-16">
          <p className="t-label">Get to know Leyard Middle East</p>
          <p className="t-lead mt-5 max-w-[26em] text-[var(--ink)]">
            Leyard Middle East is the Saudi home of Leyard, the LED display maker founded in 1995. We design, produce,
            install and look after video walls for clients across the Kingdom and the Gulf.
          </p>
          <a href="#about" className="lnk mt-8">
            About us
          </a>
        </div>
        <div
          ref={blockRef}
          className={`on-red scoop scoop--bl scoop--anim relative bg-[var(--red)] text-white ${blockIn ? 'is-in' : ''}`}
          style={{ ['--scoop-to' as string]: desktop ? '200px' : '96px', borderRadius: 0 }}
        >
          <div className="px-6 pb-36 pt-14 sm:px-10 lg:pb-[260px] lg:ps-[clamp(48px,6vw,110px)] lg:pe-[var(--gutter)] lg:pt-16">
            <h2 id="about-h" className="v-d1 max-w-[15em] text-white">
              Made in the Kingdom. Backed by Leyard.
            </h2>
            <p className="mt-7 max-w-[34em] text-[17px] leading-[1.6] text-white/85">
              A Saudi joint venture with our own production here, local sales and service teams, and the engineering of
              a group that has lit up Olympic stages.
            </p>
          </div>
        </div>
      </div>

      {/* two columns at different speeds */}
      <div ref={colsRef} className="wrap relative -mt-24 pb-24 lg:-mt-[180px] lg:pb-40">
        <div className="grid gap-16 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-12 lg:gap-x-6">
          <div className="flex flex-col gap-16 lg:col-span-5 lg:gap-28 lg:pt-[260px]" style={{ transform: `translateY(${slow}px)` }}>
            {aboutLeft.map((it) => (
              <Item key={it.title} item={it} />
            ))}
          </div>
          <div className="flex flex-col gap-16 lg:col-span-6 lg:col-start-7 lg:gap-28" style={{ transform: `translateY(${fast}px)` }}>
            {aboutRight.map((it, i) => (
              <Item key={it.title} item={it} delay={i === 0 ? 0.1 : 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
