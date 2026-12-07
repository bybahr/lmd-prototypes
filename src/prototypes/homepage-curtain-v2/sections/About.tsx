import { useRef } from 'react'
import { Confirm, Rise, Scoop, StepLine, img, photo, useMedia, useProgress, useReduced } from '../ui'

/*
 * Get to know Leyard Middle East.
 * Opens on the curtain line, carried on from the hero at the same shape.
 * Then two columns that scroll at different speeds: the facts on the left,
 * people and places on the right (no product images here).
 */

const facts = [
  {
    title: 'Produced in the Kingdom',
    text: 'Our own production facility in Saudi Arabia makes LED video walls for customers across the region.',
  },
  {
    title: 'Delivered within weeks',
    text: 'Producing locally lets us keep prices steady and deliver within weeks, not the months a shipment from abroad takes.',
  },
  {
    title: 'Local sales and service',
    text: 'Every project is backed by our sales and service teams in Saudi Arabia, from the first drawing to the years after handover.',
  },
  {
    title: 'EverCare™ lifetime warranty',
    text: 'Select series are covered for life under Leyard Saudi Arabia EverCare™, with service plans for the rest of the range.',
  },
  {
    title: 'Part of the Leyard group',
    text: 'Leyard has made displays since 1995. Planar in the US and Eyevis in Germany are Leyard companies too, and their ranges are ours to supply.',
  },
]

const pictures = [
  { src: photo('jv-ceremony'), cap: 'Signing the joint venture between Leyard Group and Saudi Engineer Holding Group, February 2024', ratio: '4 / 3' },
  { src: img('saudi-new.jpg'), cap: 'Riyadh, home of Leyard Middle East', ratio: '4 / 5' },
  { src: photo('integrate-me-2024-meeting'), cap: 'With customers at Integrate Middle East 2024, Dubai', ratio: '4 / 5' },
  {
    src: photo('leyard-manufacturing-base'),
    cap: 'A Leyard production base in China. Stand-in until we have photos of the Saudi facility.',
    ratio: '3 / 2',
    standIn: true,
  },
]

function JointVenture() {
  return (
    <div className="mt-6">
      <div className="flex h-11 w-full overflow-hidden rounded-[2px]">
        <div className="flex items-center bg-[var(--hv-red)] px-3 text-[13px] font-semibold text-white" style={{ width: '51%' }}>
          51%
        </div>
        <div className="flex flex-1 items-center justify-end border border-l-0 border-[var(--hv-navy)]/25 px-3 text-[13px] font-semibold">49%</div>
      </div>
      <div className="mt-2 flex justify-between gap-4 text-[13px] text-[var(--hv-mute)]">
        <span>Saudi Engineer Holding Group</span>
        <span className="text-right">Leyard Hong Kong</span>
      </div>
    </div>
  )
}

export default function About({ heroDrop }: { heroDrop: number }) {
  const wide = useMedia('(min-width: 1024px)')
  const reduced = useReduced()
  const colsRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  // The photo column travels faster than the facts column.
  useProgress(colsRef, (p) => {
    if (!rightRef.current) return
    rightRef.current.style.transform = wide && !reduced ? `translate3d(0, ${(0.5 - p) * 260}px, 0)` : ''
  })

  return (
    <section id="about" className="relative bg-[var(--hv-paper)]" aria-labelledby="about-h">
      {/* the curtain line, carried on from the hero at the same shape */}
      <StepLine at={0.57} sw={0.13} drop={heroDrop} draw={false} />

      <div className="hv-wrap pt-10 md:pt-6">
        <h2 id="about-h" className="hv-small font-semibold text-[var(--hv-red)]">
          Get to know Leyard Middle East
        </h2>
        <p className="mt-6 max-w-[22ch] text-[clamp(30px,3.9vw,64px)] font-[450] leading-[1.08] tracking-[-0.01em] md:max-w-[24ch]">
          A Saudi company, making LED walls in the Kingdom, with one of the world’s largest display makers behind it.
        </p>
      </div>

      <div ref={colsRef} className="hv-wrap mt-14 grid gap-12 pb-28 md:mt-20 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        {/* facts */}
        <div className="min-w-0 lg:col-span-5 lg:pt-10">
          <Rise>
            <p className="hv-lede max-w-[34ch] text-[var(--hv-mute)]">
              Leyard Middle East is a joint venture between Saudi Engineer Holding Group and Leyard, set up to produce LED displays in Saudi Arabia in support of Made in Saudi and Vision 2030.
            </p>
            <JointVenture />
          </Rise>
          <div className="mt-16 space-y-14 lg:mt-24 lg:space-y-24">
            {facts.map((f, i) => (
              <Rise key={f.title} delay={i * 0.04}>
                <div className="flex gap-5">
                  <span className="mt-[6px] block h-3 w-3 shrink-0 border border-[var(--hv-navy)]" aria-hidden />
                  <div>
                    <h3 className="hv-display text-[clamp(16px,1.25vw,20px)] leading-[1.25]">{f.title}</h3>
                    <p className="mt-3 max-w-[40ch] text-[var(--hv-mute)]">{f.text}</p>
                  </div>
                </div>
              </Rise>
            ))}
          </div>
        </div>

        {/* people and places: moves faster on wide screens */}
        <div className="min-w-0 lg:col-span-6 lg:col-start-7">
          <div
            ref={rightRef}
            className="hv-noscroll -mx-[var(--hv-gut)] flex snap-x gap-4 overflow-x-auto px-[var(--hv-gut)] will-change-transform lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-x-5 lg:gap-y-14 lg:overflow-visible lg:px-0"
          >
            {pictures.map((p, i) => {
              const inner = <img src={p.src} alt="" className="h-full w-full object-cover" loading="lazy" />
              const span = i === 0 || i === 3 ? 'lg:col-span-2' : ''
              const shift = i === 3 ? 'lg:ml-[14%]' : i === 2 ? 'lg:mt-24' : ''
              return (
                <figure key={p.src} className={`w-[78vw] shrink-0 snap-start sm:w-[52vw] lg:w-auto ${span} ${shift}`}>
                  {i === 0 ? (
                    <Scoop corner="tl" style={{ aspectRatio: p.ratio }} className="overflow-hidden">
                      {inner}
                    </Scoop>
                  ) : (
                    <div className="overflow-hidden" style={{ aspectRatio: wide ? p.ratio : '4 / 3' }}>
                      {inner}
                    </div>
                  )}
                  <figcaption className="hv-small mt-3 max-w-[46ch] text-[var(--hv-mute)]">
                    {p.cap} {p.standIn && <Confirm>Stand-in photo</Confirm>}
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
