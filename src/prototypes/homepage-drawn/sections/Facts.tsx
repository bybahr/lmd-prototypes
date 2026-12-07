import type { CSSProperties } from 'react'
import { Confirm, InView } from '../ui'

const facts: { v: string; l: string; confirm?: boolean }[] = [
  { v: '1995', l: 'Leyard founded' },
  { v: '51%', l: 'Saudi-owned joint venture' },
  { v: '0.9–3.9', l: 'mm pixel pitch, Full HD to 4K' },
  { v: '2,000+', l: 'Patents across the group', confirm: true },
  { v: '5,000+', l: 'People across the group', confirm: true },
]

const certs = ['ISO 9001', 'ISO 14001', 'CE', 'FCC', 'SASO']

export default function Facts() {
  return (
    <section aria-label="Facts and certifications" className="wrap bg-white pb-24 lg:pb-32">
      {/* A flat grey plate with one scooped corner */}
      <InView className="scoop relative bg-[var(--hd-fog)] px-6 py-12 sm:px-10 lg:px-14 lg:py-16" threshold={0.3}>
        <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {facts.map((f, i) => (
            <div key={f.v} className="relative pe-4 lg:border-s lg:border-[var(--hd-line)] lg:ps-6 lg:first:border-s-0 lg:first:ps-0">
              <dd className="hd-display rise text-[clamp(26px,2.6vw,44px)] leading-none" style={{ '--d': `${i * 0.07}s` } as CSSProperties}>
                {f.v}
              </dd>
              <dt className="t-small mute rise mt-3 max-w-[20ch]" style={{ '--d': `${i * 0.07 + 0.05}s` } as CSSProperties}>
                {f.l} {f.confirm && <Confirm />}
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-12 flex flex-col gap-6 border-t border-[var(--hd-line)] pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <img src="/homepage-drawn/saudi-made-navy.svg" alt="Saudi Made" className="h-11 w-auto" />
            {certs.map((c) => (
              <span key={c} className="border border-[var(--hd-navy)]/30 px-2.5 py-1.5 text-[13px] font-semibold tracking-wide" style={{ borderRadius: 2 }}>
                {c}
              </span>
            ))}
          </div>
          <p className="t-small mute">
            Certifications and group figures <Confirm />
          </p>
        </div>
      </InView>
    </section>
  )
}
