import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { Lang } from './copy'

const IMG = (f: string) => `/shared/leyardme/${f}`

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const els = root.querySelectorAll('.hc-rise')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

function Eyebrow({ children, dark = true }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`hc-mono flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] ${dark ? 'text-[#ff8a90]' : 'text-[var(--hc-red)]'}`}>
      <span className="h-px w-6 bg-current" />
      {children}
    </p>
  )
}

function H2({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`hc-display text-[28px] font-semibold leading-[1.08] md:text-[44px] ${className}`}>{children}</h2>
}

function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="hc-mono ms-1 inline-block rounded-[2px] border border-dashed border-current px-1.5 py-px align-middle text-[9px] uppercase tracking-[0.14em] opacity-70">
      {children}
    </span>
  )
}

const wrap = 'mx-auto w-full max-w-[1320px] px-5 md:px-[max(28px,5vw)]'

/* ------------------------------------------------------------------ */

function Trust() {
  const items = [
    { k: 'Made in Saudi Arabia', v: 'LED video walls produced at our own facility in the Kingdom' },
    { k: 'Leyard since 1995', v: '30+ years of display experience behind every wall' },
    { k: 'Local teams', v: 'Sales and service teams based in Saudi Arabia' },
    { k: 'EverCare™ Lifetime Warranty', v: 'Available on select series' },
  ]
  return (
    <section className="border-y border-white/10 bg-[#0a0e10]">
      <div className={`${wrap} grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/10`}>
        {items.map((it, i) => (
          <div key={it.k} className="hc-rise py-6 sm:py-8 lg:px-7 lg:first:ps-0" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="flex items-center gap-2 text-[15px] font-semibold text-white">
              <span className="h-1.5 w-1.5 bg-[var(--hc-red)]" />
              {it.k}
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-white/60">{it.v}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function MadeInSaudi() {
  return (
    <section id="about" className="relative overflow-hidden bg-[var(--hc-ink)] py-20 md:py-32">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20`}>
        <div className="hc-rise relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <img src={IMG('saudi-new.jpg')} alt="Riyadh skyline" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070a0c]/85 via-transparent to-transparent" />
            <div className="hc-mono absolute bottom-4 start-4 text-[10px] uppercase tracking-[0.18em] text-white/70">Riyadh, Saudi Arabia</div>
          </div>
          <div className="absolute -bottom-6 end-4 w-[min(78%,340px)] rounded-[4px] border border-white/10 bg-[#0d1316] p-5 shadow-2xl md:-end-8">
            <div className="hc-mono text-[10px] uppercase tracking-[0.18em] text-white/50">Joint venture · 2024</div>
            <p className="mt-2 text-[14px] leading-relaxed text-white/85">
              Saudi Engineer Holding Group (51%) and Leyard Hong Kong (49%), set up to produce LED displays in the Kingdom.
            </p>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="hc-rise">
            <Eyebrow>Made in Saudi Arabia</Eyebrow>
            <H2 className="mt-5">
              Built in the Kingdom,
              <br />
              <span className="text-[var(--hc-grey)]">for the region.</span>
            </H2>
          </div>
          <p className="hc-rise mt-6 max-w-[52ch] text-[16px] leading-relaxed text-white/70 md:text-[17px]">
            With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom for customers across the region. It
            supports Made in Saudi and Vision 2030, and it changes what you can expect from a display partner.
          </p>
          <ul className="mt-9 grid gap-px overflow-hidden rounded-[4px] border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              ['Steady pricing', 'Producing in the Kingdom keeps pricing steady.'],
              ['Delivery in weeks', 'Local production means walls arrive within weeks.'],
              ['Service nearby', 'Every project is backed by local sales and service teams.'],
            ].map(([k, v], i) => (
              <li key={k} className="hc-rise bg-[var(--hc-ink)] p-5" style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="hc-mono text-[10px] text-[#ff8a90]">0{i + 1}</div>
                <div className="mt-3 text-[15px] font-semibold">{k}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Products() {
  const cats = [
    { t: 'LED Walls Made in Saudi Arabia', d: 'Produced at our facility in the Kingdom', img: 'leyart-banner-for-led-display.webp', cover: true, lead: true },
    { t: 'LED Video Walls', d: 'MicroLED, fine pitch and standard pitch', img: 'LED-Video-Walls.webp' },
    { t: 'Complete Video Walls', d: 'All-in-one Complete™ kits, 108″ to 217″', img: 'complete-wall-solution.webp' },
    { t: 'LCD Video Walls', d: 'Planar Clarity Matrix G3, ultra-narrow bezel', img: 'clarity-matrix-g3-414x276-1-2.webp' },
    { t: 'Large Format LCD Displays', d: 'Planar 21by9, UltraRes and Simplicity', img: 'Large-Format-LCD-Displays.webp' },
    { t: 'Collaboration & Touch Displays', d: 'For meeting rooms and classrooms', img: 'Collaboration-Touch-Displays.webp' },
    { t: 'Video Wall Controllers & Software', d: 'Drive and manage every wall', img: 'Video-Wall-Controllers-Wall-Management-Software.webp' },
    { t: 'DCI Home Cinema', d: 'The Infinity Cinema Wall', img: 'Infinity-Cinema-Wall.webp' },
  ]
  return (
    <section id="products" className="bg-[#0a0e10] py-20 md:py-28">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="hc-rise">
            <Eyebrow>Products</Eyebrow>
            <H2 className="mt-5">Displays for every space</H2>
          </div>
          <a href="#products" className="hc-rise text-[14px] font-semibold text-white/80 underline decoration-[var(--hc-red)] decoration-2 underline-offset-[6px] hover:text-white">
            View all products
          </a>
        </div>

        {/* featured: the product from the hero */}
        <div className="hc-rise mt-12 grid overflow-hidden rounded-[4px] border border-white/10 bg-white md:grid-cols-[1.2fr_1fr]">
          <div className="relative flex items-center justify-center bg-white p-6 md:p-10">
            <img src={IMG('product-m135.webp')} alt="Leyard M135 all-in-one LED wall" className="w-full max-w-[560px]" loading="lazy" />
            <span className="hc-mono absolute start-4 top-4 text-[10px] uppercase tracking-[0.18em] text-[var(--hc-red)]">Featured · from DWG 001</span>
          </div>
          <div className="flex flex-col justify-center bg-[#0f1517] p-7 md:p-12">
            <div className="hc-mono text-[11px] uppercase tracking-[0.18em] text-white/50">Fine pitch LED · All-in-one</div>
            <h3 className="hc-display mt-3 text-[30px] font-semibold md:text-[38px]">Leyard M135</h3>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-white/70">
              A 135″ Full HD LED video wall in one unit, on a mobile stand. The wall you just watched turn from a drawing into a product.
            </p>
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 text-[13px]">
              <div>
                <dt className="text-white/45">Size</dt>
                <dd className="mt-1 font-semibold">135″, 16:9</dd>
              </div>
              <div>
                <dt className="text-white/45">Resolution</dt>
                <dd className="mt-1 font-semibold">Full HD 1920 × 1080</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-[3px] bg-[var(--hc-red)] px-5 py-3 text-sm font-semibold hover:bg-[#c42f38]">
                Request a quote
              </a>
              <a href="#products" className="rounded-[3px] border border-white/25 px-5 py-3 text-sm font-semibold hover:border-white/60">
                See the spec sheet
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cats.map((c, i) => (
            <a
              key={c.t}
              href="#products"
              className={`hc-rise group relative flex flex-col overflow-hidden rounded-[4px] border border-white/10 bg-[#0d1316] transition hover:border-white/30 ${
                c.lead ? 'sm:col-span-2' : ''
              }`}
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            >
              <div className={`relative overflow-hidden ${c.lead ? 'aspect-[2.15/1]' : 'aspect-[4/3]'} bg-[radial-gradient(ellipse_at_center,#1a2427,#0d1316_70%)]`}>
                <img
                  src={IMG(c.img)}
                  alt=""
                  loading="lazy"
                  className={`h-full w-full transition duration-700 group-hover:scale-[1.04] ${c.cover ? 'object-cover' : 'object-contain p-6'}`}
                />
                {c.lead && (
                  <span className="hc-mono absolute start-4 top-4 rounded-[2px] bg-[var(--hc-red)] px-2 py-1 text-[10px] uppercase tracking-[0.16em]">
                    Made in KSA
                  </span>
                )}
              </div>
              <div className="flex flex-1 items-end justify-between gap-4 p-5">
                <div>
                  <h3 className="text-[16px] font-semibold leading-snug">{c.t}</h3>
                  <p className="mt-1 text-[13px] text-white/55">{c.d}</p>
                </div>
                <span className="text-white/40 transition group-hover:translate-x-1 group-hover:text-white">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Markets() {
  const tiles = [
    ['Control Room', 'Control-Room.jpg'],
    ['Government', 'Government.jpg'],
    ['Corporate', 'Corporate.jpg'],
    ['Broadcast', 'Broadcast.jpg'],
    ['Digital Signage', 'Digital-Signage.jpg'],
    ['Education', 'Education.jpg'],
    ['Hospitality', 'Hospitality.jpg'],
    ['Healthcare', 'Healthcare.jpg'],
  ]
  return (
    <section id="markets" className="bg-[#eef1f1] py-20 text-[#112228] md:py-28">
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div className="hc-rise">
            <Eyebrow dark={false}>Markets</Eyebrow>
            <H2 className="mt-5">Advanced display solutions for industries across Saudi Arabia</H2>
          </div>
          <p className="hc-rise max-w-[56ch] text-[16px] leading-relaxed text-[#112228]/70 lg:justify-self-end">
            From government operations centres to giga-project showrooms, we match the right display to the room, the content and the
            people using it.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {tiles.map(([t, img], i) => (
            <a
              key={t}
              href="#markets"
              className="hc-rise group relative aspect-[4/3.4] overflow-hidden rounded-[4px] bg-[#112228]"
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            >
              <img src={IMG(img)} alt="" loading="lazy" className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070a0c]/85 via-[#070a0c]/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
                <span className="text-[15px] font-semibold md:text-[17px]">{t}</span>
                <span className="h-px w-5 bg-[var(--hc-red)] transition-all group-hover:w-9" />
              </div>
            </a>
          ))}
        </div>
        <div className="hc-rise mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#112228]/15 pt-6">
          <p className="text-[14px] text-[#112228]/65">
            Also: Museums, Retail, Sports & Entertainment, Transportation, Rental & Staging, House of Worship, Residential, Virtual Production.
          </p>
          <a href="#markets" className="text-[14px] font-semibold text-[var(--hc-red)]">
            View all 16 markets →
          </a>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const items = [
    { place: 'Riyadh', t: 'Museum lobby', spec: 'Leyard LN2.9 · 155 sqm', img: 'leyart-banner-for-led-display.webp', big: true },
    { place: 'Riyadh', t: 'LEAP 2025', spec: 'P2.6 rental LED', img: 'rental-and-staging-Luxury-Living.webp' },
    { place: 'Riyadh', t: 'University campus', spec: '2025', img: 'Education.jpg' },
    { place: 'Bahrain', t: 'Outdoor advertising', spec: 'Leyard LA06S · P6.67 · 210 sqm', img: 'leyyard.webp' },
    { place: 'Dubai', t: 'Xpeng showroom', spec: 'Automotive retail', img: 'Digital-Signage.jpg' },
  ]
  return (
    <section id="projects" className="bg-[var(--hc-ink)] py-20 md:py-28">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="hc-rise">
            <Eyebrow>Projects</Eyebrow>
            <H2 className="mt-5">
              Lighting up the region
            </H2>
          </div>
          <p className="hc-rise max-w-[44ch] text-[14px] text-white/55">
            Regional work first. Photos marked <Placeholder>stand-in</Placeholder> are placeholders until we receive project photography.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {items.map((p, i) => (
            <a
              key={p.t}
              href="#projects"
              className={`hc-rise group relative overflow-hidden rounded-[4px] bg-[#0d1316] ${p.big ? 'aspect-[4/3] md:row-span-2 md:aspect-auto' : 'aspect-[16/10]'}`}
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            >
              <img src={IMG(p.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070a0c] via-[#070a0c]/30 to-transparent" />
              <span className="hc-mono absolute end-3 top-3 rounded-[2px] border border-dashed border-white/40 bg-black/40 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-white/70">
                Stand-in
              </span>
              <div className="absolute inset-x-5 bottom-5">
                <div className="hc-mono text-[10px] uppercase tracking-[0.18em] text-[#ff8a90]">{p.place}</div>
                <h3 className={`mt-1.5 font-semibold ${p.big ? 'text-[24px] md:text-[30px]' : 'text-[18px]'}`}>{p.t}</h3>
                <p className="mt-1 text-[13px] text-white/60">{p.spec}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Global() {
  const stats = [
    ['5000+', 'Employees'],
    ['2000+', 'Patents'],
    ['4000+', 'Business partners'],
    ['1995', 'Founded'],
  ]
  const landmarks = ['Beijing 2008 Olympic Games', 'Beijing 2022 Winter Olympics', 'FIFA World Cup 2026 final, Estadio Azteca', 'German Bundestag']
  return (
    <section className="relative overflow-hidden bg-[#0a0e10] py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <div className="hc-rise">
            <Eyebrow>Global backing</Eyebrow>
            <H2 className="mt-5">The scale of Leyard. The reach of Planar.</H2>
          </div>
          <p className="hc-rise mt-6 max-w-[52ch] text-[16px] leading-relaxed text-white/70">
            Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design, manufacturing,
            distribution and servicing of digital displays, video walls and visualization solutions. Since 2017 the group has included
            Planar in the US and Eyevis in Germany.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-white/10 bg-white/10 sm:grid-cols-4">
            {stats.map(([n, l], i) => (
              <div key={l} className="hc-rise bg-[#0a0e10] p-5" style={{ transitionDelay: `${i * 70}ms` }}>
                <dt className="hc-display text-[26px] font-semibold">{n}</dt>
                <dd className="mt-1 text-[12px] text-white/55">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] text-white/45">
            Group figures from leyardhk.com <Placeholder>to confirm</Placeholder>
          </p>
        </div>
        <div className="hc-rise">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <img src={IMG('Beijing-2022-Winter-Olympics.webp')} alt="Leyard LED floor at the Beijing 2022 Winter Olympics" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 start-4 text-[13px] text-white/85">Beijing 2022 Winter Olympics</div>
          </div>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {landmarks.map((l) => (
              <li key={l} className="flex items-center justify-between py-3.5 text-[14px] text-white/80">
                {l}
                <span className="h-1.5 w-1.5 bg-[var(--hc-red)]" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const s = [
    ['Consultation & design', 'We size the wall, choose the pitch and plan content with your team, from the first drawing.'],
    ['Installation', 'Local crews install and commission every wall, from boardrooms to event stages.'],
    ['Training', 'Hands-on training for your operators on the wall, the controller and the software.'],
    ['Warranty & service plans', 'Standard warranties on all products, optional service plans, and EverCare™ Lifetime Warranty on select series.'],
  ]
  return (
    <section id="support" className="bg-[#eef1f1] py-20 text-[#112228] md:py-28">
      <div className={wrap}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="hc-rise">
            <Eyebrow dark={false}>Services & support</Eyebrow>
            <H2 className="mt-5">From first sketch to years of service</H2>
            <div className="mt-8 rounded-[4px] bg-[#112228] p-6 text-white">
              <div className="hc-mono text-[10px] uppercase tracking-[0.18em] text-[#ff8a90]">Video wall configurator</div>
              <p className="mt-3 text-[15px] leading-relaxed text-white/80">Pick a size and pitch, see the cabinet layout and resolution, and send it to our team.</p>
              <a href="#contact" className="mt-5 inline-flex rounded-[3px] bg-[var(--hc-red)] px-4 py-2.5 text-[13px] font-semibold">
                Start configuring
              </a>
            </div>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[4px] border border-[#112228]/12 bg-[#112228]/12 sm:grid-cols-2">
            {s.map(([t, d], i) => (
              <li key={t} className="hc-rise bg-white p-7 md:p-9" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="hc-mono text-[11px] text-[var(--hc-red)]">0{i + 1}</div>
                <h3 className="mt-6 text-[19px] font-semibold">{t}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#112228]/65">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function News() {
  const n = [
    ['Event', 'LEAP 2025, Riyadh', 'P2.6 rental LED on show at LEAP.'],
    ['Event', 'Integrate Middle East 2024, Dubai', 'Leyard displays for the Gulf AV community.'],
    ['Event', 'SLS Expo 2024, Riyadh', 'Live and staging LED for events in the Kingdom.'],
  ]
  return (
    <section className="bg-[var(--hc-ink)] py-20 md:py-24">
      <div className={wrap}>
        <div className="flex items-end justify-between gap-6">
          <div className="hc-rise">
            <Eyebrow>News & events</Eyebrow>
            <H2 className="mt-5">Where to see us</H2>
          </div>
          <a href="#top" className="hidden text-[14px] font-semibold text-white/80 hover:text-white sm:block">
            All news →
          </a>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {n.map(([k, t, d], i) => (
            <a key={t} href="#top" className="hc-rise group rounded-[4px] border border-white/10 p-6 transition hover:border-white/30 hover:bg-white/[0.03]" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="hc-mono text-[10px] uppercase tracking-[0.18em] text-white/45">{k}</div>
              <h3 className="mt-4 text-[18px] font-semibold">{t}</h3>
              <p className="mt-2 text-[14px] text-white/60">{d}</p>
              <div className="mt-8 text-[13px] text-white/50 transition group-hover:text-white">Read more →</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }
  const field = 'mt-1.5 w-full rounded-[3px] border border-white/15 bg-white/[0.04] px-3.5 py-3 text-[15px] text-white placeholder-white/30 outline-none transition focus:border-[#e0414a]'
  return (
    <section id="contact" className="relative overflow-hidden bg-[#0a0e10] py-20 md:py-28">
      <div className="hc-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className={`${wrap} relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
        <div className="hc-rise">
          <Eyebrow>Contact</Eyebrow>
          <H2 className="mt-5">Let's plan your video wall</H2>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-white/70">
            Tell us about the space. Our sales team in Riyadh will come back to you with options, a drawing and a quote.
          </p>
          <dl className="mt-10 space-y-5 text-[15px]">
            <div>
              <dt className="hc-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Sales</dt>
              <dd className="mt-1.5">
                <a href="tel:+966555902751" className="hover:text-[#ff8a90]">+966 555 902 751</a>
                <span className="mx-2 text-white/30">·</span>
                <a href="mailto:sales@leyardme.sa" className="hover:text-[#ff8a90]">sales@leyardme.sa</a>
              </dd>
            </div>
            <div>
              <dt className="hc-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Office</dt>
              <dd className="mt-1.5 text-white/80">Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia</dd>
            </div>
          </dl>
        </div>
        <form onSubmit={submit} className="hc-rise rounded-[4px] border border-white/10 bg-[#0d1316]/90 p-6 backdrop-blur md:p-9">
          {sent ? (
            <div className="py-16 text-center">
              <div className="hc-display text-[24px] font-semibold">Thank you.</div>
              <p className="mt-3 text-white/60">Prototype only: this form is not connected yet.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-[13px] text-white/70">
                Name
                <input required className={field} placeholder="Your name" />
              </label>
              <label className="text-[13px] text-white/70">
                Company
                <input className={field} placeholder="Company or entity" />
              </label>
              <label className="text-[13px] text-white/70">
                Email
                <input required type="email" className={field} placeholder="name@company.sa" />
              </label>
              <label className="text-[13px] text-white/70">
                Phone
                <input type="tel" className={field} placeholder="+966" />
              </label>
              <label className="text-[13px] text-white/70 sm:col-span-2">
                What are you planning?
                <select className={field} defaultValue="">
                  <option value="" disabled>
                    Choose an option
                  </option>
                  <option>LED video wall</option>
                  <option>LCD video wall</option>
                  <option>All-in-one / Complete wall</option>
                  <option>Control room</option>
                  <option>Event or rental</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="text-[13px] text-white/70 sm:col-span-2">
                About the space
                <textarea rows={4} className={field} placeholder="Size, location, timeline…" />
              </label>
              <button className="rounded-[3px] bg-[var(--hc-red)] px-6 py-3.5 text-[15px] font-semibold transition hover:bg-[#c42f38] sm:col-span-2 sm:justify-self-start">
                Send to sales
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer({ lang }: { lang: Lang }) {
  const markets = [
    'Broadcast', 'Control Room', 'Corporate', 'Digital Signage', 'Education', 'Government', 'Healthcare', 'Hospitality',
    'House of Worship', 'Museums', 'Rental & Staging', 'Residential', 'Retail', 'Sports & Entertainment', 'Transportation', 'Virtual Production',
  ]
  const products = [
    'LED Walls Made in Saudi Arabia', 'Complete Video Walls', 'LED Video Walls', 'LCD Video Walls', 'Large Format LCD Displays',
    'Collaboration & Touch Displays', 'Video Wall Controllers & Software', 'DCI Home Cinema',
  ]
  return (
    <footer className="border-t border-white/10 bg-[#050708] pt-16 pb-10 text-[14px]">
      <div className={wrap}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1.6fr]">
          <div>
            <img src="/shared/leyardme/logo-white.png" alt="Leyard Middle East" className="h-[26px] w-auto" />
            <p className="mt-6 max-w-[38ch] leading-relaxed text-white/55">
              Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in digital displays, video walls and
              visualization solutions.
            </p>
            <div className="mt-6 space-y-1.5 text-white/70">
              <div>+966 555 902 751</div>
              <div>sales@leyardme.sa</div>
              <div className="text-white/50">Riyadh 12329, Saudi Arabia</div>
            </div>
            <div className="mt-6 flex gap-2">
              {['LinkedIn', 'X', 'Instagram', 'YouTube'].map((s) => (
                <a key={s} href="#top" className="rounded-[3px] border border-white/15 px-2.5 py-1.5 text-[12px] text-white/65 hover:border-white/40 hover:text-white">
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="hc-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Products</div>
            <ul className="mt-5 space-y-2.5">
              {products.map((p) => (
                <li key={p}>
                  <a href="#products" className="text-white/70 hover:text-white">{p}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="hc-mono text-[10px] uppercase tracking-[0.18em] text-white/40">All 16 markets</div>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {markets.map((m) => (
                <li key={m}>
                  <a href="#markets" className="text-white/70 hover:text-white">{m}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-white/45">
          <div>© 2026 Leyard Middle East</div>
          <div className="flex flex-wrap gap-5">
            <a href="#top" className="hover:text-white">Privacy policy</a>
            <a href="#top" className="hover:text-white">Terms of use</a>
            <a href="#top" className="hover:text-white">Cookie settings</a>
            <span>{lang === 'ar' ? 'العربية' : 'English'} · <span className="hc-ar">{lang === 'ar' ? 'English' : 'العربية'}</span></span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Sections({ lang }: { lang: Lang }) {
  const ref = useReveal()
  return (
    <div ref={ref}>
      {lang === 'ar' && (
        <div className="hc-ar bg-[var(--hc-red)] px-5 py-2.5 text-center text-[13px]" dir="rtl">
          معاينة عربية: الترويسة والواجهة الرئيسية فقط. بقية الصفحة بالإنجليزية في هذا النموذج.
        </div>
      )}
      <Trust />
      <MadeInSaudi />
      <Products />
      <Markets />
      <Projects />
      <Global />
      <Services />
      <News />
      <Contact />
      <Footer lang={lang} />
    </div>
  )
}
