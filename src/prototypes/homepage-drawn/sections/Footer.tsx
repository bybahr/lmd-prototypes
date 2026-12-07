import { Arrow, InView, Photo, img } from '../ui'

const cols = [
  { h: 'Products', l: ['LED walls made in Saudi Arabia', 'Complete™ video walls', 'LED video walls', 'LCD video walls', 'Controllers and software', 'Design your wall'] },
  { h: 'Company', l: ['About us', 'Solutions', 'Projects', 'News and events', 'Careers'] },
  { h: 'Support', l: ['Open a support case', 'Warranty and EverCare™', 'Service plans', 'Training', 'Partner portal'] },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-white">
      <div className="wrap pb-10">
        <figure>
          <Photo src={img('saudi-new.jpg')} alt="Riyadh skyline at dusk" ratio="21 / 8" corner="tl" reveal={{ cols: 14, rows: 5 }} className="max-sm:!aspect-[4/3]" />
          <figcaption className="t-cap mute mt-3">Riyadh, where our sales and service teams are based.</figcaption>
        </figure>
        <InView className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="hd-display t-l rise">
              Talk to our team
              <br />
              in Riyadh
            </h2>
            <div className="rise mt-10 grid gap-8 sm:grid-cols-2" style={{ ['--d' as string]: '0.1s' }}>
              <div>
                <p className="t-small mute">Sales</p>
                <a href="tel:+966555902751" className="mt-1 block text-[clamp(20px,1.8vw,28px)] font-semibold hover:text-[var(--hd-red)]">
                  +966 555 902 751
                </a>
                <a href="mailto:sales@leyardme.sa" className="mt-1 block text-[clamp(20px,1.8vw,28px)] font-semibold hover:text-[var(--hd-red)]">
                  sales@leyardme.sa
                </a>
              </div>
              <div>
                <p className="t-small mute">Office</p>
                <address className="t-body mt-1 not-italic">
                  Um Al Hamam Al Gharbi,
                  <br />
                  Abo Baker bin Shaikan Street,
                  <br />
                  Riyadh 12329, Saudi Arabia
                </address>
                <a href="#contact" className="lnk t-small mt-4">
                  Get directions <Arrow size={12} />
                </a>
              </div>
            </div>
            <a href="#design-your-wall" className="hd-btn hd-btn-red rise mt-10" style={{ ['--d' as string]: '0.2s' }}>
              Design your wall with us <Arrow />
            </a>
          </div>
          <nav className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5 lg:pt-3" aria-label="Footer">
            {cols.map((c) => (
              <div key={c.h}>
                <p className="t-small font-semibold">{c.h}</p>
                <ul className="mt-4 grid gap-2.5">
                  {c.l.map((x) => (
                    <li key={x}>
                      <a href={x === 'Design your wall' ? '#design-your-wall' : '#top'} className="t-small mute hover:text-[var(--hd-navy)]">
                        {x}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </InView>

        <div className="mt-20 flex flex-col gap-8 border-t border-[var(--hd-line)] pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-8">
            <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[22px] w-auto" />
            <img src="/homepage-drawn/saudi-made-navy.svg" alt="Saudi Made" className="h-12 w-auto" />
          </div>
          <div className="t-cap mute flex flex-wrap gap-x-6 gap-y-2">
            <span>© 2026 Leyard Middle East</span>
            <a href="#top" className="hover:text-[var(--hd-navy)]">
              Privacy
            </a>
            <a href="#top" className="hover:text-[var(--hd-navy)]">
              Terms
            </a>
            <span>Support EMEA: support-emea@leyardgroup.com</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
