import type { CSSProperties } from 'react'
import { Arrow, InView, Photo, photo, useParallax } from '../ui'

const points = [
  {
    t: 'Made in Saudi Arabia',
    d: 'Our own production facility in the Kingdom makes LED video walls for customers across the region.',
  },
  {
    t: 'Delivered within weeks',
    d: 'Producing locally keeps pricing steady and gets your wall to site within weeks, not months.',
  },
  {
    t: 'Local sales and service',
    d: 'Every project is backed by sales, engineering and service teams based in Saudi Arabia.',
  },
  {
    t: 'EverCare™ Lifetime Warranty',
    d: 'Lifetime cover on select series, with service plans for the rest of the range.',
  },
  {
    t: 'A Saudi joint venture',
    d: 'Engineer Holding Group holds 51%, Leyard Hong Kong 49%. Built for Made in Saudi and Vision 2030.',
  },
  {
    t: 'Part of the Leyard group',
    d: 'Displays since 1995, with Planar, eyevis and NaturalPoint in the same family.',
  },
]

function Point({ i }: { i: number }) {
  const p = points[i]
  return (
    <InView className="relative pt-6" threshold={0.5}>
      <span className="bar-draw absolute left-0 top-0 h-[2px] w-10 bg-[var(--hd-red)]" />
      <h3 className="rise text-[19px] font-semibold leading-snug">{p.t}</h3>
      <p className="rise t-body mute mt-2 max-w-[34ch]" style={{ '--d': '0.08s' } as CSSProperties}>
        {p.d}
      </p>
    </InView>
  )
}

export default function Intro() {
  const slow = useParallax<HTMLDivElement>(-0.08)
  const fast = useParallax<HTMLDivElement>(0.06)
  return (
    <section id="about" className="wrap relative bg-white pb-24 pt-20 sm:pt-28 lg:pb-36 lg:pt-36">
      <InView className="grid gap-10 lg:grid-cols-12">
        <h2 className="hd-display t-xl rise lg:col-span-10">
          Made in the Kingdom.
          <br />
          Backed by Leyard.
        </h2>
        <div className="lg:col-span-5 lg:col-start-1">
          <p className="t-lead rise" style={{ '--d': '0.1s' } as CSSProperties}>
            Leyard Middle East makes LED video walls in Saudi Arabia for customers across the region. We are a Saudi joint venture
            and part of Leyard, the display maker behind the screens at two Olympic Games.
          </p>
          <a href="#about" className="lnk rise mt-7" style={{ '--d': '0.18s' } as CSSProperties}>
            Get to know Leyard Middle East <Arrow />
          </a>
        </div>
      </InView>

      {/* Big people photo, revealed cabinet by cabinet; factory stand-in and the first two points beside it */}
      <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
        <figure className="lg:col-span-8">
          <Photo
            src={photo('saudi-jv-signing.jpg')}
            alt="Leyard and Saudi partners at the joint venture signing"
            corner="tr"
            reveal={{ cols: 10, rows: 6 }}
            ratio="16 / 10"
          />
          <figcaption className="t-cap mute mt-3">Leyard and Engineer Holding Group at the joint venture signing.</figcaption>
        </figure>
        <div className="flex flex-col justify-end gap-10 lg:col-span-4">
          <div ref={fast}>
            <Photo src={photo('leyard-manufacturing-base.jpg')} alt="A Leyard production base" ratio="4 / 3" corner="bl" size="s" />
            <p className="t-cap mute mt-3">
              A Leyard production base in China. <span className="text-[var(--hd-red)]">Stand-in until photos of the Saudi facility arrive.</span>
            </p>
          </div>
          <Point i={0} />
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
        <figure className="order-last lg:order-none lg:col-span-4" ref={slow}>
          <Photo src={photo('integrate-me-2024-meeting.jpg')} alt="Meeting customers on the Leyard stand" ratio="4 / 5" />
          <figcaption className="t-cap mute mt-3">Meeting customers on the Leyard stand, Integrate Middle East, Dubai, 2024.</figcaption>
        </figure>
        <div className="grid content-start gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:pt-24">
          <Point i={1} />
          <Point i={2} />
          <Point i={3} />
          <Point i={4} />
          <div className="sm:col-start-2">
            <Point i={5} />
          </div>
        </div>
      </div>
    </section>
  )
}
