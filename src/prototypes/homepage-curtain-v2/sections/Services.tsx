import { useLayoutEffect, type ComponentType } from 'react'
import { Arrow, StepLine, useInView } from '../ui'
import { BecomePartner, Configurator, DealRegistration, PartnerPortal, ServicePlans, SupportCase, Training, Warranty } from './illustrations'

/*
 * Support and services. Each service has its own drawing of what it is.
 * For owners, the four drawings stand on the curtain line: two on the high
 * flat, two on the low one. For partners, a white sheet with four more.
 */

type Service = { title: string; text: string; link: string; Ill: ComponentType }

const owners: Service[] = [
  { title: 'Open a support case', text: 'Tell us which wall and what you see. A local engineer picks it up, on site if it needs it.', link: 'Open a case', Ill: SupportCase },
  { title: 'Warranty and EverCare™', text: 'Check what covers your wall. Select series carry the EverCare™ lifetime warranty.', link: 'Check your warranty', Ill: Warranty },
  { title: 'Service plans', text: 'Planned maintenance visits and agreed response times, sized to how critical the wall is.', link: 'Compare plans', Ill: ServicePlans },
  { title: 'Training', text: 'Hands-on courses for your operators and engineers, on your wall or at ours.', link: 'Book training', Ill: Training },
]

const partners: Service[] = [
  { title: 'Partner portal', text: 'Pricing, datasheets, drawings and order status in one place.', link: 'Sign in', Ill: PartnerPortal },
  { title: 'Deal registration', text: 'Register an opportunity early and keep it protected.', link: 'Register a deal', Ill: DealRegistration },
  { title: 'Configurator', text: 'Size a wall, choose a product and download the layout.', link: 'Open the configurator', Ill: Configurator },
  { title: 'Become a partner', text: 'Integrators and resellers across the region: build walls with us.', link: 'Apply', Ill: BecomePartner },
]

function Item({ s, delay = 0 }: { s: Service; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>({ margin: '0px 0px -10% 0px' })
  // Strokes draw in: measure each one and dash it to its own length.
  useLayoutEffect(() => {
    ref.current?.querySelectorAll<SVGGeometryElement>('[pathLength]').forEach((el) => {
      el.removeAttribute('pathLength')
      el.style.setProperty('--len', `${Math.ceil(el.getTotalLength()) + 1}`)
      el.setAttribute('data-draw', '')
    })
  }, [ref])
  return (
    <div ref={ref} className={inView ? 'is-in' : ''} style={{ ['--d' as string]: `${delay}s` }}>
      <div className="mx-auto max-w-[300px] lg:max-w-none">
        <s.Ill />
      </div>
    </div>
  )
}

function Text({ s }: { s: Service }) {
  return (
    <div>
      <h3 className="hv-display text-[clamp(15px,1.15vw,18px)] leading-[1.25]">{s.title}</h3>
      <p className="hv-small mt-3 max-w-[34ch] text-[var(--hv-mute)]">{s.text}</p>
      <a href="#support" className="hv-link mt-4 inline-flex items-center gap-2 text-[15px] text-[var(--hv-red)]">
        {s.link} <Arrow />
      </a>
    </div>
  )
}

export default function Services() {
  const DROP = 56
  return (
    <section id="support" className="bg-[var(--hv-paper)] pb-28 pt-28 md:pb-36 md:pt-40" aria-labelledby="svc-h">
      <div className="hv-wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="svc-h" className="hv-display hv-t-xl lg:col-span-9">
            After the wall goes up
          </h2>
          <p className="hv-lede max-w-[36ch] text-[var(--hv-mute)] lg:col-span-6">
            Support, warranty and training from a team in the Kingdom, for as long as the wall is on.
          </p>
        </div>

        {/* owners: four drawings standing on the curtain line */}
        <div className="mt-16 md:mt-24">
          <div className="hidden lg:block">
            <div className="grid grid-cols-4 items-end gap-10">
              {owners.map((s, i) => (
                <div key={s.title} style={{ transform: i > 1 ? `translateY(${DROP}px)` : undefined }} className="px-[6%]">
                  <Item s={s} delay={i * 0.12} />
                </div>
              ))}
            </div>
            <StepLine at={0.5} sw={0.08} drop={DROP} className="mt-1" />
            <div className="mt-8 grid grid-cols-4 gap-10">
              {owners.map((s, i) => (
                <div key={s.title} style={{ marginTop: i > 1 ? DROP : 0 }}>
                  <Text s={s} />
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:hidden">
            {owners.map((s) => (
              <div key={s.title}>
                <div className="border-b border-[var(--hv-red)] pb-2">
                  <Item s={s} />
                </div>
                <div className="mt-5">
                  <Text s={s} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* partners: a white sheet */}
        <div className="mt-28 bg-white px-6 py-12 md:mt-36 md:px-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h3 className="hv-display hv-t-l max-w-[18ch]">For partners</h3>
            <p className="hv-small max-w-[44ch] text-[var(--hv-mute)]">
              Everything integrators and resellers need, on this site rather than a portal abroad.
            </p>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((s, i) => (
              <div key={s.title} className="lg:border-l lg:border-[var(--hv-line)] lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
                <Item s={s} delay={i * 0.12} />
                <div className="mt-6">
                  <Text s={s} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
