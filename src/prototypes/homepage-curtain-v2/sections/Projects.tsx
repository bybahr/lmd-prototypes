import { useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../data'
import { Arrow, Rise, photo, useProgress, useReduced } from '../ui'

/*
 * Projects in the region. The curtain comes back once, on the lead project:
 * above the stepped line the wall is still a drawing of hollow modules, below
 * it the photo of the finished wall. The line rises as the photo scrolls up.
 */

const hash = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0
  h = (h ^ (h >>> 13)) * 1274126177
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

function CurtainPhoto({ src, alt }: { src: string; alt: string }) {
  const reduced = useReduced()
  const box = useRef<HTMLDivElement>(null)
  const cover = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const [size, setSize] = useState({ w: 1200, h: 600 })

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { w: W, h: H } = size
  const xs = W * 0.57
  const sw = Math.min(220, Math.max(90, W * 0.13))
  const D = Math.min(70, Math.max(26, H * 0.1))

  useProgress(box, (p) => {
    // p runs 0..1 as the photo crosses the viewport; the curtain rises over the middle part
    const t = reduced ? 1 : Math.min(1, Math.max(0, (p - 0.28) / 0.34))
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
    const yR = H + D + 4 - (H + 2 * D + 8) * e
    const yL = yR - D
    const k = sw / 2
    const edge = `M -4 ${yL} L ${xs} ${yL} C ${xs + k} ${yL} ${xs + sw - k} ${yR} ${xs + sw} ${yR} L ${W + 4} ${yR}`
    if (cover.current) cover.current.style.clipPath = `path('M -4 -4 L ${W + 4} -4 L ${W + 4} ${yR} L ${xs + sw} ${yR} C ${xs + sw - k} ${yR} ${xs + k} ${yL} ${xs} ${yL} L -4 ${yL} Z')`
    line.current?.setAttribute('d', edge)
  })

  // The drawing, traced over riyadh-museum-lobby.jpg (1400 x 690) and scaled the way
  // the photo is (slice = object-cover): the three screen runs as LED modules, the
  // pillars, the wall's frame, the ceiling and the floor line.
  const segs = [
    { x0: 4, x1: 396, y0: 207, y1: 472 },
    { x0: 532, x1: 982, y0: 212, y1: 458 },
    { x0: 1166, x1: 1372, y0: 215, y1: 434 },
  ]
  const P = 30
  const mods: { x: number; y: number }[] = []
  segs.forEach((g, gi) => {
    const cols = Math.floor((g.x1 - g.x0) / P)
    const rows = Math.floor((g.y1 - g.y0) / P)
    const ox = g.x0 + ((g.x1 - g.x0) - cols * P) / 2
    const oy = g.y0 + ((g.y1 - g.y0) - rows * P) / 2
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        if (hash(r + gi * 31, c + 7) < 0.03) continue
        mods.push({ x: ox + c * P, y: oy + r * P })
      }
  })

  return (
    <div ref={box} className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[2/1]">
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div ref={cover} className="absolute inset-0 bg-[var(--hv-paper)]" style={{ clipPath: reduced ? 'inset(0 0 100% 0)' : undefined }} aria-hidden>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1400 690" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="var(--hv-navy)" strokeWidth="1" vectorEffect="non-scaling-stroke">
            {mods.map((m, i) => (
              <rect key={i} x={m.x + 2} y={m.y + 2} width={P - 4} height={P - 4} strokeOpacity="0.4" vectorEffect="non-scaling-stroke" />
            ))}
            {/* wall frame, ceiling, floor */}
            <path d="M0 178 L1400 186 M0 506 L1400 476" vectorEffect="non-scaling-stroke" />
            <path d="M0 150 L432 150 L432 162 L0 162 M1098 162 L1400 162 M1098 176 L1400 176" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
            {/* pillars, with their side faces */}
            <path d="M400 112 L400 535 L508 532 L508 98 M508 98 L528 86 L528 515 L508 532 M400 112 L508 98" vectorEffect="non-scaling-stroke" />
            <path d="M985 140 L1045 104 L1045 506 L985 488 Z M1045 104 L1162 104 L1162 506 L1045 506" vectorEffect="non-scaling-stroke" />
            {/* floor */}
            <path d="M0 540 L400 535 M528 515 L985 492 M1162 506 L1400 470" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
      </div>
      {!reduced && (
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path ref={line} fill="none" stroke="var(--hv-red)" strokeWidth="2" />
        </svg>
      )}
    </div>
  )
}

function Caption({ name, place, year, detail, className = '' }: { name: string; place: string; year?: string; detail: string; className?: string }) {
  return (
    <figcaption className={`mt-4 ${className}`}>
      <p className="hv-display text-[15px] leading-[1.3]">{name}</p>
      <p className="hv-small mt-1 text-[var(--hv-mute)]">
        {place}
        {year ? `, ${year}` : ''} · {detail}
      </p>
    </figcaption>
  )
}

export default function Projects() {
  const [lead, bahrain, uni, conf, xpeng, sitco, adnoc] = projects
  return (
    <section id="projects" className="bg-[var(--hv-paper)] pb-28 pt-28 md:pb-40 md:pt-36" aria-labelledby="proj-h">
      <div className="hv-wrap">
        <h2 id="proj-h" className="hv-display hv-t-xl max-w-[14ch]">
          Built in the region
        </h2>

        <figure className="mt-12 md:mt-16">
          <CurtainPhoto src={photo(lead.photo)} alt={`${lead.name}, ${lead.place}: a large LED wall across the lobby`} />
          <div className="mt-5 grid gap-4 md:grid-cols-12">
            <Caption {...lead} className="mt-0 md:col-span-6" />
            <p className="hv-small max-w-[52ch] text-[var(--hv-mute)] md:col-span-6">
              A 155 square metre Leyard LN2.9 wall runs the length of the museum’s lobby, in three runs between the pillars.
            </p>
          </div>
        </figure>

        {/* large crops, uneven sizes */}
        <div className="mt-20 grid gap-x-6 gap-y-12 md:mt-24 md:grid-cols-12">
          <Rise as="figure" className="md:col-span-8">
            <img src={photo(bahrain.photo)} alt={`${bahrain.name}, ${bahrain.place}`} className="aspect-[16/7] w-full object-cover" loading="lazy" />
            <Caption {...bahrain} />
          </Rise>
          <Rise as="figure" className="md:col-span-4 md:mt-16" delay={0.1}>
            <img src={photo(uni.photo)} alt={`${uni.name}, ${uni.place}`} className="aspect-[4/5] w-full object-cover" loading="lazy" />
            <Caption {...uni} />
          </Rise>

          <Rise as="figure" className="md:col-span-5 md:col-start-2">
            <img src={photo(conf.photo)} alt={`${conf.name}, ${conf.place}`} className="aspect-[5/4] w-full object-cover object-[60%_50%]" loading="lazy" />
            <Caption {...conf} />
          </Rise>
          <Rise as="figure" className="md:col-span-6 md:mt-20" delay={0.1}>
            <img src={photo(xpeng.photo)} alt={`${xpeng.name}, ${xpeng.place}`} className="aspect-[3/2] w-full object-cover" loading="lazy" />
            <Caption {...xpeng} />
          </Rise>

          <Rise as="figure" className="md:col-span-4">
            <img src={photo(sitco.photo)} alt={`${sitco.name}, ${sitco.place}`} className="aspect-square w-full object-cover" loading="lazy" />
            <Caption {...sitco} />
          </Rise>
          <Rise as="figure" className="md:col-span-7 md:col-start-6 md:mt-10" delay={0.1}>
            <img src={photo(adnoc.photo)} alt={`${adnoc.name}, ${adnoc.place}`} className="aspect-[16/9] w-full object-cover" loading="lazy" />
            <Caption {...adnoc} />
          </Rise>
        </div>

        <div className="mt-20 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-[var(--hv-line)] pt-8">
          <a href="#projects" className="hv-btn hv-btn-line">
            All projects <Arrow />
          </a>
          <p className="hv-small max-w-[56ch] text-[var(--hv-mute)]">Projects from Leyard group case studies. Fuller detail and photo permissions to come from the client.</p>
        </div>
      </div>
    </section>
  )
}
