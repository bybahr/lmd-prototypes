import { logos } from '../data'
import { useInView } from '../lib/hooks'

/*
 * 8. Trusted by. Real logos, set into a wall of 16:9 cabinets: each logo has its own tile and the seams
 * between them are the cabinet joints. The heading takes the first two tiles.
 */

export default function Trusted() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.2 })
  return (
    <section ref={ref} id="clients" aria-labelledby="clients-h" className="pb-24 pt-4 lg:pb-36">
      <div className="wrap">
        <ul className="grid grid-cols-2 border-l border-t border-[var(--line-2)] md:grid-cols-4">
          <li className="col-span-2 flex flex-col justify-between gap-6 border-b border-r border-[var(--line-2)] p-6 md:col-span-2 xl:aspect-[32/9] lg:p-8">
            <h2 id="clients-h" className="v-d1">
              Trusted by
            </h2>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="t-small">Government, broadcast, brands and live events, in the region and worldwide.</p>
              <span className="confirm">Client list to confirm</span>
            </div>
          </li>
          {logos.map((l, i) => (
            <li
              key={l.name}
              className="flex aspect-[16/9] items-center justify-center border-b border-r border-[var(--line-2)] p-6"
            >
              <span className={`rise flex h-full w-full items-center justify-center ${inView ? 'is-in' : ''}`} style={{ ['--d' as string]: `${0.05 * i}s` }}>
                <img
                  src={l.src}
                  alt={l.name}
                  loading="lazy"
                  className="max-w-[62%] object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  style={{ height: l.h }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
