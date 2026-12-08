import { P, nav, news } from './data'

function fmt(d: string) {
  const [y, m, day] = d.split('.')
  const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(m) - 1]
  return { day, mon, y }
}

export function News() {
  const [lead, ...rest] = news
  const ld = fmt(lead.date)
  return (
    <section className="pt-28 lg:pt-48">
      <div className="wrap">
        <div className="flex items-end justify-between gap-6 border-b border-[var(--ink)] pb-6">
          <h2 className="display text-[34px] sm:text-[56px] lg:text-[84px]">News</h2>
          <a href="#" className="ulink mb-2 shrink-0 text-[14px] font-medium">
            All news →
          </a>
        </div>

        <article className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8 lg:mt-14 lg:gap-x-8">
          <div className="col-span-12 flex gap-6 lg:col-span-2 lg:flex-col lg:gap-1">
            <p className="numeral text-[64px] lg:text-[80px]">{ld.y}</p>
            <p className="self-end pb-2 text-[14px] text-[var(--mute)] lg:self-auto lg:pb-0">
              {Number(ld.day)} {ld.mon}
            </p>
          </div>
          <a href="#" className="zoom group col-span-12 block lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden bg-[var(--soft)]">
              <img src={lead.img} alt="Joint venture signing ceremony between Leyard Group and Saudi Engineer Holding Group" className="h-full w-full object-cover" />
            </div>
          </a>
          <div className="col-span-12 lg:col-span-4">
            <h3 className="text-[24px] font-medium leading-[1.2] sm:text-[30px]">
              <a href="#" className="ulink">
                {lead.title}
              </a>
            </h3>
            <p className="mt-5 text-[16px] leading-[1.65] text-[var(--ink)]/80">{lead.dek}</p>
          </div>
        </article>

        <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-3 lg:mt-24 lg:gap-x-8">
          {rest.map((n, k) => {
            const d = fmt(n.date)
            return (
              <a key={n.title} href="#" className={`zoom group block ${k === 1 ? 'sm:mt-16' : ''}`}>
                <div className={`${k === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'} overflow-hidden bg-[var(--soft)]`}>
                  <img src={n.img} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-4 text-[13px] tabular-nums text-[var(--mute)]">
                  {d.day} {d.mon} {d.y}
                </p>
                <h3 className="mt-2 text-[18px] font-medium leading-snug">
                  <span className="ulink">{n.title}</span>
                </h3>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* "How can we help you?" (HK) + footer */
export function Contact() {
  return (
    <section id="contact" className="pt-28 lg:pt-48">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-8">
          <h2 className="col-span-12 text-[40px] font-light leading-[1.02] tracking-[-0.02em] sm:text-[64px] lg:col-span-9 lg:text-[104px] xl:text-[128px]">
            How can we
            <br />
            help you?
          </h2>

          <div className="col-span-12 sm:col-span-6 lg:col-span-4 lg:col-start-2">
            <div className="aspect-[3/2] overflow-hidden bg-[var(--soft)]">
              <img src={P + 'integrate-me-2024-meeting.jpg'} alt="Leyard team meeting visitors at Integrate Middle East 2024" className="h-full w-full object-cover" />
            </div>
            <p className="mt-3 text-[13px] text-[var(--mute)]">Meeting customers at Integrate Middle East 2024</p>
          </div>

          <div className="col-span-12 grid gap-10 sm:col-span-6 lg:col-span-6 lg:col-start-7 lg:grid-cols-2">
            <div>
              <p className="text-[13px] font-medium text-[var(--mute)]">Sales, Riyadh</p>
              <a href="mailto:sales@leyardme.sa" className="ulink mt-3 block text-[20px] font-medium sm:text-[22px]">
                sales@leyardme.sa
              </a>
              <a href="tel:+966555902751" className="ulink mt-1 block text-[17px]">
                +966 555 902 751
              </a>
            </div>
            <div>
              <p className="text-[13px] font-medium text-[var(--mute)]">After-sales service</p>
              <a href="mailto:support-emea@leyardgroup.com" className="ulink mt-3 block break-all text-[17px]">
                support-emea@leyardgroup.com
              </a>
              <a href="tel:+4971212614170" className="ulink mt-1 block text-[17px]">
                +49 7121 2614170
              </a>
            </div>
            <div className="lg:col-span-2">
              <p className="text-[13px] font-medium text-[var(--mute)]">Visit</p>
              <p className="mt-3 max-w-[36ch] text-[17px] leading-relaxed">Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia</p>
              <a href="#" className="mt-8 inline-block rounded-[3px] bg-[var(--red)] px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[var(--ink)]">
                Send us a message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const cols = nav.slice(0, 4)
  return (
    <footer className="mt-28 border-t border-[var(--line)] lg:mt-48">
      <div className="wrap pb-10 pt-14 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-2 lg:col-span-4">
            <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[26px] w-auto" />
            <p className="mt-6 max-w-[38ch] text-[14px] leading-relaxed text-[var(--mute)]">
              Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design, manufacturing,
              distribution and servicing of digital displays, video walls and visualisation solutions.
            </p>
            <div className="mt-10 flex items-center gap-5">
              <img src="/hk-editorial/saudi-made.svg" alt="Saudi Made" className="h-20 w-20" />
              <p className="max-w-[20ch] text-[13px] leading-snug text-[var(--mute)]">LED walls produced in the Kingdom of Saudi Arabia</p>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.label} className="lg:col-span-2">
              <p className="text-[13px] font-medium">{c.label}</p>
              <ul className="mt-4 space-y-2 text-[14px] text-[var(--mute)]">
                {c.groups
                  .flatMap((g) => g.links)
                  .slice(0, 6)
                  .map((l) => (
                    <li key={l}>
                      <a href="#" className="ulink hover:text-[var(--ink)]">
                        {l}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--line)] pt-6 text-[13px] text-[var(--mute)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Leyard Middle East. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="ulink">LinkedIn</a>
            <a href="#" className="ulink">Instagram</a>
            <a href="#" className="ulink">X</a>
            <a href="#" className="ulink">YouTube</a>
            <a href="#" className="ulink">Privacy policy</a>
            <a href="#" className="ulink">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
