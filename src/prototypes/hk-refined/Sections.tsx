import { useMemo, useState } from 'react'
import {
  caseCategories,
  cases,
  contact,
  featuredCases,
  intro,
  madeInSaudi,
  milestone,
  news,
  productsMenu,
  products,
  sectionTitles,
  solutionsMenu,
  ui,
  type Lang,
} from './content'
import { Arrow } from './Header'

/* concave "scooped" corner: one corner of an image sinks inward */
const scoop = (corner: 'top-end' | 'bottom-end' | 'top-start', r = 64) => {
  const pos = { 'top-end': '100% 0', 'bottom-end': '100% 100%', 'top-start': '0 0' }[corner]
  const m = `radial-gradient(circle at ${pos}, transparent ${r}px, #000 ${r + 0.5}px)`
  return { WebkitMaskImage: m, maskImage: m } as React.CSSProperties
}
const flip = (c: 'top-end' | 'bottom-end' | 'top-start', rtl: boolean) =>
  rtl ? (c === 'top-start' ? 'top-end' : c === 'top-end' ? 'top-start' : c) : c

function SectionHead({ title, lead, id }: { title: string; lead?: string; id?: string }) {
  return (
    <div className="hkr-reveal max-w-[760px]">
      <h2 id={id} className="hkr-display text-[24px] uppercase sm:text-[30px] lg:text-[36px]">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-[var(--mute)] lg:text-[17px]">{lead}</p>}
    </div>
  )
}

/* ---------------- Intro + stats + Made in Saudi ---------------- */

export function Intro({ lang }: { lang: Lang }) {
  return (
    <section className="pt-20 pb-24 lg:pt-32 lg:pb-32" aria-labelledby="intro-h">
      <div className="hkr-wrap">
        <p className="hkr-reveal text-[14px] font-semibold text-[var(--red)]">{intro.kicker[lang]}</p>
        <h2 id="intro-h" className="hkr-reveal hkr-display mt-5 max-w-[1100px] text-[26px] uppercase sm:text-[34px] lg:text-[46px]">
          {intro.title[lang]}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-12 lg:mt-14 lg:w-[83%] lg:ms-auto">
          {intro.body.map((p, k) => (
            <p key={k} className="hkr-reveal text-[16.5px] leading-[1.7] text-[#2f3d42] lg:text-[17.5px]" style={{ transitionDelay: `${k * 90}ms` }}>
              {p[lang]}
            </p>
          ))}
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-24 lg:grid-cols-5">
          {intro.stats.map((s, k) => (
            <div key={s.value} className="hkr-reveal border-t border-[var(--ink)] pt-5 last:col-span-2 sm:last:col-span-1" style={{ transitionDelay: `${k * 70}ms` }}>
              <dt className="hkr-display text-[26px] lg:text-[34px]" dir="ltr" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
                {s.value}
              </dt>
              <dd className="mt-2.5 text-[14px] leading-snug text-[var(--mute)]">{s.label[lang]}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[12.5px] text-[var(--mute)]">
          <span className="me-2 inline-block rounded-[2px] bg-[#fbeaea] px-1.5 py-0.5 font-semibold text-[var(--red)]">
            {lang === 'en' ? 'Placeholder' : 'مؤقت'}
          </span>
          {intro.statsNote[lang]}
        </p>
      </div>

      <MadeInSaudi lang={lang} />
    </section>
  )
}

function MadeInSaudi({ lang }: { lang: Lang }) {
  const rtl = lang === 'ar'
  return (
    <div id="made-in-saudi" className="hkr-wrap mt-24 scroll-mt-28 lg:mt-36">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <figure className="hkr-reveal lg:col-span-7">
          <img
            src="/hk-refined/photos/saudi-jv-signing.jpg"
            alt={madeInSaudi.caption[lang]}
            className="aspect-[3/2] w-full rounded-[4px] object-cover"
            style={scoop(flip('top-end', rtl), 72)}
          />
          <figcaption className="mt-3 text-[13px] text-[var(--mute)]">{madeInSaudi.caption[lang]}</figcaption>
        </figure>
        <div className="lg:col-span-5">
          <img src="/hk-refined/saudi-made.svg" alt="Saudi Made" className="hkr-reveal h-16 w-16" />
          <h3 className="hkr-reveal hkr-display mt-6 text-[22px] uppercase lg:text-[28px]">{madeInSaudi.title[lang]}</h3>
          <p className="hkr-reveal mt-4 text-[17px] leading-relaxed text-[#2f3d42]">{madeInSaudi.lead[lang]}</p>
          <dl className="mt-8 border-t border-[var(--line)]">
            {madeInSaudi.facts.map((f) => (
              <div key={f.k.en} className="hkr-reveal grid grid-cols-[120px_1fr] gap-4 border-b border-[var(--line)] py-4 text-[14.5px] sm:grid-cols-[140px_1fr]">
                <dt className="text-[var(--mute)]">{f.k[lang]}</dt>
                <dd>{f.v[lang]}</dd>
              </div>
            ))}
          </dl>
          <a href="#" className="hkr-link mt-8">
            <span className="hkr-rule" />
            {madeInSaudi.cta[lang]}
          </a>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Product milestone ---------------- */

export function Milestone({ lang }: { lang: Lang }) {
  const rtl = lang === 'ar'
  return (
    <section className="pb-24 lg:pb-32" aria-labelledby="ms-h">
      <div className="hkr-wrap">
        <div className="hkr-reveal grid items-center overflow-hidden rounded-[4px] bg-[var(--soft)] lg:grid-cols-12" style={scoop(flip('top-start', rtl), 88)}>
          <div className="order-2 px-6 pt-4 pb-10 sm:px-10 lg:order-1 lg:col-span-5 lg:py-20 lg:ps-16 lg:pe-4">
            <p className="text-[14px] font-semibold text-[var(--red)]">{milestone.kicker[lang]}</p>
            <h2 id="ms-h" className="hkr-display mt-4 text-[24px] uppercase lg:text-[32px]" dir="ltr" style={{ textAlign: rtl ? 'right' : 'left' }}>
              {milestone.title[lang]}
            </h2>
            <p className="mt-2 text-[16px] text-[var(--mute)]">{milestone.sub[lang]}</p>
            <p className="mt-6 max-w-[460px] text-[16px] leading-relaxed text-[#2f3d42]">{milestone.body[lang]}</p>
            <dl className="mt-8 max-w-[460px] border-t border-[#d6dcdc]">
              {milestone.specs.map((s) => (
                <div key={s.k.en} className="grid grid-cols-[120px_1fr] gap-4 border-b border-[#d6dcdc] py-3.5 text-[14.5px]">
                  <dt className="text-[var(--mute)]">{s.k[lang]}</dt>
                  <dd className="font-medium">{s.v[lang]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href="#" className="inline-flex h-11 items-center gap-2.5 rounded-[3px] bg-[var(--ink)] px-5 text-[14px] font-semibold text-white hover:bg-black">
                {milestone.cta[lang]}
                <Arrow />
              </a>
              <a href="#contact" className="hkr-link">
                <span className="hkr-rule" />
                {milestone.cta2[lang]}
              </a>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <img src="/shared/leyardme/Planar-DirectLight-Pro-Series.webp" alt="Planar DirectLight Pro MicroLED cabinets, front and back" className="mx-auto w-full max-w-[760px] p-6 mix-blend-multiply sm:p-10 lg:p-14" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Featured cases ---------------- */

export function FeaturedCases({ lang }: { lang: Lang }) {
  const [a, b] = featuredCases.items
  return (
    <section className="pb-24 lg:pb-32" aria-labelledby="fc-h">
      <div className="hkr-wrap">
        <SectionHead id="fc-h" title={featuredCases.title[lang]} />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {[a, b].map((c, k) => (
            <a
              key={c.img}
              href="#"
              className={`hkr-reveal hkr-zoom group block ${k === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:self-end'}`}
              style={{ transitionDelay: `${k * 100}ms` }}
            >
              <div className="overflow-hidden rounded-[4px]">
                <img src={c.img} alt="" className={`w-full object-cover ${k === 0 ? 'aspect-[4/3]' : 'aspect-[6/5]'}`} />
              </div>
              <p className="mt-5 text-[13px] text-[var(--mute)]">{c.tag[lang]}</p>
              <h3 className="mt-1.5 max-w-[520px] text-[20px] font-semibold leading-snug group-hover:text-[var(--red)] lg:text-[23px]">{c.title[lang]}</h3>
              <span className="hkr-link mt-4">
                <span className="hkr-rule" />
                {ui.readMore[lang]}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Main products ---------------- */

export function Products({ lang }: { lang: Lang }) {
  return (
    <section id="products" className="pb-24 lg:pb-32" aria-labelledby="pr-h">
      <div className="hkr-wrap">
        <SectionHead id="pr-h" title={sectionTitles.products[lang]} lead={sectionTitles.productsLead[lang]} />
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:mt-14 lg:gap-x-6 xl:grid-cols-5">
          {products.map((p, k) => (
            <li key={p.name} className="hkr-reveal" style={{ transitionDelay: `${(k % 5) * 60}ms` }}>
              <a href="#" className="group block">
                <div className="overflow-hidden rounded-[4px] bg-[var(--soft)]">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[5/4] w-full object-contain p-4 mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1.5"
                  />
                </div>
                <p className="mt-4 text-[12.5px] text-[var(--mute)]">{p.family[lang]}</p>
                <p className="mt-1 text-[15.5px] font-semibold leading-snug group-hover:text-[var(--red)]" dir="ltr" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
                  {p.name}
                </p>
                <p className="mt-1 text-[13.5px] text-[var(--mute)]">{p.line[lang]}</p>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--line)] pt-6 text-[14px]">
          {productsMenu.map((c) => (
            <a key={c.title.en} href="#" className="text-[var(--mute)] hover:text-[var(--ink)]">
              {c.title[lang]}
            </a>
          ))}
          <a href="#" className="hkr-link ms-auto">
            <span className="hkr-rule" />
            {ui.viewAll[lang]}
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Case grid ---------------- */

export function CaseGrid({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<'all' | 'regional' | number>('all')
  const [more, setMore] = useState(false)
  const used = useMemo(() => [...new Set(cases.map((c) => c.cat))].sort((a, b) => a - b), [])
  const list = cases.filter((c) => (filter === 'all' ? true : filter === 'regional' ? c.regional : c.cat === filter))
  const INITIAL = 6
  const shown = more ? list : list.slice(0, INITIAL)

  const tabs: { key: typeof filter; label: string }[] = [
    { key: 'all', label: ui.all[lang] },
    { key: 'regional', label: lang === 'en' ? 'Saudi Arabia and the Gulf' : 'السعودية والخليج' },
    ...used.map((c) => ({ key: c as number, label: caseCategories[c][lang] })),
  ]

  return (
    <section id="cases" className="pb-24 lg:pb-32" aria-labelledby="cs-h">
      <div className="hkr-wrap">
        <SectionHead id="cs-h" title={sectionTitles.cases[lang]} lead={sectionTitles.casesLead[lang]} />

        <div className="hkr-noscroll -mx-5 mt-10 overflow-x-auto px-5 md:mx-0 md:px-0 lg:mt-12">
          <div className="flex min-w-max gap-7 border-b border-[var(--line)]" role="tablist">
            {tabs.map((tb) => {
              const on = filter === tb.key
              return (
                <button
                  key={String(tb.key)}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => {
                    setFilter(tb.key)
                    setMore(false)
                  }}
                  className={`relative -mb-px pb-3.5 text-[14px] transition-colors ${on ? 'font-semibold text-[var(--ink)]' : 'text-[var(--mute)] hover:text-[var(--ink)]'}`}
                >
                  {tb.label}
                  <span className={`absolute inset-x-0 bottom-0 h-[2px] bg-[var(--red)] transition-transform duration-300 ${on ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              )
            })}
          </div>
        </div>

        <ul key={String(filter)} className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c, k) => {
            const big = k === 0 && shown.length > 3
            return (
              <li key={c.img + c.title.en} className={`hkr-fadeup ${big ? 'lg:col-span-2 lg:row-span-2' : ''}`} style={{ animationDelay: `${Math.min(k, 8) * 50}ms` }}>
                <a href="#" className="hkr-zoom group flex h-full flex-col">
                  <div className={`overflow-hidden rounded-[4px] ${big ? 'lg:min-h-0 lg:flex-1' : ''}`}>
                    <img src={c.img} alt="" loading="lazy" className={`aspect-[4/3] w-full object-cover ${big ? 'lg:aspect-auto lg:h-full' : ''}`} />
                  </div>
                  <p className="mt-4 text-[13px] text-[var(--mute)]">
                    {caseCategories[c.cat][lang]} · {c.place[lang]}
                    {c.year && ` · ${c.year}`}
                  </p>
                  <h3 className={`mt-1 font-semibold leading-snug group-hover:text-[var(--red)] ${big ? 'text-[19px] lg:text-[22px]' : 'text-[16.5px]'}`}>{c.title[lang]}</h3>
                </a>
              </li>
            )
          })}
        </ul>

        {list.length > INITIAL && !more && (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={() => setMore(true)} className="h-11 rounded-[3px] border border-[var(--ink)] px-6 text-[14px] font-semibold hover:bg-[var(--ink)] hover:text-white">
              {lang === 'en' ? `Show all ${list.length} cases` : `عرض كل المشاريع (${list.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------------- News ---------------- */

export function News({ lang }: { lang: Lang }) {
  const [lead, ...rest] = news
  return (
    <section className="pb-24 lg:pb-32" aria-labelledby="nw-h">
      <div className="hkr-wrap">
        <SectionHead id="nw-h" title={sectionTitles.news[lang]} />
        <a href="#" className="hkr-reveal hkr-zoom group mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="overflow-hidden rounded-[4px] lg:col-span-7">
            <img src={lead.img} alt="" className="aspect-[16/10] w-full object-cover" style={{ objectPosition: lead.pos }} />
          </div>
          <div className="lg:col-span-5 lg:self-end lg:pb-2">
            <p className="text-[13px] text-[var(--mute)]">{lead.date[lang]}</p>
            <h3 className="mt-2 text-[22px] font-semibold leading-snug group-hover:text-[var(--red)] lg:text-[28px]">{lead.title[lang]}</h3>
            {lead.body && <p className="mt-4 text-[16px] leading-relaxed text-[var(--mute)]">{lead.body[lang]}</p>}
            <span className="hkr-link mt-6">
              <span className="hkr-rule" />
              {ui.readMore[lang]}
            </span>
          </div>
        </a>
        <ul className="mt-12 grid gap-6 border-t border-[var(--line)] pt-8 md:mt-14 md:grid-cols-3 md:gap-6 md:pt-10">
          {rest.map((n, k) => (
            <li key={n.img} className="hkr-reveal" style={{ transitionDelay: `${k * 80}ms` }}>
              <a href="#" className="hkr-zoom group grid grid-cols-[112px_1fr] items-start gap-4 md:block">
                <div className="overflow-hidden rounded-[4px]">
                  <img src={n.img} alt="" loading="lazy" className="aspect-square w-full object-cover md:aspect-[3/2]" />
                </div>
                <div>
                  <p className="text-[13px] text-[var(--mute)] md:mt-4">{n.date[lang]}</p>
                  <h3 className="mt-1 text-[16px] font-semibold leading-snug group-hover:text-[var(--red)] md:mt-1.5 md:text-[17px]">{n.title[lang]}</h3>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <a href="#" className="hkr-link">
            <span className="hkr-rule" />
            {lang === 'en' ? 'All news' : 'كل الأخبار'}
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Help / contact + footer ---------------- */

export function Footer({ lang }: { lang: Lang }) {
  const cols = [
    { h: { en: 'Products', ar: 'المنتجات' }, items: productsMenu.map((c) => c.title[lang]) },
    { h: { en: 'Solutions', ar: 'الحلول' }, items: solutionsMenu.slice(0, 7).map((s) => s.label[lang]) },
    {
      h: { en: 'Support', ar: 'الدعم' },
      items: lang === 'en'
        ? ['Warranty policy', 'Downloads', 'FAQ', 'Professional services', 'Training', 'Partner portal']
        : ['سياسة الضمان', 'التنزيلات', 'الأسئلة الشائعة', 'الخدمات المهنية', 'التدريب', 'بوابة الشركاء'],
    },
    {
      h: { en: 'About us', ar: 'من نحن' },
      items: lang === 'en' ? ['About Leyard Middle East', 'Made in Saudi Arabia', 'Careers', 'Press', 'Contact'] : ['عن ليارد الشرق الأوسط', 'صُنع في السعودية', 'الوظائف', 'الأخبار', 'اتصل بنا'],
    },
  ]
  return (
    <>
      <section id="contact" className="pb-24 lg:pb-32" aria-labelledby="ct-h">
        <div className="hkr-wrap">
          <div className="grid gap-10 border-t border-[var(--ink)] pt-12 lg:grid-cols-12 lg:gap-14 lg:pt-16">
            <div className="lg:col-span-6">
              <h2 id="ct-h" className="hkr-reveal hkr-display text-[24px] uppercase sm:text-[30px] lg:text-[36px]">{sectionTitles.help[lang]}</h2>
              <p className="hkr-reveal mt-5 max-w-[460px] text-[16.5px] leading-relaxed text-[var(--mute)]">{sectionTitles.helpBody[lang]}</p>
              <div className="hkr-reveal mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${contact.salesEmail}`} className="inline-flex h-12 items-center gap-2.5 rounded-[3px] bg-[var(--red)] px-6 text-[14.5px] font-semibold text-white hover:bg-[#93212a]">
                  {ui.contactSales[lang]}
                  <Arrow />
                </a>
                <a href={`tel:${contact.salesPhone.replace(/\s/g, '')}`} dir="ltr" className="inline-flex h-12 items-center rounded-[3px] border border-[var(--line)] px-6 text-[14.5px] font-semibold hover:border-[var(--ink)]">
                  {contact.salesPhone}
                </a>
              </div>
            </div>
            <div className="hkr-reveal grid gap-8 sm:grid-cols-2 lg:col-span-6">
              <div className="overflow-hidden rounded-[4px] sm:col-span-2">
                <img src="/hk-refined/photos/integrate-me-2024-meeting.jpg" alt={lang === 'en' ? 'Our team meeting customers at Integrate Middle East 2024' : 'فريقنا مع العملاء في إنتغريت الشرق الأوسط ٢٠٢٤'} className="aspect-[21/9] w-full object-cover object-[50%_45%]" style={scoop('bottom-end', 56)} />
              </div>
              <div className="text-[14.5px] leading-relaxed">
                <p className="font-semibold">{lang === 'en' ? 'Riyadh office' : 'مكتب الرياض'}</p>
                <p className="mt-1.5 text-[var(--mute)]">{contact.address[lang]}</p>
              </div>
              <div className="text-[14.5px] leading-relaxed">
                <p className="font-semibold">{ui.afterSales[lang]}</p>
                <a href={`mailto:${contact.supportEmail}`} className="mt-1.5 block text-[var(--mute)] hover:text-[var(--red)]">{contact.supportEmail}</a>
                <a href={`tel:${contact.supportPhone.replace(/\s/g, '')}`} dir="ltr" className="block text-[var(--mute)] hover:text-[var(--red)]">{contact.supportPhone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--soft)] pt-16 pb-10 lg:pt-20">
        <div className="hkr-wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <img src="/shared/leyardme/logo-color.png" alt="Leyard Middle East" className="h-[26px] w-auto" />
              <p className="mt-6 max-w-[340px] text-[14px] leading-relaxed text-[var(--mute)]">
                {lang === 'en'
                  ? 'Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design, manufacturing, distribution and servicing of digital displays, video walls and visualization solutions.'
                  : 'ليارد الشرق الأوسط هي فرع ليارد للإلكترونيات البصرية في الشرق الأوسط، الرائدة عالمياً في تصميم وتصنيع وتوزيع وصيانة الشاشات الرقمية وجدران الفيديو وحلول العرض المرئي.'}
              </p>
              <div className="mt-8 flex items-center gap-4">
                <img src="/hk-refined/saudi-made.svg" alt="Saudi Made" className="h-14 w-14" />
                <p className="text-[12.5px] leading-snug text-[var(--mute)]">
                  {lang === 'en' ? 'LED walls made in the Kingdom' : 'شاشات LED مصنوعة في المملكة'}
                  <br />
                  {lang === 'en' ? 'Supporting Vision 2030' : 'دعماً لرؤية ٢٠٣٠'}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
              {cols.map((c) => (
                <div key={c.h.en}>
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] rtl:tracking-normal">{c.h[lang]}</p>
                  <ul className="mt-4 space-y-2.5">
                    {c.items.map((it) => (
                      <li key={it}>
                        <a href="#" className="text-[14px] text-[var(--mute)] hover:text-[var(--ink)]">{it}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-16 flex flex-col gap-5 border-t border-[#dde2e2] pt-6 text-[13px] text-[var(--mute)] md:flex-row md:items-center">
            <p>© 2026 Leyard Middle East</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-[var(--ink)]">{lang === 'en' ? 'Privacy policy' : 'سياسة الخصوصية'}</a>
              <a href="#" className="hover:text-[var(--ink)]">{lang === 'en' ? 'Terms of use' : 'شروط الاستخدام'}</a>
            </div>
            <div className="flex gap-5 md:ms-auto">
              {['LinkedIn', 'Instagram', 'X', 'Facebook', 'YouTube'].map((s) => (
                <a key={s} href="#" className="hover:text-[var(--ink)]">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
