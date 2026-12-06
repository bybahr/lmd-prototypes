import { useEffect, useState } from 'react'
import './hero-drawn.css'
import Hero from './Hero'
import {
  allMarkets,
  landmarks,
  markets,
  mgpSizes,
  nav,
  navCta,
  news,
  products,
  projects,
  services,
  trust,
  type Lang,
} from './content'

const IMG = '/shared/leyardme'
const navTargets = ['#products', '#markets', '#projects', '#about', '#services', '#contact']

function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 2.2)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const rtl = lang === 'ar'
  return (
    <header
      dir={rtl ? 'rtl' : 'ltr'}
      lang={lang}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid || open ? 'bg-[#071013]/92 backdrop-blur-md' : 'bg-gradient-to-b from-[#050a0c]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-8 px-5 sm:px-8 lg:px-[3vw]">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East home">
          <img src={`${IMG}/logo-white.png`} alt="Leyard Middle East" className="h-[22px] w-auto sm:h-[24px]" />
        </a>
        <nav className="hidden flex-1 items-center gap-7 text-[14px] text-white/80 lg:flex">
          {nav[lang].map((n, i) => (
            <a key={n} href={navTargets[i]} className="transition-colors hover:text-white">
              {n}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-3 lg:ms-0">
          <div className="hd-mono flex overflow-hidden rounded-[3px] border border-white/20 text-[11px]">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1.5 ${lang === 'en' ? 'bg-white text-[#071013]' : 'text-white/70 hover:text-white'}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={`px-2.5 py-1.5 font-[IBM_Plex_Sans_Arabic] ${lang === 'ar' ? 'bg-white text-[#071013]' : 'text-white/70 hover:text-white'}`}
            >
              عربي
            </button>
          </div>
          <a href="#contact" className="hd-btn hd-btn-red hidden !py-2 !text-[13px] sm:inline-flex">
            {navCta[lang]}
          </a>
          <button
            type="button"
            className="rounded-[3px] border border-white/20 p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block h-px w-5 bg-white" />
            <span className="mt-1.5 block h-px w-5 bg-white" />
            <span className="mt-1.5 block h-px w-5 bg-white" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-5 pb-6 lg:hidden">
          {nav[lang].map((n, i) => (
            <a key={n} href={navTargets[i]} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3.5 text-[15px]">
              {n}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="hd-btn hd-btn-red mt-5 w-full justify-center">
            {navCta[lang]}
          </a>
        </nav>
      )}
    </header>
  )
}

function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div>
      <div className={dark ? 'hd-section-rule-dark w-full' : 'hd-section-rule w-full'} />
      <p className={`hd-mono mt-4 text-[11px] tracking-[0.18em] uppercase ${dark ? 'text-white/55' : 'text-[#112228]/55'}`}>
        {children}
      </p>
    </div>
  )
}

function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="hd-tag bg-amber-300/90 text-[#3b2a00]">{children}</span>
}

function TrustStrip() {
  return (
    <section className="border-b border-white/10 bg-[#050a0c]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-px px-5 sm:px-8 md:grid-cols-5 lg:px-[3vw]">
        {trust.map((t) => (
          <div key={t.k} className="py-7 pe-4">
            <p className="hd-display text-[15px] text-white sm:text-[17px]">{t.k}</p>
            <p className="mt-2 text-[13px] leading-snug text-white/55">{t.v}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function MadeInSaudi() {
  const steps = [
    { n: 'Design', d: 'Your wall drawn to the millimetre by our engineers.' },
    { n: 'Make', d: 'LED cabinets produced at our facility in the Kingdom.' },
    { n: 'Install', d: 'Mounted and calibrated by local teams.' },
    { n: 'Service', d: 'Local sales and service teams in Saudi Arabia.' },
  ]
  return (
    <section id="about" className="bg-white text-[#112228]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:px-[3vw] lg:py-28">
        <div>
          <Eyebrow>Made in Saudi Arabia</Eyebrow>
          <h2 className="hd-display mt-6 text-[28px] leading-[1.15] sm:text-[38px]">
            LED walls made in the Kingdom, for the Kingdom.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#112228]/75">
            With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom for customers
            across the region. Producing locally means pricing stays steady and walls are delivered within weeks.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#112228]/65">
            Leyard Middle East is a joint venture between Saudi Engineer Holding Group (51%) and Leyard Hong Kong
            (49%), set up for LED display and LED lighting production in support of Made in Saudi and Vision 2030.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.n}>
                <p className="hd-mono text-[11px] text-[#af272f]">0{i + 1}</p>
                <p className="mt-1 font-semibold">{s.n}</p>
                <p className="mt-1.5 text-[13px] leading-snug text-[#112228]/60">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img
            src={`${IMG}/saudi-new.jpg`}
            alt="Riyadh skyline"
            className="aspect-[4/3] w-full rounded-[4px] object-cover lg:aspect-auto lg:h-full"
          />
          <div className="absolute start-4 bottom-4 flex flex-wrap gap-2">
            <span className="hd-tag bg-white/90 text-[#112228]">Riyadh skyline</span>
            <Placeholder>Stand-in: factory photo to come</Placeholder>
          </div>
        </div>
      </div>
    </section>
  )
}

function Products() {
  return (
    <section id="products" className="bg-[#f2f4f4] text-[#112228]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-[3vw] lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Products</Eyebrow>
            <h2 className="hd-display mt-6 text-[28px] leading-[1.15] sm:text-[38px]">The full display range.</h2>
            <p className="mt-4 text-[16px] text-[#112228]/70">
              LED and LCD video walls, large-format and touch displays, controllers and cinema walls, from Leyard and
              Planar.
            </p>
          </div>
          <a href="#products" className="hd-btn border border-[#112228]/25 hover:border-[#112228]">
            All products →
          </a>
        </div>

        {/* Featured: the hero product */}
        <div className="mt-12 grid overflow-hidden rounded-[4px] bg-[#0e1d22] text-white lg:grid-cols-[1.2fr_1fr]">
          <div className="hd-blueprint-bg flex items-center justify-center p-6 sm:p-10">
            <img
              src={`${IMG}/product-mgp-complete.webp`}
              alt="Leyard MGP Complete in four sizes, 108 to 217 inches, with a person for scale"
              className="w-full max-w-[620px] rounded-[3px] bg-white"
            />
          </div>
          <div className="p-7 sm:p-10">
            <p className="hd-mono text-[11px] tracking-[0.18em] text-[#8fdcea] uppercase">Featured · Complete video walls</p>
            <h3 className="hd-display mt-4 text-[24px] sm:text-[30px]">Leyard MGP Complete</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">
              The wall from the drawing above. An all-in-one Full HD LED wall in four set sizes, so you choose a
              size, not a spec sheet.
            </p>
            <table className="hd-mono mt-7 w-full text-[12.5px]">
              <thead>
                <tr className="text-start text-[10px] tracking-[0.12em] text-white/45 uppercase">
                  <th className="pb-2 text-start font-normal">Size</th>
                  <th className="pb-2 text-start font-normal">Cabinets</th>
                  <th className="pb-2 text-start font-normal">W × H</th>
                  <th className="pb-2 text-start font-normal">Pitch</th>
                </tr>
              </thead>
              <tbody>
                {mgpSizes.map((r) => (
                  <tr key={r.size} className="border-t border-white/10">
                    <td className="py-2.5 text-white">{r.size}</td>
                    <td className="py-2.5 text-white/70">{r.grid}</td>
                    <td className="py-2.5 text-white/70">{r.dims}</td>
                    <td className="py-2.5 text-white/70">{r.pitch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3">
              <Placeholder>Cabinet grid and pitch derived, to confirm</Placeholder>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="hd-btn hd-btn-red">
                Get a quote
              </a>
              <a href="#products" className="hd-btn hd-btn-ghost">
                Spec sheet
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <a
              key={p.name}
              href="#products"
              className="group flex flex-col overflow-hidden rounded-[4px] border border-[#112228]/10 bg-white transition-shadow hover:shadow-[0_8px_30px_rgba(17,34,40,0.12)]"
            >
              <div className={`relative aspect-[4/3] overflow-hidden ${p.dark ? 'bg-[#0b0b0d]' : 'hd-card-img'}`}>
                <img
                  src={p.img}
                  alt=""
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${p.dark ? 'object-cover' : 'object-contain p-4'}`}
                />
                {p.tag && <span className="hd-tag absolute start-3 top-3 bg-[#af272f] text-white">{p.tag}</span>}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-2 text-[13.5px] leading-snug text-[#112228]/65">{p.blurb}</p>
                <span className="mt-auto pt-4 text-[13px] font-semibold text-[#af272f]">Explore →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Markets() {
  return (
    <section id="markets" className="bg-white text-[#112228]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-[3vw] lg:py-28">
        <div className="max-w-2xl">
          <Eyebrow>Markets</Eyebrow>
          <h2 className="hd-display mt-6 text-[28px] leading-[1.15] sm:text-[38px]">Built for how the region works.</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {markets.map((m) => (
            <a key={m.name} href="#markets" className="group relative aspect-[5/4] overflow-hidden rounded-[4px]">
              <img src={m.img} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/85 via-[#071013]/10 to-transparent" />
              <p className="absolute start-4 bottom-4 font-semibold text-white">{m.name}</p>
            </a>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#112228]/10 pt-6 text-[14px] text-[#112228]/60">
          <span className="font-semibold text-[#112228]">All 16 markets:</span>
          {allMarkets.slice(8).map((m) => (
            <a key={m} href="#markets" className="hover:text-[#af272f]">
              {m}
            </a>
          ))}
          <a href="#markets" className="font-semibold text-[#af272f]">
            View all →
          </a>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="bg-[#071013] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-[3vw] lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow dark>Projects in the region</Eyebrow>
            <h2 className="hd-display mt-6 text-[28px] leading-[1.15] sm:text-[38px]">Lit up across the Gulf.</h2>
          </div>
          <Placeholder>Images are stand-ins until project photos are supplied</Placeholder>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {projects.map((p) => (
            <a
              key={p.title}
              href="#projects"
              className={`group relative overflow-hidden rounded-[4px] ${p.big ? 'aspect-[4/3] lg:row-span-2 lg:aspect-auto' : 'aspect-[16/9]'}`}
            >
              <img src={p.img} alt="" className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="hd-mono text-[10.5px] tracking-[0.12em] text-[#ff8a90] uppercase">{p.spec}</p>
                <p className={`mt-1.5 font-semibold ${p.big ? 'text-[22px]' : 'text-[17px]'}`}>{p.title}</p>
                <p className="text-[13px] text-white/60">{p.place}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function GlobalBacking() {
  const stats = [
    { v: '5000+', k: 'Employees' },
    { v: '2000+', k: 'Patents' },
    { v: '4000+', k: 'Business partners' },
    { v: '1995', k: 'Founded' },
  ]
  return (
    <section className="hd-blueprint-bg text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-[3vw] lg:py-28">
        <div>
          <Eyebrow dark>Global backing</Eyebrow>
          <h2 className="hd-display mt-6 text-[28px] leading-[1.15] sm:text-[38px]">Local factory. Global group.</h2>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/70">
            Leyard Middle East is the regional branch of Leyard Optoelectronics, listed in Shenzhen since 2012 and
            owner of Planar (US), NP (US) and Eyevis (Germany). Leyard was the first MicroLED mass-producer in the
            industry.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-white/10 bg-white/10">
            {stats.map((s) => (
              <div key={s.k} className="bg-[#112228] p-5">
                <p className="hd-display text-[24px]">{s.v}</p>
                <p className="mt-1 text-[13px] text-white/55">{s.k}</p>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <Placeholder>Group figures from leyardhk.com, to confirm</Placeholder>
          </div>
        </div>
        <div>
          <p className="hd-mono text-[11px] tracking-[0.18em] text-white/55 uppercase">Landmark work</p>
          <div className="mt-4 overflow-hidden rounded-[4px]">
            <img src={`${IMG}/Beijing-2022-Winter-Olympics.webp`} alt="Beijing 2022 Winter Olympics" className="aspect-[16/9] w-full object-cover" />
          </div>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {landmarks.map((l) => (
              <li key={l.name} className="flex items-center justify-between py-3.5 text-[15px]">
                {l.name}
                <span className="text-white/35">↗</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-[13px] text-white/50">Group brands</span>
            <span className="hd-display text-[15px] tracking-[0.2em]">PLANAR</span>
            <span className="text-white/25">·</span>
            <span className="hd-display text-[15px] tracking-[0.2em]">LEYARD</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-white text-[#112228]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-[3vw] lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Eyebrow>Services and support</Eyebrow>
            <h2 className="hd-display mt-6 text-[28px] leading-[1.15] sm:text-[34px]">From first drawing to years of service.</h2>
            <a href="#contact" className="hd-btn hd-btn-red mt-8">
              Open the wall configurator
            </a>
            <div className="mt-3">
              <Placeholder>Proposed: configurator on this site, not planar.com</Placeholder>
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[4px] border border-[#112228]/10 bg-[#112228]/10 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.n} className="bg-white p-7">
                <p className="hd-mono text-[12px] text-[#af272f]">{s.n}</p>
                <h3 className="mt-3 text-[18px] font-semibold">{s.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#112228]/65">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function News() {
  return (
    <section className="border-t border-[#112228]/10 bg-[#f2f4f4] text-[#112228]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-[3vw] lg:py-20">
        <div className="flex items-end justify-between">
          <h2 className="hd-display text-[22px] sm:text-[26px]">News and events</h2>
          <a href="#top" className="text-[14px] font-semibold text-[#af272f]">
            All news →
          </a>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {news.map((n) => (
            <a key={n.t} href="#top" className="flex flex-col rounded-[4px] border border-[#112228]/10 bg-white p-5 hover:border-[#112228]/30">
              <div className="flex items-center gap-2">
                <span className="hd-tag bg-[#112228] text-white">{n.tag}</span>
                <span className="hd-mono text-[11px] text-[#112228]/50">{n.date}</span>
              </div>
              <p className="mt-4 text-[15px] leading-snug font-medium">{n.t}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#071013] text-white">
      <div className="hd-blueprint-bg absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-[3vw] lg:py-28">
        <div>
          <Eyebrow dark>Contact</Eyebrow>
          <h2 className="hd-display mt-6 text-[28px] leading-[1.15] sm:text-[40px]">Let’s draw your wall.</h2>
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-white/70">
            Tell us about the space. Our team in Riyadh will come back with a first drawing, a size and pitch
            recommendation and a quote.
          </p>
          <dl className="mt-10 space-y-5 text-[15px]">
            <div>
              <dt className="hd-mono text-[11px] tracking-[0.14em] text-white/45 uppercase">Sales</dt>
              <dd className="mt-1">
                <a href="tel:+966555902751" className="hover:text-[#ff8a90]">+966 555 902 751</a> ·{' '}
                <a href="mailto:sales@leyardme.sa" className="hover:text-[#ff8a90]">sales@leyardme.sa</a>
              </dd>
            </div>
            <div>
              <dt className="hd-mono text-[11px] tracking-[0.14em] text-white/45 uppercase">Office</dt>
              <dd className="mt-1 text-white/80">Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia</dd>
            </div>
          </dl>
        </div>
        <form
          className="rounded-[4px] border border-white/15 bg-[#0e1d22]/90 p-6 sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" />
            <Field label="Company" />
            <Field label="Email" type="email" />
            <Field label="Phone" type="tel" />
          </div>
          <label className="mt-4 block">
            <span className="text-[13px] text-white/60">What are you planning?</span>
            <select className="mt-1.5 w-full rounded-[3px] border border-white/15 bg-[#071013] px-3 py-3 text-[15px] outline-none focus:border-[#d23a43]">
              <option>Choose an option</option>
              <option>LED video wall</option>
              <option>LCD video wall</option>
              <option>Complete video wall (MGP / UC)</option>
              <option>Rental and events</option>
              <option>Control room</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="mt-4 block">
            <span className="text-[13px] text-white/60">Space and size, if you know it</span>
            <textarea rows={3} className="mt-1.5 w-full rounded-[3px] border border-white/15 bg-[#071013] px-3 py-3 text-[15px] outline-none focus:border-[#d23a43]" />
          </label>
          <button type="submit" className="hd-btn hd-btn-red mt-6 w-full justify-center">
            Plan your video wall →
          </button>
        </form>
      </div>
    </section>
  )
}

function Field({ label, type = 'text' }: { label: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-[13px] text-white/60">{label}</span>
      <input
        type={type}
        className="mt-1.5 w-full rounded-[3px] border border-white/15 bg-[#071013] px-3 py-3 text-[15px] outline-none focus:border-[#d23a43]"
      />
    </label>
  )
}

function Footer({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const productLinks = products.map((p) => p.name)
  return (
    <footer className="bg-[#030607] text-white/70">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-[3vw]">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1.4fr_1fr]">
          <div>
            <img src={`${IMG}/logo-white.png`} alt="Leyard Middle East" className="h-[24px] w-auto" />
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed">
              Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design,
              manufacturing, distribution, and servicing of digital displays, video walls, and visualization solutions
              worldwide.
            </p>
            <div className="mt-6 flex gap-3 text-[13px]">
              {['LinkedIn', 'X', 'Instagram', 'YouTube'].map((s) => (
                <a key={s} href="#top" className="rounded-[3px] border border-white/15 px-2.5 py-1.5 hover:border-white/50 hover:text-white">
                  {s}
                </a>
              ))}
            </div>
          </div>
          <FooterCol title="Products" items={productLinks} />
          <div>
            <p className="hd-mono text-[11px] tracking-[0.16em] text-white/40 uppercase">Markets</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px]">
              {allMarkets.map((m) => (
                <li key={m}>
                  <a href="#markets" className="hover:text-white">{m}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="hd-mono text-[11px] tracking-[0.16em] text-white/40 uppercase">Contact</p>
            <ul className="mt-4 space-y-2 text-[13.5px]">
              <li>+966 555 902 751</li>
              <li>sales@leyardme.sa</li>
              <li>Riyadh 12329, Saudi Arabia</li>
              <li className="pt-2 text-white/45">Support (EMEA): support-emea@leyardgroup.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12.5px] text-white/45">
          <p>© 2026 Leyard Middle East. Prototype for review, not a live site.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#top" className="hover:text-white">Privacy</a>
            <a href="#top" className="hover:text-white">Terms</a>
            <a href="#top" className="hover:text-white">Cookies</a>
            <button type="button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="hover:text-white">
              {lang === 'en' ? 'عربي' : 'English'}
            </button>
          </div>
        </div>
        <p className="mt-4 text-[11.5px] text-white/30">
          Arabic preview covers the header and hero; translation is a draft for review.
        </p>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="hd-mono text-[11px] tracking-[0.16em] text-white/40 uppercase">{title}</p>
      <ul className="mt-4 space-y-2 text-[13.5px]">
        {items.map((i) => (
          <li key={i}>
            <a href="#products" className="hover:text-white">{i}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Page() {
  const [lang, setLang] = useState<Lang>('en')
  useEffect(() => {
    document.title = 'Leyard Middle East · LED video walls made in Saudi Arabia'
  }, [])
  return (
    <div className="hd" id="top">
      <Header lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <TrustStrip />
      <MadeInSaudi />
      <Products />
      <Markets />
      <Projects />
      <GlobalBacking />
      <Services />
      <News />
      <Contact />
      <Footer lang={lang} setLang={setLang} />
    </div>
  )
}
