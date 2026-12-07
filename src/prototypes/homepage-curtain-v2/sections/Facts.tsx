import { Confirm, useInView } from '../ui'

/*
 * Facts and certifications. The figures are set in LED modules, the way the
 * hero spells SAUDI ARABIA: drawn hollow first, then lit when they scroll in.
 */

// 5x7 module glyphs
const G: Record<string, string[]> = {
  '0': ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'],
  '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  '2': ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  '9': ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
  '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'],
  '.': ['.', '.', '.', '.', '.', '.', '#'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
}

function ModuleFigure({ text, lit, cell }: { text: string; lit: boolean; cell: number }) {
  const gap = Math.max(1, cell * 0.12)
  let x = 0
  const rects: { x: number; y: number; on: boolean; red: boolean; k: number }[] = []
  let k = 0
  for (const ch of text) {
    const g = G[ch]
    if (!g) continue
    g.forEach((row, r) =>
      row.split('').forEach((m, c) => {
        rects.push({ x: (x + c) * cell, y: r * cell, on: m === '#', red: ch === '+' || ch === '.', k: k++ })
      }),
    )
    x += g[0].length + 1
  }
  const W = (x - 1) * cell
  const H = 7 * cell
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block max-w-full" aria-hidden>
      {rects
        .filter((r) => r.on)
        .map((r) => (
          <rect
            key={r.k}
            x={r.x + 0.5}
            y={r.y + 0.5}
            width={cell - gap - 1}
            height={cell - gap - 1}
            fill={lit ? (r.red ? 'var(--hv-red)' : 'var(--hv-navy)') : 'var(--hv-paper)'}
            stroke="var(--hv-navy)"
            strokeOpacity={lit ? 0 : 0.5}
            strokeWidth={1}
            style={{ transition: `fill 0.3s ease ${0.25 + (r.x / W) * 0.7 + (r.y / H) * 0.15}s, stroke-opacity 0.3s ease ${0.25 + (r.x / W) * 0.7}s` }}
          />
        ))}
    </svg>
  )
}

const stats = [
  { fig: '30+', label: 'Years of display experience. Leyard was founded in 1995.' },
  { fig: '0.9', label: 'Millimetres: the finest pixel pitch in the range, up to 4K.' },
  { fig: '2000+', label: 'Patents held across the Leyard group.', confirm: true },
  { fig: '5000+', label: 'People working for the Leyard group worldwide.', confirm: true },
]

const certs = ['ISO 9001', 'ISO 14001', 'ISO 45001', 'CE', 'RoHS']

export default function Facts() {
  const [ref, inView] = useInView<HTMLDivElement>({ margin: '0px 0px -15% 0px' })
  return (
    <section aria-label="Facts and certifications" className="bg-[var(--hv-white)]">
      <div ref={ref} className="hv-wrap py-16 md:py-20">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.fig}>
              <div className="h-[clamp(42px,3.6vw,56px)]">
                <ModuleFigure text={s.fig} lit={inView} cell={typeof window !== 'undefined' && window.innerWidth < 640 ? 6 : 8} />
              </div>
              <p className="hv-small mt-5 max-w-[30ch] text-[var(--hv-mute)]">
                {s.label} {s.confirm && <Confirm />}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-[var(--hv-line)] pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <img src="/homepage-curtain-v2/saudi-made.svg" alt="Saudi Made" className="h-12 w-auto" />
            <p className="hv-small max-w-[34ch] text-[var(--hv-mute)]">
              Registered with the Saudi Made programme. <Confirm />
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-2" aria-label="Certifications">
            {certs.map((c) => (
              <li key={c} className="rounded-[2px] border border-[var(--hv-navy)]/30 px-3 py-2 text-[13px] font-semibold tracking-[0.02em]">
                {c}
              </li>
            ))}
            <li className="ms-1">
              <Confirm>Certifications to confirm</Confirm>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
