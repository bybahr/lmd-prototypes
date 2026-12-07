import { certificates, facts } from '../data'
import { useInView } from '../lib/hooks'

/*
 * 2. Facts and certifications.
 * Each figure is set as a dimension on the drawing: extension lines, a dimension line with arrowheads,
 * and the figure in the gap. The lines draw out from the figure when the strip comes into view.
 * Certificates sit in a title block, as on the hero's sheet.
 */

function Dimension({ value, show, delay }: { value: string; show: boolean; delay: number }) {
  const t = { transition: `transform 1s cubic-bezier(0.22,1,0.36,1) ${delay}s`, transform: show ? 'scaleX(1)' : 'scaleX(0)' }
  return (
    <div className="relative flex items-center">
      {/* extension lines */}
      <span className="absolute left-0 top-1/2 h-9 w-px -translate-y-1/2 bg-[var(--ink)]" />
      <span className="absolute right-0 top-1/2 h-9 w-px -translate-y-1/2 bg-[var(--ink)]" />
      {/* left half: arrowhead at the left end */}
      <span className="relative h-px flex-1 origin-right bg-[var(--ink)]" style={t}>
        <svg className="absolute -left-px -top-[4px]" width="10" height="9" viewBox="0 0 10 9" aria-hidden>
          <path d="M0,4.5 L10,0.5 L10,8.5 Z" fill="var(--ink)" />
        </svg>
      </span>
      <span className="v-num px-3 sm:px-4"  style={{ opacity: show ? 1 : 0, transition: `opacity .6s ease-out ${delay}s` }}>
        {value}
      </span>
      <span className="relative h-px flex-1 origin-left bg-[var(--ink)]" style={t}>
        <svg className="absolute -right-px -top-[4px]" width="10" height="9" viewBox="0 0 10 9" aria-hidden>
          <path d="M10,4.5 L0,0.5 L0,8.5 Z" fill="var(--ink)" />
        </svg>
      </span>
    </div>
  )
}

export default function Facts() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.35 })
  return (
    <section ref={ref} aria-label="Facts and certifications" className="wrap pb-16 pt-20 lg:pb-20 lg:pt-28">
      <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
        {facts.map((f, i) => (
          <div key={f.label}>
            <Dimension value={f.value} show={inView} delay={i * 0.12} />
            <p className="t-body mt-4 text-center">{f.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-col gap-6 border-t border-[var(--line)] pt-8 lg:mt-20 lg:flex-row lg:items-start lg:justify-between">
        <p className="t-body max-w-[30em]">
          Figures as published by Leyard. Certificates for the Saudi facility are being gathered for this page.
        </p>
        <div className="w-full lg:w-[440px]">
          <dl className="tblock">
            <div>
              <dt className="!text-[var(--ink)] font-semibold">Certifications</dt>
              <dd>
                <span className="confirm">To confirm</span>
              </dd>
            </div>
            {certificates.map((c) => (
              <div key={c.name}>
                <dt className="!text-[var(--ink)]">{c.name}</dt>
                <dd className="!font-normal text-[var(--ink-2)]">{c.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
