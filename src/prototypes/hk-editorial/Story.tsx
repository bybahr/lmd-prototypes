import { P, S, stats } from './data'

/* Company intro + stats (HK: "Global Leader in Visual Effect Technology") */
export function Intro() {
  return (
    <section className="pt-28 lg:pt-44">
      <div className="wrap">
        <p className="text-[13px] font-medium text-[var(--mute)]">About Leyard Middle East</p>
        <p className="mt-8 max-w-[24ch] text-[30px] font-light leading-[1.12] tracking-[-0.01em] sm:text-[44px] lg:text-[64px] xl:text-[76px]">
          Leyard has made the world more visual since 1995. Now its LED walls are{' '}
          <span className="font-normal underline decoration-[var(--red)] decoration-[3px] underline-offset-[0.14em]">made in the Kingdom.</span>
        </p>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 lg:mt-28 lg:gap-x-8">
          <figure className="col-span-12 sm:col-span-7 lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-[var(--soft)]">
              <img src={P + 'leyard-manufacturing-base.jpg'} alt="LED production line at a Leyard manufacturing base" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-3 text-[13px] text-[var(--mute)]">One of Leyard’s manufacturing bases in China. A photo of the Saudi plant is still to come from the client.</figcaption>
          </figure>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:pt-24">
            <p className="max-w-[46ch] text-[17px] leading-[1.65] text-[var(--ink)]/85">
              Leyard Middle East is the regional company of Leyard Optoelectronics, a global maker of LED displays, video walls and visualisation
              systems, listed in Shenzhen since 2012. With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom
              for customers across the region, and every project is backed by local sales and service teams.
            </p>

            <dl className="mt-14 grid grid-cols-2 gap-x-6 sm:gap-x-10">
              {stats.map((st, k) => (
                <div key={st.value} className={`border-t border-[var(--ink)] pb-10 pt-4 ${k % 2 === 1 ? 'sm:translate-y-16' : ''}`}>
                  <dd className="numeral text-[44px] sm:text-[64px] xl:text-[80px]">{st.value}</dd>
                  <dt className="mt-3 max-w-[22ch] text-[14px] leading-snug text-[var(--mute)]">
                    {st.label}
                    {st.note && <span className="ml-1 text-[var(--red)]">*</span>}
                  </dt>
                </div>
              ))}
              <div className="flex items-end pb-10 sm:translate-y-16">
                <p className="text-[12px] leading-snug text-[var(--mute)]">
                  <span className="text-[var(--red)]">*</span> Group figures as stated on leyardhk.com. Placeholder, to confirm with the client before launch.
                </p>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Made in Saudi Arabia: the joint venture (HK's anniversary block, told for the region) */
export function MadeInSaudi() {
  return (
    <section className="pt-28 lg:pt-48">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-7 lg:-ml-10 xl:-ml-16">
            <div className="aspect-[3/2] overflow-hidden bg-[var(--soft)]">
              <img src={P + 'saudi-jv-signing.jpg'} alt="Leyard and Saudi Engineer Holding Group at the joint venture signing" className="h-full w-full object-cover" />
            </div>
          </div>

          <div className="col-span-12 flex flex-col lg:col-span-5 lg:pl-4">
            <h2 className="display text-[30px] sm:text-[40px] xl:text-[48px]">
              Made in
              <br />
              Saudi Arabia
            </h2>
            <p className="mt-7 max-w-[40ch] text-[17px] leading-[1.65] text-[var(--ink)]/85">
              In 2024 Leyard and Saudi Engineer Holding Group set up Leyard Middle East to produce LED displays and LED lighting in the Kingdom,
              in support of Made in Saudi and Vision 2030.
            </p>
            <blockquote className="mt-8 border-l-2 border-[var(--red)] pl-5 text-[18px] leading-[1.5]">
              By producing in the Kingdom, we keep pricing steady and deliver within weeks.
            </blockquote>
          </div>
        </div>

        {/* ownership split as one flat bar */}
        <div className="mt-16 lg:mt-24">
          <div className="flex h-3 w-full">
            <div className="h-full bg-[var(--ink)]" style={{ width: '51%' }} />
            <div className="h-full bg-[var(--red)]" style={{ width: '49%' }} />
          </div>
          <div className="mt-5 grid grid-cols-2">
            <div>
              <p className="numeral text-[64px] sm:text-[96px] lg:text-[140px]">51%</p>
              <p className="mt-3 max-w-[24ch] text-[14px] text-[var(--mute)]">Saudi Engineer Holding Group (EHG)</p>
            </div>
            <div className="text-right">
              <p className="numeral text-[64px] sm:text-[96px] lg:text-[140px]">49%</p>
              <p className="ml-auto mt-3 max-w-[24ch] text-[14px] text-[var(--mute)]">Leyard Hong Kong</p>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden border-y border-[var(--line)] sm:grid-cols-3 lg:mt-20">
          {[
            ['0.9 – 3.9 mm', 'Pixel pitch range of the locally made series'],
            ['Full HD to 4K', 'Resolutions across the range'],
            ['EverCare™', 'Lifetime warranty on select series'],
          ].map(([a, b]) => (
            <li key={a} className="border-[var(--line)] py-7 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0">
              <p className="wide text-[22px] font-medium lg:text-[26px]">{a}</p>
              <p className="mt-2 text-[14px] text-[var(--mute)]">{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* Product milestone (HK: "The World's First DCI-certified Micro LED Cinema Screen") + Green Innovation */
export function Milestone() {
  return (
    <section className="pt-28 lg:pt-48">
      <div className="wrap">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8 lg:gap-x-8">
          <p className="display col-span-12 text-[27vw] leading-[0.8] tracking-[-0.02em] lg:col-span-7 lg:text-[19vw] min-[1440px]:text-[270px]">DCI</p>
          <div className="col-span-12 lg:col-span-5 lg:pb-3">
            <p className="text-[13px] font-medium text-[var(--mute)]">Product milestone · 2023</p>
            <h2 className="mt-4 text-[26px] font-medium leading-[1.15] sm:text-[32px]">The world’s first DCI-certified Micro LED cinema screen</h2>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-10 lg:mt-16 lg:gap-x-8">
          <div className="col-span-12 sm:col-span-7 lg:col-span-4 lg:col-start-3">
            <div className="aspect-[16/10] overflow-hidden bg-[var(--soft)]">
              <img src={S + 'Infinity-Cinema-Wall.webp'} alt="Infinity Cinema Wall in a private cinema" className="h-full w-full scale-[1.3] object-cover" />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-8">
            <p className="max-w-[40ch] text-[17px] leading-[1.65] text-[var(--ink)]/85">
              Leyard’s Micro LED cinema screen was the first to be certified to the Digital Cinema Initiatives (DCI) standard. The same
              line of work is behind the Infinity Cinema Wall, our DCI home cinema screen.
            </p>
            <a href="#" className="ulink mt-7 inline-block text-[15px] font-medium">
              Infinity Cinema Wall →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Green() {
  return (
    <section className="pt-28 lg:pt-44">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 border-t border-[var(--ink)] pt-8 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="display text-[26px] sm:text-[34px]">
              Green
              <br />
              innovation
            </h2>
            <p className="mt-3 text-[17px] text-[var(--mute)]">Brighter future</p>
          </div>
          <ol className="col-span-12 grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {[
              ['Energy saving products', 'Energy-saving design across Leyard’s LED ranges.'],
              ['Green supply chain', 'Recognised as a Green Factory of China in 2021.'],
              ['Carbon emission management', 'TÜV Rheinland ISO 14067 product carbon footprint certificate for the TX, MG and NCV series (2023).'],
            ].map(([t, d], k) => (
              <li key={t}>
                <span className="numeral text-[40px] text-[var(--grey)]">{k + 1}</span>
                <p className="mt-4 text-[17px] font-medium">{t}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--mute)]">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
