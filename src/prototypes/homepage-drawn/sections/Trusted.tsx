import type { CSSProperties } from 'react'
import { logos } from '../data'
import { Confirm, InView } from '../ui'

/* A wall of cabinets: logos switch on one by one, like the hero wall. */
export default function Trusted() {
  const cols = 6
  return (
    <section aria-label="Trusted by" className="wrap bg-white pb-24 lg:pb-36">
      <InView className="grid grid-cols-2 border-s border-t border-[var(--hd-line)] sm:grid-cols-3 lg:grid-cols-6" threshold={0.3}>
        <div className="flex aspect-[3/2] flex-col justify-between border-b border-e border-[var(--hd-line)] p-4 sm:p-5">
          <h2 className="hd-display t-m">Trusted by</h2>
          <p className="t-cap mute">
            Leyard group clients worldwide. <Confirm>client list to confirm</Confirm>
          </p>
        </div>
        {logos.map((l, i) => {
          const c = (i + 1) % cols
          const r = Math.floor((i + 1) / cols)
          const d = (c + (1 - r)) * 0.07 + (i % 3) * 0.03
          return (
            <div key={l.name} className="group grid aspect-[3/2] place-items-center border-b border-e border-[var(--hd-line)] p-6 sm:p-8">
              <img
                src={`/homepage-drawn/logos/${l.file}`}
                alt={l.name}
                loading="lazy"
                className="rise max-h-[42%] w-auto max-w-[70%] object-contain opacity-80 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                style={{ '--d': `${d.toFixed(2)}s` } as CSSProperties}
              />
            </div>
          )
        })}
      </InView>
    </section>
  )
}
