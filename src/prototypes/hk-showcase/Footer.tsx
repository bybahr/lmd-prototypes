const cols = [
  { t: 'Products', l: ['LED walls made in Saudi', 'MicroLED', 'Fine pitch LED', 'LCD video walls', 'Complete video walls', 'Controllers & software'] },
  { t: 'Projects', l: ['Saudi Arabia', 'UAE', 'Bahrain', 'Global landmarks'] },
  { t: 'Solutions', l: ['Control rooms', 'Corporate', 'Retail', 'Museums', 'Sports & events', 'Transportation'] },
  { t: 'Company', l: ['About us', 'Made in Saudi', 'Support', 'Press', 'Contact'] },
]

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-[var(--line)] md:mt-40">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-5 py-16 md:px-10 md:py-20">
        <div className="col-span-12 lg:col-span-4">
          <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[30px] w-auto" />
          <p className="mt-6 max-w-[38ch] text-[14.5px] leading-relaxed text-[var(--mute)]">
            Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design, manufacturing,
            distribution and servicing of digital displays, video walls and visualization solutions.
          </p>
          <div className="mt-8 flex items-center gap-5">
            <img src="/hk-showcase/saudi-made.svg" alt="Saudi Made" className="h-16 w-auto" />
            <p className="max-w-[22ch] text-[13.5px] leading-snug">
              LED walls produced in the Kingdom, in support of Vision 2030.
            </p>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.t} className="col-span-6 sm:col-span-3 lg:col-span-2">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">{c.t}</p>
            <ul className="mt-3">
              {c.l.map((x) => (
                <li key={x}>
                  <a href="#" className="inline-block py-1.5 text-[14.5px] transition-colors hover:text-[var(--red)]">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 text-[13px] text-[var(--mute)] md:flex-row md:items-center md:justify-between md:px-10">
          <p>© 2026 Leyard Middle East. Riyadh, Saudi Arabia.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="link-u">
              Privacy policy
            </a>
            <a href="#" className="link-u">
              Cookies
            </a>
            <a href="#" className="link-u">
              LinkedIn
            </a>
            <a href="#" className="link-u">
              Instagram
            </a>
            <a href="#" className="link-u">
              YouTube
            </a>
            <a href="#" className="link-u" lang="ar">
              عربي
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
