import { Arrow, StepLine } from '../ui'

const cols = [
  { h: 'Products', l: ['LED walls made in Saudi Arabia', 'Complete™ video walls', 'MicroLED and fine pitch', 'LCD video walls', 'Controllers and software', 'Design your wall'] },
  { h: 'Company', l: ['About Leyard Middle East', 'Projects', 'Solutions', 'News and events', 'Careers'] },
  { h: 'Support', l: ['Open a support case', 'Warranty and EverCare™', 'Training', 'Partner portal', 'Become a partner'] },
]

const hrefs: Record<string, string> = {
  'Design your wall': '#design-your-wall',
  Projects: '#projects',
  Solutions: '#industries',
  'News and events': '#news',
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--hv-paper)]" aria-labelledby="foot-h">
      {/* the curtain line closes the page, stepping back up */}
      <StepLine at={0.3} sw={0.13} drop={56} flip />

      <div className="hv-wrap pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="foot-h" className="hv-display hv-t-l max-w-[16ch]">
              Design your wall with us
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="mailto:sales@leyardme.sa" className="hv-btn hv-btn-red">
                Request a quote <Arrow />
              </a>
              <a href="tel:+966555902751" className="hv-btn hv-btn-line">
                +966 555 902 751
              </a>
            </div>
          </div>

          <address className="not-italic lg:col-span-4 lg:col-start-9 lg:pt-3">
            <p className="hv-small font-semibold">Sales</p>
            <p className="mt-1 text-[18px]">
              <a className="hv-link" href="tel:+966555902751">
                +966 555 902 751
              </a>
              <br />
              <a className="hv-link" href="mailto:sales@leyardme.sa">
                sales@leyardme.sa
              </a>
            </p>
            <p className="hv-small mt-6 font-semibold">Riyadh</p>
            <p className="mt-1 text-[var(--hv-mute)]">
              Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street
              <br />
              Riyadh 12329, Saudi Arabia
            </p>
            <p className="hv-small mt-6 font-semibold">Support</p>
            <p className="mt-1 text-[var(--hv-mute)]">
              <a className="hv-link font-normal" href="mailto:support-emea@leyardgroup.com">
                support-emea@leyardgroup.com
              </a>
              <br />
              +49 7121 2614170
            </p>
          </address>
        </div>

        <div className="mt-20 grid gap-10 border-t border-[var(--hv-line)] pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[26px] w-auto" />
            <img src="/homepage-curtain-v2/saudi-made.svg" alt="Saudi Made" className="mt-8 h-14 w-auto" />
          </div>
          {cols.map((c) => (
            <nav key={c.h} aria-label={c.h} className="lg:col-span-3">
              <p className="hv-small font-semibold">{c.h}</p>
              <ul className="mt-3 space-y-2">
                {c.l.map((l) => (
                  <li key={l}>
                    <a href={hrefs[l] ?? '#top'} className="hv-small text-[var(--hv-mute)] transition-colors hover:text-[var(--hv-navy)]">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="hv-tiny mt-16 flex flex-wrap items-center justify-between gap-4 text-[var(--hv-mute)]">
          <p>© 2026 Leyard Middle East. Part of the Leyard group.</p>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-[var(--hv-navy)]">
              Privacy
            </a>
            <a href="#top" className="hover:text-[var(--hv-navy)]">
              Terms
            </a>
            <a href="#top" lang="ar" className="text-[14px] font-semibold text-[var(--hv-navy)]">
              العربية
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
