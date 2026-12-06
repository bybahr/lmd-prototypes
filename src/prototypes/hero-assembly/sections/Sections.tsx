import type { ReactNode } from 'react'

const IMG = (f: string) => `/shared/leyardme/${f}`

function Kicker({ n, children, light }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <p className="ha-kicker">
      <b className={light ? '' : '!text-white/35'}>{n}</b>
      <span className="h-px w-6 bg-current" />
      {children}
    </p>
  )
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="rtl:-scale-x-100">
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

// ---------- 3. Trust strip ----------

const TRUST = [
  { k: 'Made in KSA', v: 'Own LED production facility in Saudi Arabia' },
  { k: 'Since 1995', v: 'Backed by Leyard, a global LED display maker' },
  { k: 'Local teams', v: 'Sales and service based in Riyadh' },
  { k: 'EverCare™', v: 'Lifetime warranty on select series' },
  { k: '0.9 – 3.9 mm', v: 'Pixel pitch range, Full HD to 4K' },
]

function Trust() {
  return (
    <section className="border-y border-white/10 bg-[#0a1013]">
      <ul className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-5">
        {TRUST.map((t, i) => (
          <li key={t.k} className={`px-5 py-7 md:px-8 ${i > 0 ? 'md:border-s md:border-white/10' : ''} ${i % 2 ? 'border-s border-white/10 md:border-s' : ''} ${i > 1 ? 'border-t border-white/10 md:border-t-0' : ''} ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
            <p className="font-[Michroma] text-[15px] uppercase tracking-tight text-white md:text-[17px]">{t.k}</p>
            <p className="mt-2 text-[13px] leading-snug text-white/55">{t.v}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ---------- 4. Made in Saudi Arabia ----------

function MadeInSaudi() {
  return (
    <section id="about" className="bg-[#eef1f1] text-[#112228]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Kicker n="02" light>
            Made in Saudi Arabia
          </Kicker>
          <h2 className="ha-h2 mt-5">Built in the Kingdom, for the region.</h2>
          <p className="ha-lead mt-6 text-[#2c4046]">
            With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom for customers across the region. Producing locally lets
            Leyard Middle East keep pricing steady and deliver within weeks.
          </p>
          <dl className="mt-10 divide-y divide-[#112228]/12 border-y border-[#112228]/12">
            {[
              ['Joint venture', 'Saudi Engineer Holding Group (51%) and Leyard Hong Kong (49%), focused on LED displays and LED lighting.'],
              ['Vision 2030', 'Supports the “Made in Saudi” programme and Saudi Vision 2030.'],
              ['Local service', 'Every project is backed by our local sales and service teams in Saudi Arabia.'],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="ha-label !text-[#AF272F]">{k}</dt>
                <dd className="text-[15px] leading-relaxed text-[#2c4046]">{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#contact" className="mt-10 inline-flex items-center gap-2 border-b border-[#112228] pb-1 text-[15px] font-semibold">
            Ask about local production <Arrow />
          </a>
        </div>
        <div className="relative lg:col-span-7">
          <div className="grid h-full grid-cols-6 grid-rows-6 gap-3">
            <figure className="relative col-span-6 row-span-4 overflow-hidden rounded-[2px] sm:col-span-4 sm:row-span-6">
              <img src={IMG('saudi-new.jpg')} alt="Riyadh skyline at dusk" className="h-full min-h-[280px] w-full object-cover" loading="lazy" />
              <figcaption className="absolute bottom-0 start-0 bg-[#050708]/80 px-3 py-2 font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-white/80">
                Riyadh · Um Al Hamam Al Gharbi
              </figcaption>
            </figure>
            <div className="ha-corners col-span-3 row-span-2 flex flex-col justify-between rounded-[2px] border border-dashed border-[#112228]/30 p-4 text-[#112228] sm:col-span-2 sm:row-span-3">
              <span className="ha-placeholder self-start">Photo to request</span>
              <p className="text-[13px] leading-snug text-[#2c4046]">Factory floor: cabinet assembly line in Saudi Arabia</p>
            </div>
            <div className="ha-corners col-span-3 row-span-2 flex flex-col justify-between rounded-[2px] border border-dashed border-[#112228]/30 p-4 text-[#112228] sm:col-span-2 sm:row-span-3">
              <span className="ha-placeholder self-start">Photo to request</span>
              <p className="text-[13px] leading-snug text-[#2c4046]">Quality check: calibrating a finished wall before delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- 5. Products ----------

const PRODUCTS = [
  { t: 'LED Walls Made in Saudi Arabia', d: 'LED video walls produced at our facility in the Kingdom.', img: 'leyart-banner-for-led-display.webp', tag: 'Made in KSA', feature: true },
  { t: 'LED Video Walls', d: 'MicroLED, fine pitch and standard pitch, 0.9 to 3.9 mm.', img: 'LED-Video-Walls.webp' },
  { t: 'Complete Video Walls', d: 'All-in-one Complete™ kits, from 108" to 217".', img: 'complete-wall-solution.webp' },
  { t: 'LCD Video Walls', d: 'Planar Clarity Matrix G3, ultra-narrow bezel.', img: 'clarity-matrix-g3-414x276-1-2.webp' },
  { t: 'Large Format LCD Displays', d: 'Planar 21by9, UltraRes and Simplicity.', img: 'Large-Format-LCD-Displays.webp' },
  { t: 'Collaboration & Touch Displays', d: 'Interactive displays for meeting rooms and classrooms.', img: 'Collaboration-Touch-Displays.webp' },
  { t: 'Video Wall Controllers & Software', d: 'Processing and wall management software.', img: 'Video-Wall-Controllers-Wall-Management-Software.webp' },
  { t: 'DCI Home Cinema', d: 'The Infinity Cinema Wall for private screening rooms.', img: 'Infinity-Cinema-Wall.webp' },
]

function Products() {
  return (
    <section id="products" className="bg-[#050708]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Kicker n="03">Products</Kicker>
            <h2 className="ha-h2 mt-5 text-white">LED and LCD displays for every space.</h2>
          </div>
          <a href="#products" className="ha-btn ha-btn--ghost">
            All products <Arrow />
          </a>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[2px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <a key={p.t} href="#products" className={`group relative flex flex-col bg-[#0a0f11] ${p.feature ? 'sm:col-span-2 lg:row-span-2' : ''}`}>
              <div className={`relative overflow-hidden ${p.feature ? 'aspect-[16/10] lg:aspect-auto lg:flex-1' : 'aspect-[16/10]'} ${p.img.includes('banner') ? '' : 'bg-white'}`}>
                <img
                  src={IMG(p.img)}
                  alt=""
                  loading="lazy"
                  className={`ha-card-img absolute inset-0 h-full w-full ${p.img.includes('banner') ? 'object-cover object-right' : 'object-contain p-4'}`}
                />
                {p.tag && <span className="absolute start-4 top-4 rounded-[2px] bg-[#AF272F] px-2 py-1 font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-white">{p.tag}</span>}
              </div>
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <h3 className={`font-semibold text-white ${p.feature ? 'text-[22px]' : 'text-[16px]'}`}>{p.t}</h3>
                  <p className="mt-1.5 text-[14px] leading-snug text-white/55">{p.d}</p>
                </div>
                <span className="mt-1 text-white/40 transition group-hover:text-[#ff6b72]">
                  <Arrow />
                </span>
              </div>
            </a>
          ))}
          <a href="#services" className="group flex flex-col justify-between bg-[#AF272F] p-6 text-white">
            <p className="font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-white/75">Not sure where to start?</p>
            <div>
              <h3 className="mt-10 text-[20px] font-semibold leading-snug">Size a wall in the configurator</h3>
              <p className="mt-2 text-[14px] text-white/80">Pick a product, set the size, see cabinet count and resolution.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold">
                Open configurator <Arrow />
              </span>
            </div>
          </a>
        </div>

        <FeaturedProduct />
      </div>
    </section>
  )
}

function FeaturedProduct() {
  return (
    <div className="mt-6 grid overflow-hidden rounded-[2px] border border-white/10 lg:grid-cols-2">
      <div className="relative flex items-center justify-center bg-white p-8">
        <img src={IMG('Planar-DirectLight-Pro-Series.webp')} alt="Planar DirectLight Pro cabinets, front and back" className="max-h-[360px] w-full object-contain" loading="lazy" />
        <span className="absolute start-4 top-4 font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-[#4b5d62]">The cabinet in the drawing above</span>
      </div>
      <div className="ha-blueprint relative p-8 md:p-12">
        <p className="ha-kicker">Featured · MicroLED</p>
        <h3 className="mt-4 font-[Michroma] text-[26px] uppercase leading-tight text-white md:text-[32px]">Planar DirectLight Pro</h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
          MicroLED cabinets in a 16:9 format that tile into walls of any size. The same cabinet you just watched assemble.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-px border border-[#9be7f2]/25 bg-[#9be7f2]/25 font-[JetBrains_Mono] text-[12px]">
          {[
            ['Technology', 'MicroLED'],
            ['Pixel pitch', '0.9 · 1.2 · 1.5 · 1.8 mm'],
            ['Cabinet', '16:9'],
            ['Also as', 'DirectLight Pro Complete'],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#0f2128] p-4">
              <dt className="uppercase tracking-wider text-[#9be7f2]/60">{k}</dt>
              <dd className="mt-1 text-white">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="ha-btn ha-btn--red">
            Request a quote
          </a>
          <a href="#top" className="ha-btn ha-btn--ghost">
            Replay the drawing
          </a>
        </div>
      </div>
    </div>
  )
}

// ---------- 6. Markets ----------

const MARKETS = [
  ['Government', 'Government.jpg'],
  ['Control Room', 'Control-Room.jpg'],
  ['Corporate', 'Corporate.jpg'],
  ['Broadcast', 'Broadcast.jpg'],
  ['Digital Signage', 'Digital-Signage.jpg'],
  ['Education', 'Education.jpg'],
  ['Hospitality', 'Hospitality.jpg'],
  ['Healthcare', 'Healthcare.jpg'],
] as const
const MORE_MARKETS = ['House of Worship', 'Museums', 'Rental & Staging', 'Residential', 'Retail', 'Sports & Entertainment', 'Transportation', 'Virtual Production']
export const ALL_MARKETS = [...MARKETS.map((m) => m[0]), ...MORE_MARKETS].sort()

function Markets() {
  return (
    <section id="markets" className="bg-[#eef1f1] text-[#112228]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Kicker n="04" light>
              Markets
            </Kicker>
            <h2 className="ha-h2 mt-5">Display solutions for industries across Saudi Arabia.</h2>
          </div>
          <p className="ha-lead self-end text-[#2c4046] lg:col-span-5 lg:col-start-8">
            From ministries and command centres to hotel lobbies and live events, we plan each wall around how the space is used.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {MARKETS.map(([t, img]) => (
            <a key={t} href="#markets" className="group relative block aspect-[4/3] overflow-hidden rounded-[2px] bg-[#112228]">
              <img src={IMG(img)} alt="" loading="lazy" className="ha-card-img h-full w-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050708]/85 via-[#050708]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-white">
                <span className="text-[15px] font-semibold md:text-[17px]">{t}</span>
                <span className="opacity-0 transition group-hover:opacity-100">
                  <Arrow />
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#112228]/12 pt-6">
          <span className="ha-label">Also</span>
          {MORE_MARKETS.map((m) => (
            <a key={m} href="#markets" className="text-[14px] text-[#2c4046] hover:text-[#AF272F]">
              {m}
            </a>
          ))}
          <a href="#markets" className="ms-auto inline-flex items-center gap-2 text-[14px] font-semibold text-[#AF272F]">
            View all 16 markets <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

// ---------- 7. Projects ----------

const PROJECTS = [
  { t: 'Museum lobby', place: 'Riyadh, KSA', spec: 'Leyard LN2.9 · 155 sqm', img: 'leyart-banner-for-led-display.webp', big: true },
  { t: 'Rental LED at LEAP 2025', place: 'Riyadh, KSA', spec: 'P2.6 rental LED', img: 'rental-and-staging-Luxury-Living.webp' },
  { t: 'University campus', place: 'Riyadh, KSA · 2025', spec: 'Spec to confirm', img: 'Education.jpg' },
  { t: 'Outdoor advertising LED', place: 'Bahrain', spec: 'LA06S · P6.67 · 210 sqm', img: 'leyyard.webp' },
  { t: 'Xpeng showroom', place: 'Dubai, UAE', spec: 'Spec to confirm', img: 'Corporate.jpg' },
]

function Projects() {
  return (
    <section id="projects" className="bg-[#050708]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Kicker n="05">Projects</Kicker>
            <h2 className="ha-h2 mt-5 text-white">Installed across Saudi Arabia and the Gulf.</h2>
          </div>
          <a href="#projects" className="ha-btn ha-btn--ghost">
            All projects <Arrow />
          </a>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-4 md:grid-rows-2">
          {PROJECTS.map((p) => (
            <a key={p.t} href="#projects" className={`group relative block overflow-hidden rounded-[2px] bg-[#0a0f11] ${p.big ? 'aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto' : 'aspect-[4/3]'}`}>
              <img src={IMG(p.img)} alt="" loading="lazy" className="ha-card-img absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050708] via-[#050708]/30 to-transparent" />
              <span className="ha-placeholder absolute end-3 top-3 !bg-[#050708]/70">Stand-in image</span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-[#ff7a80]">{p.place}</p>
                <h3 className={`mt-1 font-semibold text-white ${p.big ? 'text-[24px] md:text-[30px]' : 'text-[17px]'}`}>{p.t}</h3>
                <p className="mt-1 text-[13px] text-white/60">{p.spec}</p>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-5 text-[13px] text-white/40">
          Also: a high-end conference room in Riyadh (2025), Sitco in Saudi Arabia, and the ADNOC conference in Abu Dhabi. Project photos to come from Leyard Middle East.
        </p>
      </div>
    </section>
  )
}

// ---------- 8. Global backing ----------

function Global() {
  return (
    <section className="relative overflow-hidden bg-[#0c1a1f]">
      <div className="ha-blueprint absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2">
        <div>
          <Kicker n="06">Global backing</Kicker>
          <h2 className="ha-h2 mt-5 text-white">Part of Leyard, on the world’s biggest stages since 1995.</h2>
          <p className="ha-lead mt-6 max-w-xl text-white/70">
            Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design, manufacturing, distribution and servicing of
            digital displays, video walls and visualization solutions. The group includes Planar in the US and Eyevis in Germany.
          </p>
          <ul className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {['Beijing 2008 Olympic Games', 'Beijing 2022 Winter Olympics', 'FIFA World Cup 2026 final, Estadio Azteca', 'German Bundestag'].map((x) => (
              <li key={x} className="flex items-center gap-3 bg-[#0c1a1f] p-4 text-[14px] text-white/85">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#AF272F]" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <figure className="relative overflow-hidden rounded-[2px]">
            <img src={IMG('Beijing-2022-Winter-Olympics.webp')} alt="LED displays at the Beijing 2022 Winter Olympics" className="aspect-[16/9] w-full object-cover" loading="lazy" />
            <figcaption className="absolute bottom-0 start-0 bg-[#050708]/80 px-3 py-2 font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-white/80">
              Beijing 2022 Winter Olympics
            </figcaption>
          </figure>
          <div className="grid grid-cols-3 gap-px border border-white/10 bg-white/10">
            {[
              ['5000+', 'Employees'],
              ['2000+', 'Patents'],
              ['4000+', 'Partners'],
            ].map(([n, l]) => (
              <div key={l} className="bg-[#0c1a1f] p-4 md:p-6">
                <p className="font-[Michroma] text-[20px] text-white md:text-[28px]">{n}</p>
                <p className="mt-1 text-[13px] text-white/55">{l}</p>
              </div>
            ))}
          </div>
          <p>
            <span className="ha-placeholder">Group figures: placeholder, to confirm with Leyard</span>
          </p>
        </div>
      </div>
    </section>
  )
}

// ---------- 9. Services ----------

const SERVICES = [
  ['Consultation & design', 'Site survey, viewing distance and pixel pitch advice, and drawings for your consultant.'],
  ['Installation', 'Mounting, cabling and calibration, managed by our team in Saudi Arabia.'],
  ['Training', 'Hands-on training for your operators and facilities staff at handover.'],
  ['Warranty & service plans', 'EverCare™ lifetime warranty on select series, plus local service plans.'],
  ['Video wall configurator', 'Pick a product, set the size and see the resolution and cabinet count.'],
]

function Services() {
  return (
    <section id="services" className="bg-[#eef1f1] text-[#112228]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <Kicker n="07" light>
            Services & support
          </Kicker>
          <h2 className="ha-h2 mt-5">From the first drawing to years of service.</h2>
        </div>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[2px] border border-[#112228]/12 bg-[#112228]/12 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map(([t, d], i) => (
            <li key={t} className={`flex flex-col p-6 ${i === 4 ? 'bg-[#112228] text-white' : 'bg-white'}`}>
              <span className={`font-[JetBrains_Mono] text-[12px] ${i === 4 ? 'text-[#ff7a80]' : 'text-[#AF272F]'}`}>0{i + 1}</span>
              <h3 className="mt-8 text-[18px] font-semibold leading-snug">{t}</h3>
              <p className={`mt-2 text-[14px] leading-relaxed ${i === 4 ? 'text-white/65' : 'text-[#4b5d62]'}`}>{d}</p>
              {i === 4 && (
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-white">
                  Open configurator <Arrow />
                </a>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-[14px] text-[#4b5d62]">
          <span className="ha-label">Support</span>
          <a href="mailto:support-emea@leyardgroup.com" className="hover:text-[#AF272F]">
            support-emea@leyardgroup.com
          </a>
          <a href="tel:+4971212614170" className="hover:text-[#AF272F]">
            +49 7121 2614170
          </a>
        </div>
      </div>
    </section>
  )
}

// ---------- 10. News & events ----------

const NEWS = [
  { d: '2025', place: 'Riyadh', t: 'LEAP 2025', s: 'P2.6 rental LED on site at LEAP in Riyadh.' },
  { d: '2024', place: 'Riyadh', t: 'SLS Expo Riyadh 2024', s: 'Leyard at the SLS Expo in Riyadh.' },
  { d: '2024', place: 'Dubai', t: 'Integrate Middle East 2024', s: 'Leyard on the show floor at Integrate Middle East.' },
  { d: 'Feb 2024', place: 'Saudi Arabia', t: 'Saudi joint venture announced', s: 'Engineer Holding Group and Leyard Hong Kong form an LED production venture.' },
]

function News() {
  return (
    <section className="bg-[#050708]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="08">News & events</Kicker>
            <h2 className="ha-h2 mt-5 text-white">Where to see us.</h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-[14px] font-semibold text-white/80 hover:text-white">
            All news <Arrow />
          </a>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[2px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {NEWS.map((n) => (
            <a key={n.t} href="#" className="group flex flex-col bg-[#0a0f11] p-6 hover:bg-[#0f171a]">
              <p className="font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-white/45">
                {n.d} · {n.place}
              </p>
              <h3 className="mt-6 text-[18px] font-semibold text-white group-hover:text-[#ff7a80]">{n.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/55">{n.s}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- 11. Contact ----------

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#AF272F] text-white">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
        <defs>
          <pattern id="ha-cgrid" width="48" height="27" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V27" fill="none" stroke="#fff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ha-cgrid)" />
      </svg>
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-[JetBrains_Mono] text-[11px] uppercase tracking-[0.16em] text-white/70">09 — Contact</p>
          <h2 className="ha-h2 mt-5">Let’s plan your video wall.</h2>
          <p className="ha-lead mt-6 text-white/80">Tell us about the space. Our Riyadh team will come back with a recommended product, size and drawing.</p>
          <div className="mt-10 space-y-5 text-[15px]">
            <div>
              <p className="font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-white/60">Sales</p>
              <a href="tel:+966555902751" className="mt-1 block text-[22px] font-semibold" dir="ltr">
                +966 555 902 751
              </a>
              <a href="mailto:sales@leyardme.sa" className="block text-white/85 hover:text-white">
                sales@leyardme.sa
              </a>
            </div>
            <div>
              <p className="font-[JetBrains_Mono] text-[11px] uppercase tracking-wider text-white/60">Office</p>
              <p className="mt-1 text-white/85">Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia</p>
            </div>
          </div>
        </div>
        <form className="rounded-[2px] bg-[#f6f8f8] p-6 text-[#112228] md:p-8 lg:col-span-6 lg:col-start-7" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="ha-label">Name</span>
              <input className="ha-input mt-1.5" autoComplete="name" />
            </label>
            <label className="block">
              <span className="ha-label">Company</span>
              <input className="ha-input mt-1.5" autoComplete="organization" />
            </label>
            <label className="block">
              <span className="ha-label">Email</span>
              <input className="ha-input mt-1.5" type="email" autoComplete="email" />
            </label>
            <label className="block">
              <span className="ha-label">Phone</span>
              <input className="ha-input mt-1.5" type="tel" autoComplete="tel" dir="ltr" />
            </label>
            <label className="block sm:col-span-2">
              <span className="ha-label">Project type</span>
              <select className="ha-input mt-1.5" defaultValue="">
                <option value="" disabled>
                  Choose an option
                </option>
                {ALL_MARKETS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="ha-label">About the space</span>
              <textarea className="ha-input mt-1.5" placeholder="Room size, viewing distance, timeline…" />
            </label>
          </div>
          <button className="ha-btn ha-btn--dark mt-6 w-full justify-center sm:w-auto">
            Send to our Riyadh team <Arrow />
          </button>
          <p className="mt-4 text-[12px] text-[#4b5d62]">Prototype form, nothing is sent.</p>
        </form>
      </div>
    </section>
  )
}

// ---------- 12. Footer ----------

function Footer() {
  const products = PRODUCTS.map((p) => p.t)
  return (
    <footer className="bg-[#050708] text-white/70">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <img src={IMG('logo-white.png')} alt="Leyard Middle East" className="h-[26px] w-auto" />
            <p className="mt-6 text-[14px] leading-relaxed text-white/55">
              Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics. LED video walls made in Saudi Arabia.
            </p>
            <div className="mt-6 flex gap-2">
              {['LinkedIn', 'X', 'Instagram', 'YouTube'].map((s) => (
                <a key={s} href="#" className="rounded-[2px] border border-white/15 px-2.5 py-1.5 text-[12px] hover:border-white/40 hover:text-white">
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <p className="ha-label !text-white/40">Products</p>
            <ul className="mt-4 space-y-2 text-[14px]">
              {products.map((p) => (
                <li key={p}>
                  <a href="#products" className="hover:text-white">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <p className="ha-label !text-white/40">Markets</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[14px]">
              {ALL_MARKETS.map((m) => (
                <li key={m}>
                  <a href="#markets" className="hover:text-white">
                    {m}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <p className="ha-label !text-white/40">Contact</p>
            <div className="mt-4 space-y-3 text-[14px]">
              <p>
                Um Al Hamam Al Gharbi,
                <br />
                Abo Baker bin Shaikan St,
                <br />
                Riyadh 12329
              </p>
              <a href="tel:+966555902751" className="block hover:text-white" dir="ltr">
                +966 555 902 751
              </a>
              <a href="mailto:sales@leyardme.sa" className="block hover:text-white">
                sales@leyardme.sa
              </a>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/45">
          <p>© 2026 Leyard Middle East</p>
          <div className="flex flex-wrap gap-6">
            <a href="#" className="hover:text-white">
              Privacy policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of use
            </a>
            <a href="#" className="hover:text-white">
              Cookie settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Sections() {
  return (
    <>
      <Trust />
      <MadeInSaudi />
      <Products />
      <Markets />
      <Projects />
      <Global />
      <Services />
      <News />
      <Contact />
      <Footer />
    </>
  )
}
