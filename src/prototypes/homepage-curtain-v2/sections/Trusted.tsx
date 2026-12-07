import { logos } from '../data'
import { Confirm, useInView } from '../ui'

/*
 * Trusted by. The logos are set as a wall of modules with a ragged edge,
 * like the hero's: one module is red, one is left empty, and the heading
 * sits where the wall stops.
 */

type Cell = { kind: 'logo'; i: number } | { kind: 'red' } | { kind: 'empty' } | { kind: 'gap' }

// 6 x 3 on wide screens
const WIDE: Cell[] = [
  { kind: 'gap' }, ...[0, 1, 2, 3, 4].map((i) => ({ kind: 'logo', i }) as Cell),
  ...[5, 6, 7, 8, 9].map((i) => ({ kind: 'logo', i }) as Cell), { kind: 'empty' },
  { kind: 'logo', i: 10 }, { kind: 'red' },
]

export default function Trusted() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const cell = (c: Cell, k: number, mobile = false) => {
    const d = { transitionDelay: `${k * 0.05}s` }
    const base = `transition-[opacity,transform] duration-700 ${inView ? 'opacity-100' : 'opacity-0 translate-y-3'}`
    if (c.kind === 'gap') return <div key={k} className={mobile ? 'hidden' : ''} aria-hidden />
    if (c.kind === 'red') return <div key={k} style={d} className={`${base} aspect-[3/2] bg-[var(--hv-red)]`} aria-hidden />
    if (c.kind === 'empty') return <div key={k} style={d} className={`${base} aspect-[3/2] border border-[var(--hv-navy)]/20`} aria-hidden />
    const l = logos[c.i]
    return (
      <div key={k} style={d} className={`${base} group grid aspect-[3/2] place-items-center bg-white`}>
        <img
          src={`/homepage-curtain-v2/logos/${l.file}`}
          alt={l.name}
          style={{ height: l.h * (mobile ? 0.75 : 1) }}
          className="w-auto max-w-[70%] object-contain opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <section className="bg-[var(--hv-paper)] py-28 md:py-36" aria-labelledby="trust-h">
      <div ref={ref} className="hv-wrap">
        {/* wide: the heading sits in the wall's missing corner */}
        <div className="relative hidden grid-cols-6 gap-[6px] lg:grid">
          {WIDE.map((c, k) => cell(c, k))}
          <div className="col-span-4 flex flex-col justify-end pl-8 pt-6">
            <h2 id="trust-h" className="hv-display hv-t-l">
              Trusted by
            </h2>
            <p className="hv-small mt-3 max-w-[56ch] text-[var(--hv-mute)]">
              Organisations that run on Leyard group displays, from stadiums to control rooms. <Confirm>Client list to confirm</Confirm>
            </p>
          </div>
        </div>

        {/* narrow */}
        <div className="lg:hidden">
          <h2 className="hv-display hv-t-l">Trusted by</h2>
          <p className="hv-small mt-3 text-[var(--hv-mute)]">
            Organisations that run on Leyard group displays. <Confirm>Client list to confirm</Confirm>
          </p>
          <div className="mt-8 grid grid-cols-3 gap-[5px]">
            {[...logos.map((_, i) => ({ kind: 'logo', i }) as Cell), { kind: 'red' } as Cell].map((c, k) => cell(c, k, true))}
          </div>
        </div>
      </div>
    </section>
  )
}
