import type { ComponentType } from 'react'
import { useInView } from '../lib/hooks'
import {
  BecomePartner,
  Configurator,
  DealRegistration,
  PartnerPortal,
  ServicePlan,
  SupportCase,
  Training,
  Warranty,
} from './serviceDrawings'

/*
 * 7. Support and services. Each service gets its own drawing of what the service is, in the hero's pen.
 * No boxes: the drawings stand on a ground line, like figures on a sheet. They assemble from their parts
 * as they come into view (the hero's build-up idea, used here and nowhere else below the hero).
 */

type Service = { title: string; text: string; link: string; Drawing: ComponentType }

const after: Service[] = [
  { title: 'Open a support case', text: 'Report a fault and follow the fix with our service team in the Kingdom.', link: 'Open a case', Drawing: SupportCase },
  { title: 'Warranty and EverCare™', text: 'Check what your wall is covered for. Select series carry the EverCare™ Lifetime Warranty.', link: 'Check cover', Drawing: Warranty },
  { title: 'Service plans', text: 'Planned visits, spare modules on hand and agreed response times for walls that cannot go dark.', link: 'Compare plans', Drawing: ServicePlan },
  { title: 'Training', text: 'Hands-on sessions for your operators and technicians, on site or at our Riyadh office.', link: 'Book training', Drawing: Training },
]

const partners: Service[] = [
  { title: 'Partner portal', text: 'Datasheets, drawings, price lists and marketing material, in one sign-in.', link: 'Sign in', Drawing: PartnerPortal },
  { title: 'Deal registration', text: 'Register your project early to protect it and get project pricing.', link: 'Register a deal', Drawing: DealRegistration },
  { title: 'Configurator', text: 'Size a wall, choose a pitch and get the cabinet count and power figures for your proposal.', link: 'Open the configurator', Drawing: Configurator },
  { title: 'Become a partner', text: 'Integrators and resellers in the region: sell, install and service Leyard with us.', link: 'Apply', Drawing: BecomePartner },
]

function Figure({ s, i }: { s: Service; i: number }) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.35 })
  const { Drawing } = s
  return (
    <article ref={ref} className={`asm ${inView ? 'is-in' : ''}`} style={{ ['--d' as string]: `${i * 0.08}s` }}>
      <div className="border-b border-[var(--ink)] pb-3">
        <Drawing />
      </div>
      <h4 className="t-title mt-6">{s.title}</h4>
      <p className="t-body mt-2">{s.text}</p>
      <a href="#services" className="lnk mt-5 !text-[14px]">
        {s.link}
      </a>
    </article>
  )
}

function Group({ title, intro, items }: { title: string; intro: string; items: Service[] }) {
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
        <h3 className="v-d3 shrink-0">{title}</h3>
        <p className="t-body">{intro}</p>
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((s, i) => (
          <Figure key={s.title} s={s} i={i} />
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section id="services" aria-labelledby="services-h" className="border-t border-[var(--line)] pb-24 pt-20 lg:pb-36 lg:pt-28">
      <div className="wrap">
        <div ref={ref} className={`rise grid gap-6 lg:grid-cols-12 ${inView ? 'is-in' : ''}`}>
          <h2 id="services-h" className="v-d1 lg:col-span-8">
            Here after the wall goes up
          </h2>
        </div>
        <div className="mt-14 flex flex-col gap-24 lg:mt-20 lg:gap-32">
          <Group title="After installation" intro="For everyone who runs a Leyard wall." items={after} />
          <Group title="For partners" intro="For integrators, resellers and consultants." items={partners} />
        </div>
      </div>
    </section>
  )
}
