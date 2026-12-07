import { useInView } from '../lib/hooks'

/*
 * 10. Footer. The page closes the way the hero ends: the flat red block, this time with the scooped corner,
 * holding the sales contacts. Saudi Made mark, Riyadh address and the site map underneath, on white.
 */

const cols = [
  { title: 'Products', links: ['LED walls made in Saudi Arabia', 'Design your wall', 'LED video walls', 'Complete™ video walls', 'LCD video walls', 'Large-format and touch', 'Controllers and software', 'Home cinema'] },
  { title: 'Solutions', links: ['Government', 'Control rooms', 'Corporate', 'Education', 'Museums', 'Retail', 'All 16 sectors'] },
  { title: 'Support', links: ['Open a support case', 'Warranty and EverCare™', 'Service plans', 'Training', 'Partner portal', 'Become a partner'] },
  { title: 'Company', links: ['About Leyard Middle East', 'Projects', 'Insights', 'Careers', 'Downloads', 'Contact'] },
]

const HREF: Record<string, string> = { 'Design your wall': '#design-your-wall', 'All 16 sectors': '#solutions', Projects: '#projects', Insights: '#news', Contact: '#contact', 'About Leyard Middle East': '#about' }

export default function Footer() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 })
  return (
    <footer id="contact" className="pt-8">
      <div className="wrap">
        <div
          ref={ref}
          className={`on-red scoop scoop--tl scoop--anim grid gap-12 bg-[var(--red)] px-6 pb-12 pt-28 text-white sm:px-10 lg:grid-cols-12 lg:gap-x-8 lg:px-14 lg:pb-16 lg:pt-16 ${inView ? 'is-in' : ''}`}
          style={{ ['--scoop-to' as string]: 'clamp(88px, 14vw, 220px)' }}
        >
          <div className="lg:col-span-6 lg:col-start-4 xl:col-start-3 xl:col-span-6">
            <h2 className="v-d1 text-white">Talk to our team in Riyadh</h2>
            <p className="mt-6 max-w-[30em] text-[17px] leading-[1.6] text-white/85">
              Tell us about the space and we will come back with a layout, a product and a price.
            </p>
            <a href="mailto:sales@leyardme.sa" className="btn btn--paper mt-10">
              Request a quote
            </a>
          </div>
          <dl className="grid content-end gap-6 text-[15px] lg:col-span-3 lg:col-start-10">
            <div>
              <dt className="text-white/70">Sales</dt>
              <dd className="mt-1">
                <a href="tel:+966555902751" className="text-[20px] font-semibold tabular-nums hover:underline">
                  +966 555 902 751
                </a>
              </dd>
              <dd>
                <a href="mailto:sales@leyardme.sa" className="hover:underline">
                  sales@leyardme.sa
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/70">Office</dt>
              <dd className="mt-1 leading-[1.5]">
                Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia
              </dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-20">
          <div className="lg:col-span-4">
            <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[26px] w-auto" />
            <p className="t-small mt-6 max-w-[28em]">
              Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global maker of LED displays,
              video walls and visualisation solutions.
            </p>
            <div className="mt-8 flex items-center gap-5">
              <img src="/homepage-assembly-v2/saudi-made.svg" alt="Saudi Made" className="h-[64px] w-auto grayscale brightness-[0.35]" />
              <p className="t-small max-w-[16em]">
                Made in Saudi Arabia. <span className="confirm mt-2">Programme membership to confirm</span>
              </p>
            </div>
          </div>
          <nav className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8" aria-label="Footer">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-[14px] font-semibold">{c.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href={HREF[l] ?? '#top'} className="text-[14px] text-[var(--ink-2)] hover:text-[var(--red)]">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--line)] py-6 text-[13px] text-[var(--ink-2)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Leyard Middle East</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#top" className="hover:text-[var(--ink)]">
              Privacy
            </a>
            <a href="#top" className="hover:text-[var(--ink)]">
              Terms
            </a>
            <span>
              <span className="font-semibold text-[var(--ink)]">EN</span> · <span lang="ar">عربي</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
