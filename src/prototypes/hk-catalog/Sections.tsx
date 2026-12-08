import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  HK, SH, categories, casesGulf, casesWorld, markets, news, slides, solutions, supportLinks,
  type Case, type CategoryId,
} from './data'

const DURATION = 6500

/* ---------- Hero: HK's landmark-project slider, kept short ---------- */

export function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const s = slides[i]

  useEffect(() => {
    if (paused) return
    const t = window.setTimeout(() => setI((v) => (v + 1) % slides.length), DURATION)
    return () => window.clearTimeout(t)
  }, [i, paused])

  return (
    <section
      id="top"
      className="bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="LED walls made in Saudi Arabia, with landmark projects"
    >
      <div className="mx-auto grid max-w-[1360px] gap-8 px-5 pt-8 pb-6 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pt-10">
        {/* Persistent Saudi message: stays put while the landmark photos rotate */}
        <div className="order-2 flex flex-col lg:order-1 lg:col-span-5 lg:pt-2">
          <div className="flex items-center gap-3">
            <img src={`${HK}/saudi-made.svg`} alt="Saudi Made" className="h-12 w-12 shrink-0" />
            <p className="text-[13px] leading-snug font-medium text-[var(--ink-2)]">
              Made in Saudi<br />Supporting Vision 2030
            </p>
          </div>
          <h1 className="display mt-6 text-[30px] sm:text-[40px] xl:text-[48px]">
            LED walls, made in <span className="text-[var(--red)]">Saudi Arabia</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-[16.5px] leading-relaxed text-[var(--ink-2)]">
            With our own production facility in the Kingdom, Leyard Middle East makes LED video walls for customers across the region.
            Every project is backed by our local sales and service teams in Saudi Arabia.
          </p>
          <dl className="mt-7 grid max-w-[460px] grid-cols-2 border-t border-[var(--line)]">
            {[
              ['Made in KSA', '0.9–3.9 mm pitch'],
              ['Resolution', 'Full HD to 4K'],
              ['Delivery', 'Within weeks'],
              ['Sales & service', 'Riyadh, KSA'],
            ].map(([k, v], n) => (
              <div key={k} className={`border-b border-[var(--line)] py-3 ${n % 2 === 0 ? 'pr-4' : 'border-l pl-4'}`}>
                <dt className="text-[12px] text-[var(--ink-3)]">{k}</dt>
                <dd className="num mt-0.5 text-[16px] font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-3 pt-7 lg:mt-auto lg:pb-2">
            <a href="#products" className="inline-flex h-11 items-center rounded-[3px] bg-[var(--red)] px-5 text-[14px] font-semibold text-white hover:bg-[#93212a]">
              Browse products
            </a>
            <a href="#made-in-ksa" className="inline-flex h-11 items-center rounded-[3px] border border-[var(--line-2)] px-5 text-[14px] font-semibold hover:border-[var(--ink)]">
              Why local production
            </a>
          </div>
        </div>

        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <div className="scoop-bl relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[var(--mist)] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(56vh,500px)]">
            {slides.map((sl, k) => (
              <img
                key={sl.img}
                src={sl.img}
                alt={sl.title}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${k === i ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
          {/* Caption for the current landmark project */}
          <div key={s.title} className="card-in mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="text-[15px]">
              <span className="num mr-2 text-[12px] text-[var(--ink-3)]">{String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
              <span className="font-semibold">{s.title}</span>
              <span className="text-[var(--ink-3)]"> · {s.place}</span>
            </p>
            <p className="num text-[13px] text-[var(--ink-2)]">{s.facts.map(([k, v]) => `${k} ${v}`).join(' · ')}</p>
          </div>
        </div>
      </div>

      {/* Slide index doubles as the progress indicator */}
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <div className="grid grid-cols-4 gap-3 lg:gap-6">
          {slides.map((sl, k) => (
            <button key={sl.title} onClick={() => setI(k)} className="group pb-2 text-left" aria-label={`Show ${sl.title}`} aria-current={k === i}>
              <span className="relative block h-[2px] overflow-hidden bg-[var(--line)]">
                {k === i && (
                  <span
                    key={`${i}-${paused}`}
                    className="fill-bar absolute inset-0 bg-[var(--ink)]"
                    style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                )}
                {k < i && <span className="absolute inset-0 bg-[var(--line-2)]" />}
              </span>
              <span className={`mt-3 hidden text-[13px] sm:block ${k === i ? 'font-semibold text-[var(--ink)]' : 'text-[var(--ink-3)] group-hover:text-[var(--ink)]'}`}>
                {sl.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Intro: the Saudi joint venture, real photo ---------- */

export function Intro() {
  const stats: [string, string][] = [
    ['51%', 'Saudi Engineer Holding Group'],
    ['49%', 'Leyard Hong Kong'],
    ['1995', 'Leyard founded'],
    ['30+', 'years of display experience'],
  ]
  return (
    <section id="made-in-ksa" className="scroll-mt-[68px] bg-white pt-20 md:pt-28">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <figure>
            <div className="scoop-tr aspect-[3/2] overflow-hidden rounded-[4px] bg-[var(--mist)]">
              <img src={`${HK}/photos/saudi-jv-signing.jpg`} alt="Leyard Group and Saudi Engineer Holding Group at the joint venture signing" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-3 text-[13px] text-[var(--ink-3)]">Leyard Group and Saudi Engineer Holding Group form the joint venture, 2024</figcaption>
          </figure>
        </div>
        <div className="flex flex-col lg:col-span-5">
          <h2 className="display text-[26px] sm:text-[32px] xl:text-[38px]">Made in Saudi, for Vision 2030</h2>
          <p className="mt-6 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
            Leyard Middle East is a joint venture between Saudi Engineer Holding Group and Leyard, a global display maker since 1995 and the parent of Planar.
            It produces LED displays and LED lighting in the Kingdom, in support of Made in Saudi and Vision 2030.
          </p>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
            By producing in the Kingdom, we keep pricing steady and deliver within weeks. Selected series come with the Leyard Saudi Arabia EverCare™ Lifetime Warranty.
          </p>
          <dl className="mt-8 grid grid-cols-2 border-t border-[var(--line)] lg:mt-auto">
            {stats.map(([n, l], k) => (
              <div key={l} className={`border-b border-[var(--line)] py-4 ${k % 2 === 0 ? 'pr-4' : 'border-l pl-4'}`}>
                <dt className="num text-[26px] font-semibold tracking-[-0.02em]">{n}</dt>
                <dd className="mt-0.5 text-[13px] text-[var(--ink-2)]">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ---------- Milestone: HK's product-milestone block ---------- */

export function Milestone({ onCategory }: { onCategory: (c: CategoryId) => void }) {
  return (
    <section className="bg-white pb-24 md:pb-32">
      <div className="mx-auto grid max-w-[1360px] items-end gap-10 px-5 lg:grid-cols-12 lg:px-10">
        <div className="order-2 lg:order-1 lg:col-span-4">
          <p className="text-[13px] font-medium text-[var(--red)]">Product milestone</p>
          <h2 className="display mt-4 text-[22px] sm:text-[26px]">The world’s first DCI-certified MicroLED cinema screen</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[var(--ink-2)]">
            Leyard’s 0.9 mm MicroLED cinema screen, 3.8 m × 2 m, passed DCI certification. For private screening rooms, see the Infinity Cinema Wall.
          </p>
          <button
            onClick={() => onCategory('cinema')}
            className="mt-7 inline-flex h-11 items-center rounded-[3px] border border-[var(--line-2)] px-5 text-[14px] font-semibold hover:border-[var(--ink)]"
          >
            See cinema products
          </button>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-8">
          <div className="scoop-tr aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--mist)] lg:aspect-[16/9]">
            <img src={`${HK}/photos/dci-cinema.jpg`} alt="Leyard MicroLED cinema screen in a theatre" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Case studies ---------- */

function CaseMeta({ c }: { c: Case }) {
  return (
    <p className="text-[12.5px] text-[var(--ink-3)]">
      <span className="font-semibold text-[var(--ink-2)]">{c.industry}</span> · {c.place}
    </p>
  )
}

export function Cases({ onCategory }: { onCategory: (c: CategoryId) => void }) {
  const [big, ...rest] = casesGulf
  return (
    <section id="cases" className="scroll-mt-[68px] border-t border-[var(--line)] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <h2 className="display text-[30px] sm:text-[40px] lg:text-[52px]">Case studies</h2>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-[var(--ink-2)]">
          From Riyadh and the Gulf to Olympic stadiums and national broadcasters.
        </p>

        <h3 className="mt-14 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">In the Gulf</h3>
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <a href="#" className="group lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--mist)]">
              <img src={big.img} alt={big.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <CaseMeta c={big} />
                <p className="mt-1 text-[22px] font-semibold tracking-[-0.01em] group-hover:text-[var(--red)]">{big.title}</p>
              </div>
              <p className="num text-[14px] font-semibold">{big.facts}</p>
            </div>
          </a>
          <div className="grid content-start gap-6 lg:col-span-5">
            {rest.map((c) => (
              <div key={c.title} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-5">
                <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-[var(--mist)]">
                  <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <CaseMeta c={c} />
                  <p className="mt-1 text-[18px] font-semibold">{c.title}</p>
                  {c.facts && <p className="num mt-1 text-[14px] text-[var(--ink-2)]">{c.facts}</p>}
                  {c.productTab && (
                    <button onClick={() => onCategory(c.productTab!)} className="mt-auto pt-3 text-left text-[13px] font-semibold text-[var(--red)] hover:underline">
                      View {c.product} →
                    </button>
                  )}
                </div>
              </div>
            ))}
            {big.productTab && (
              <button onClick={() => onCategory(big.productTab!)} className="flex items-center justify-between rounded-[3px] border border-[var(--line)] px-5 py-4 text-left text-[14px] hover:border-[var(--ink)]">
                <span>Bahrain’s roadside screens run on the <strong>{big.product}</strong></span>
                <span className="text-[var(--red)]">→</span>
              </button>
            )}
          </div>
        </div>

        <h3 className="mt-16 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">Around the world</h3>
        <div className="no-scrollbar -mx-5 mt-5 flex snap-x gap-5 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {casesWorld.map((c) => (
            <a key={c.title} href="#" className="group w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto">
              <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-[var(--mist)]">
                <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="mt-3">
                <CaseMeta c={c} />
                <p className="mt-0.5 text-[16px] font-semibold group-hover:text-[var(--red)]">{c.title}</p>
                {c.facts && <p className="num text-[13px] text-[var(--ink-2)]">{c.facts}</p>}
              </div>
            </a>
          ))}
        </div>
        <a href="#" className="mt-10 inline-flex h-11 items-center rounded-[3px] border border-[var(--line-2)] px-5 text-[14px] font-semibold hover:border-[var(--ink)]">
          All case studies
        </a>
      </div>
    </section>
  )
}

/* ---------- Solutions: horizontal strip of tall photo tiles ---------- */

export function Solutions() {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: 'smooth' })
  return (
    <section id="solutions" className="scroll-mt-[68px] border-t border-[var(--line)] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <h2 className="display text-[30px] sm:text-[40px] lg:text-[52px]">Solutions</h2>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-[var(--ink-2)]">
            Find the right wall for the space, from control rooms to private cinemas.
          </p>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--line-2)] hover:border-[var(--ink)]">←</button>
            <button onClick={() => scroll(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--line-2)] hover:border-[var(--ink)]">→</button>
          </div>
        </div>
      </div>
      <div
        ref={ref}
        className="hkc-rail no-scrollbar mt-10 flex snap-x gap-4 overflow-x-auto"
      >
        {solutions.map((s, k) => (
          <a key={s.name} href="#" className="group w-[62vw] shrink-0 snap-start sm:w-[280px]">
            <div className={`aspect-[3/4] overflow-hidden rounded-[4px] bg-[var(--mist)] ${k === 0 ? 'scoop-tr' : ''}`}>
              <img src={s.img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </div>
            <p className="mt-3 flex items-baseline justify-between text-[16px] font-semibold group-hover:text-[var(--red)]">
              {s.name}
              <span className="num text-[12px] font-normal text-[var(--ink-3)]">{String(k + 1).padStart(2, '0')}</span>
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ---------- News ---------- */

export function News() {
  const [lead, ...more] = news
  return (
    <section id="news" className="scroll-mt-[68px] border-t border-[var(--line)] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <h2 className="display text-[30px] sm:text-[40px] lg:text-[52px]">Latest news</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <a href="#" className="group lg:col-span-6">
            <div className="scoop-tr flex h-full flex-col rounded-[4px] bg-[var(--mist)] p-7 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <p className="num text-[13px] text-[var(--ink-3)]">{lead.date}</p>
                <img src={`${HK}/saudi-made.svg`} alt="Saudi Made" className="h-14 w-14" />
              </div>
              <p className="mt-10 max-w-[22ch] text-[28px] leading-tight font-semibold tracking-[-0.015em] group-hover:text-[var(--red)] sm:text-[34px]">{lead.title}</p>
              <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-[var(--ink-2)]">{lead.body}</p>
              <p className="mt-auto pt-8 text-[13px] font-semibold text-[var(--red)]">Read more</p>
            </div>
          </a>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
            {more.map((n) => (
              <a key={n.title} href="#" className="flex flex-col rounded-[4px] border border-[var(--line)] p-6 hover:border-[var(--ink)]">
                <p className="num text-[13px] text-[var(--ink-3)]">{n.date}</p>
                <p className="mt-6 text-[19px] leading-snug font-semibold">{n.title}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-[var(--ink-2)]">{n.body}</p>
                <p className="mt-auto pt-6 text-[13px] font-semibold text-[var(--red)]">Read more</p>
              </a>
            ))}
            <a href="#" className="flex flex-col justify-between rounded-[4px] bg-[var(--red)] p-6 text-white hover:bg-[#93212a]">
              <p className="display text-[18px]">All news<br />and events</p>
              <p className="mt-8 text-[14px] text-white/85">Press releases, trade shows and project updates from Leyard and Planar.</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */

export function Contact() {
  const [sent, setSent] = useState(false)
  const field = 'mt-1.5 h-12 w-full rounded-[3px] border border-[var(--line-2)] bg-white px-3.5 text-[15px] outline-none focus:border-[var(--ink)]'
  return (
    <section id="contact" className="scroll-mt-[68px] border-t border-[var(--line)] bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <h2 className="display text-[28px] sm:text-[36px]">Talk to our Riyadh team</h2>
          <p className="mt-5 max-w-[42ch] text-[16.5px] leading-relaxed text-[var(--ink-2)]">
            Tell us about the space. A sales engineer will reply with options, sizes and a quote.
          </p>
          <dl className="mt-10 grid gap-6 text-[15px] sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">Sales</dt>
              <dd className="mt-1.5"><a href="tel:+966555902751" className="num font-semibold hover:text-[var(--red)]">+966 555 902 751</a><br /><a href="mailto:sales@leyardme.sa" className="hover:text-[var(--red)]">sales@leyardme.sa</a></dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">After-sales service</dt>
              <dd className="mt-1.5"><span className="num font-semibold">+49 7121 2614170</span><br /><a href="mailto:support-emea@leyardgroup.com" className="hover:text-[var(--red)]">support-emea@leyardgroup.com</a></dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">Office</dt>
              <dd className="mt-1.5 text-[var(--ink-2)]">Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full min-h-[320px] flex-col justify-center rounded-[4px] border border-[var(--line)] p-8">
              <p className="display text-[20px]">Thank you</p>
              <p className="mt-3 text-[16px] text-[var(--ink-2)]">We’ve got your message. The Riyadh sales team will be in touch shortly.</p>
              <button onClick={() => setSent(false)} className="mt-6 self-start text-[14px] font-semibold text-[var(--red)]">Send another</button>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true) }}
              className="grid gap-5 rounded-[4px] border border-[var(--line)] p-6 sm:grid-cols-2 sm:p-8"
            >
              <label className="text-[13px] font-medium">Full name<input required className={field} /></label>
              <label className="text-[13px] font-medium">Company<input className={field} /></label>
              <label className="text-[13px] font-medium">Work email<input required type="email" className={field} /></label>
              <label className="text-[13px] font-medium">Phone<input type="tel" className={field} placeholder="+966" /></label>
              <label className="text-[13px] font-medium sm:col-span-2">
                What are you looking for?
                <select className={field} defaultValue="">
                  <option value="" disabled>Choose a product category</option>
                  {categories.map((c) => <option key={c.id}>{c.label}</option>)}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="text-[13px] font-medium sm:col-span-2">
                About the project
                <textarea rows={4} className={`${field} h-auto py-3`} placeholder="Room size, viewing distance, timeline" />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                <p className="text-[12.5px] text-[var(--ink-3)]">We only use your details to reply to this request.</p>
                <button className="h-12 rounded-[3px] bg-[var(--red)] px-6 text-[14px] font-semibold text-white hover:bg-[#93212a]">Send request</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */

export function Footer({ onCategory }: { onCategory: (c: CategoryId) => void }) {
  return (
    <footer className="border-t border-[var(--line)] bg-white">
      <div className="mx-auto max-w-[1360px] px-5 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src={`${SH}/logo-color.png`} alt="Leyard Middle East" className="h-[28px] w-auto" />
            <p className="mt-6 max-w-[38ch] text-[14px] leading-relaxed text-[var(--ink-2)]">
              Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design, manufacturing,
              distribution and servicing of digital displays, video walls and visualization solutions.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img src={`${HK}/saudi-made.svg`} alt="Saudi Made" className="h-[72px] w-[72px]" />
              <p className="text-[13px] leading-snug text-[var(--ink-2)]">LED walls produced<br />in Saudi Arabia</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <FooterCol title="Products">
              {categories.map((c) => (
                <li key={c.id}><button onClick={() => onCategory(c.id)} className="text-left hover:text-[var(--red)]">{c.label}</button></li>
              ))}
            </FooterCol>
            <FooterCol title="Solutions">
              {solutions.slice(0, 8).map((s) => <li key={s.name}><a href="#solutions" className="hover:text-[var(--red)]">{s.name}</a></li>)}
            </FooterCol>
            <FooterCol title="Support">
              {supportLinks.map((s) => <li key={s}><a href="#" className="hover:text-[var(--red)]">{s}</a></li>)}
            </FooterCol>
            <FooterCol title="Company">
              {['About us', 'Case studies', 'News', 'Careers', 'Contact'].map((s) => <li key={s}><a href="#" className="hover:text-[var(--red)]">{s}</a></li>)}
            </FooterCol>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--line)] pt-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">Markets</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] text-[var(--ink-2)]">
            {markets.map((m) => <li key={m}><a href="#" className="hover:text-[var(--red)]">{m}</a></li>)}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-[13px] text-[var(--ink-3)]">
          <p>© 2026 Leyard Middle East. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#" className="hover:text-[var(--ink)]">Privacy policy</a>
            <a href="#" className="hover:text-[var(--ink)]">Terms</a>
            <a href="#" className="hover:text-[var(--ink)]">LinkedIn</a>
            <a href="#" className="hover:text-[var(--ink)]">Instagram</a>
            <a href="#" className="hover:text-[var(--ink)]">X</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[13px] font-semibold">{title}</p>
      <ul className="mt-4 grid gap-2.5 text-[14px] text-[var(--ink-2)]">{children}</ul>
    </div>
  )
}
