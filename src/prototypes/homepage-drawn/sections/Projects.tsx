import type { CSSProperties } from 'react'
import { projects, type Project } from '../data'
import { Arrow, InView, Photo, photo, useParallax } from '../ui'

function Item({ p, corner }: { p: Project; corner?: 'tl' | 'tr' | 'bl' | 'br' }) {
  return (
    <a href="#projects" className="group block">
      <div className="overflow-hidden">
        <Photo
          src={photo(p.photo)}
          alt={`${p.title}, ${p.place}`}
          ratio={p.ratio}
          position={p.position}
          corner={corner}
          imgClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-6">
        <div>
          <h3 className="t-s font-semibold group-hover:text-[var(--hd-red)]">{p.title}</h3>
          <p className="t-small mute mt-1">{[p.place, p.year, p.detail].filter(Boolean).join('  ·  ')}</p>
        </div>
        <span className="mt-1 opacity-40 transition-opacity group-hover:opacity-100">
          <Arrow dir="up-right" />
        </span>
      </div>
    </a>
  )
}

export default function Projects() {
  const fast = useParallax<HTMLDivElement>(0.14)
  const left = projects.filter((_, i) => i % 2 === 1)
  const right = projects.filter((_, i) => i % 2 === 0)
  return (
    <section id="projects" className="wrap bg-white pb-24 pt-24 lg:pb-40 lg:pt-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-8">
        {/* Left column: the heading, then every other project */}
        <div className="grid content-start gap-14 lg:col-span-5 lg:gap-20">
          <InView>
            <h2 className="hd-display t-l rise">
              Built in
              <br />
              the region
            </h2>
            <p className="t-lead mute rise mt-5 max-w-[34ch]" style={{ '--d': '0.08s' } as CSSProperties}>
              Museums, campuses, boardrooms and show floors in Riyadh, Bahrain, Dubai and Abu Dhabi.
            </p>
            <a href="#projects" className="lnk rise mt-7" style={{ '--d': '0.16s' } as CSSProperties}>
              All projects <Arrow />
            </a>
          </InView>
          {left.map((p, i) => (
            <Item key={p.title} p={p} corner={i === 1 ? 'tl' : undefined} />
          ))}
        </div>
        {/* Right column moves faster, so the two drift past each other */}
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-40">
          <div ref={fast} className="grid gap-14 lg:gap-20">
            {right.map((p, i) => (
              <Item key={p.title} p={p} corner={i === 0 ? 'tr' : i === 2 ? 'br' : undefined} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
