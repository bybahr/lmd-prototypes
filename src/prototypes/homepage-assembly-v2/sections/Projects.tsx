import { useRef } from 'react'
import { projects, type Project } from '../data'
import { useInView, useMedia, useReducedMotion, useScrollProgress } from '../lib/hooks'

/*
 * 6. Projects in the region. Real regional photos from leyardhk.com, large and varied in size.
 * The lead image opens the section with the heading set into its scooped corner. Captions always sit
 * under the photos, never on them. The narrow column drifts against the wide one as you scroll.
 */

function Shot({
  p,
  ratio,
  className = '',
  scoop,
  shift = 0,
  eager,
}: {
  p: Project
  ratio: string
  className?: string
  scoop?: { side: 'tl' | 'tr' | 'br' | 'bl'; r: string }
  shift?: number
  eager?: boolean
}) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15 })
  return (
    <figure ref={ref} className={`rise ${inView ? 'is-in' : ''} ${className}`} style={shift ? { transform: `translateY(${shift}px)` } : undefined}>
      <div
        className={`overflow-hidden rounded-[3px] ${scoop ? `scoop scoop--${scoop.side} scoop--anim ${inView ? 'is-in' : ''}` : ''}`}
        style={{ aspectRatio: ratio, ...(scoop ? { ['--scoop-to' as string]: scoop.r } : {}) }}
      >
        <img src={p.photo} alt={p.alt} className="ph" loading={eager ? 'eager' : 'lazy'} />
      </div>
      <figcaption className="cap">
        <strong>{p.name}</strong>, {p.place}
        {p.year ? `, ${p.year}` : ''}
        <span className="block">{p.detail}</span>
      </figcaption>
    </figure>
  )
}

export default function Projects() {
  const desktop = useMedia('(min-width: 1024px)')
  const reduced = useReducedMotion()
  const gridRef = useRef<HTMLDivElement>(null)
  const p = useScrollProgress(gridRef, 'pass', desktop && !reduced)
  const drift = desktop && !reduced ? (0.5 - p) * 140 : 0
  const P = projects

  return (
    <section id="projects" aria-labelledby="projects-h" className="pb-24 pt-20 lg:pb-36 lg:pt-28">
      <div className="wrap">
        {/* lead: heading in the scooped corner */}
        <div className="relative">
          <Shot p={P.museum} ratio="2.15 / 1" scoop={{ side: 'tl', r: desktop ? 'min(34vw, 520px)' : '42vw' }} eager />
          <div className="pointer-events-none absolute left-0 top-0" style={{ width: desktop ? 'min(26vw, 400px)' : '34vw' }}>
            <h2 id="projects-h" className="v-d1 pointer-events-auto hidden lg:block">
              Built in the region
            </h2>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 lg:hidden">
          <h2 className="v-d1" aria-hidden>
            Built in the region
          </h2>
        </div>
        <p className="t-lead mt-6 max-w-[36em] lg:mt-10">
          Walls we have delivered across Saudi Arabia and the Gulf, from museum lobbies in Riyadh to the show floor at
          LEAP.
        </p>

        <div ref={gridRef} className="mt-16 grid gap-x-6 gap-y-14 lg:mt-24 lg:grid-cols-12 lg:gap-y-24">
          <Shot p={P.university} ratio="4 / 3.3" className="lg:col-span-7" />
          <div className="flex flex-col gap-14 lg:col-span-4 lg:col-start-9 lg:pt-28" style={{ transform: `translateY(${drift}px)` }}>
            <Shot p={P.conference} ratio="16 / 10" />
            <Shot p={P.leap} ratio="4 / 5" />
          </div>

          <Shot p={P.bahrain} ratio="2.4 / 1" className="lg:col-span-8" scoop={{ side: 'br', r: desktop ? '140px' : '72px' }} />
          <Shot p={P.sitco} ratio="1 / 1" className="lg:col-span-4 lg:self-end" />

          <Shot p={P.adnoc} ratio="16 / 10" className="lg:col-span-5 lg:col-start-1" />
          <Shot p={P.xpeng} ratio="16 / 8.5" className="lg:col-span-6 lg:col-start-7 lg:mt-24" />
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--line)] pt-6">
          <a href="#projects" className="lnk">
            All projects
          </a>
          <span className="t-small">Photos from Leyard project pages. Permission to publish each project to confirm.</span>
        </div>
      </div>
    </section>
  )
}
