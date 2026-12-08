import { useInView } from './hooks'
import { Arrow } from './Header'

const steps = [
  { d: 'Dec 2023', t: 'Investment cooperation signed in Riyadh' },
  { d: 'Feb 2024', t: 'Joint venture formed: Engineer Holding Group 51%, Leyard Hong Kong 49%' },
  { d: 'May 2024', t: 'Leyard Middle East at SLS Expo, Riyadh' },
  { d: '2025', t: 'Rental LED at LEAP, Riyadh; new installs in Riyadh' },
]

export default function Factory() {
  const [ref, seen] = useInView<HTMLDivElement>(0.15)
  return (
    <section id="made-in-saudi" className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-36">
      <div ref={ref} className="grid grid-cols-12 gap-x-6 gap-y-12 border-t border-[var(--line)] pt-16 md:pt-24">
        <div className="col-span-12 lg:col-span-7">
          <div className={`wipe scoop-bl relative aspect-[3/2] overflow-hidden [--r:72px] md:[--r:120px] ${seen ? 'on' : ''}`}>
            <img
              src="/hk-showcase/photos/saudi-jv-signing.jpg"
              alt="Leyard and Saudi Engineer Holding Group at the joint venture signing"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-[13.5px] text-[var(--mute)]">Leyard and Saudi Engineer Holding Group at the joint venture signing.</p>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:pl-8">
          <span className="block h-[6px] w-14 bg-[var(--red)]" />
          <h2 className={`rise display mt-8 text-[28px] md:text-[40px] ${seen ? 'on' : ''}`}>
            Made in
            <br />
            Saudi Arabia
          </h2>
          <p className={`rise mt-8 text-[17px] leading-relaxed ${seen ? 'on' : ''}`} style={{ transitionDelay: '120ms' }}>
            Leyard Middle East is a joint venture between Saudi Engineer Holding Group and Leyard, set up to produce LED displays and LED
            lighting in the Kingdom, in support of Made in Saudi and Vision 2030.
          </p>
          <p className={`rise mt-5 text-[16px] leading-relaxed text-[var(--mute)] ${seen ? 'on' : ''}`} style={{ transitionDelay: '200ms' }}>
            By producing here, we keep pricing steady and deliver within weeks, with local sales and service teams behind every wall.
          </p>

          <ol className="mt-10 border-l border-[var(--line)]">
            {steps.map((s, k) => (
              <li
                key={s.d}
                className={`rise relative pb-6 pl-6 last:pb-0 ${seen ? 'on' : ''}`}
                style={{ transitionDelay: `${300 + k * 90}ms` }}
              >
                <span className={`absolute -left-[4px] top-[7px] h-[7px] w-[7px] ${k === 1 ? 'bg-[var(--red)]' : 'bg-[var(--ink)]'}`} />
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mute)]">{s.d}</p>
                <p className="mt-1 text-[15.5px]">{s.t}</p>
              </li>
            ))}
          </ol>

          <a href="#" className="mt-10 inline-flex items-center gap-2 text-[14.5px] font-medium text-[var(--red)]">
            <span className="link-u">Our story in the Kingdom</span> <Arrow />
          </a>
          <p className="mt-6 text-[12.5px] text-[var(--mute)]">Factory location, capacity and photos: placeholder, to confirm with the client.</p>
        </div>
      </div>
    </section>
  )
}
