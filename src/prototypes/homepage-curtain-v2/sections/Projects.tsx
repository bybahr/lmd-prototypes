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

  // the drawing: hollow modules with ragged gaps, like the hero's wall
  const p = Math.max(22, Math.min(40, W / 34))
  const cols = Math.ceil(W / p)
  const rows = Math.ceil(H / p)
  const cells: { x: number; y: number }[] = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const edge = Math.min(r, c, rows - 1 - r, cols - 1 - c)
      if (hash(r + 5, c + 9) < (edge < 1 ? 0.4 : 0.04)) continue
      cells.push({ x: c * p, y: r * p })
    }

  return (
    <div ref={box} className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[2/1]">
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div ref={cover} className="absolute inset-0 bg-[var(--hv-paper)]" style={{ clipPath: reduced ? 'inset(0 0 100% 0)' : undefined }} aria-hidden>
        <svg className="absolute inset-0 h-full w-full">
          {cells.map((c, i) => (
            <rect key={i} x={c.x + 1.5} y={c.y + 1.5} width={p - 4} height={p - 4} fill="none" stroke="var(--hv-navy)" strokeOpacity="0.32" strokeWidth="1" />
          ))}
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
              A 155 square metre Leyard LN2.9 wall runs the length of the lobby, drawn first as a grid of cabinets and installed as one continuous picture.
            </p>
          </div>
        </figure>

        {/* large crops, uneven sizes */}
        <div className="mt-24 grid gap-x-6 gap-y-16 md:mt-32 md:grid-cols-12">
          <Rise as="figure" className="md:col-span-8">
            <img src={photo(bahrain.photo)} alt={`${bahrain.name}, ${bahrain.place}`} className="aspect-[16/7] w-full object-cover" loading="lazy" />
            <Caption {...bahrain} />
          </Rise>
          <Rise as="figure" className="md:col-span-4 md:mt-32" delay={0.1}>
            <img src={photo(uni.photo)} alt={`${uni.name}, ${uni.place}`} className="aspect-[4/5] w-full object-cover" loading="lazy" />
            <Caption {...uni} />
          </Rise>

          <Rise as="figure" className="md:col-span-5 md:col-start-2">
            <img src={photo(conf.photo)} alt={`${conf.name}, ${conf.place}`} className="aspect-[5/4] w-full object-cover object-[60%_50%]" loading="lazy" />
            <Caption {...conf} />
          </Rise>
          <Rise as="figure" className="md:col-span-6 md:mt-40" delay={0.1}>
            <img src={photo(xpeng.photo)} alt={`${xpeng.name}, ${xpeng.place}`} className="aspect-[3/2] w-full object-cover" loading="lazy" />
            <Caption {...xpeng} />
          </Rise>

          <Rise as="figure" className="md:col-span-4">
            <img src={photo(sitco.photo)} alt={`${sitco.name}, ${sitco.place}`} className="aspect-square w-full object-cover" loading="lazy" />
            <Caption {...sitco} />
          </Rise>
          <Rise as="figure" className="md:col-span-7 md:col-start-6 md:mt-20" delay={0.1}>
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
