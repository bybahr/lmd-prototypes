import type { CSSProperties } from 'react'
import { copy } from './copy'

/*
 * Everything on screen except "Made in" exists twice: a drawn version (outlined
 * letters, outlined button) and the real version (solid). The real version sits
 * in a layer clipped below the curtain line, so like the wall it turns real as
 * the line passes.
 */

export type ChromeLayout = {
  W: number
  x0: number
  p: number
  top: number
  cols: number
  rows: number
  lowerStart: number
  gapRatio: number
}

type Variant = 'sketch' | 'solid'

const hash = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0
  h = (h ^ (h >>> 13)) * 1274126177
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

/**
 * Text as it is before the curtain: dim, with some letters and the odd word
 * missing. Hidden characters keep their width, so the layout matches the
 * real text exactly.
 */
function Partial({ text, seed, words = true }: { text: string; seed: number; words?: boolean }) {
  let i = 0
  return (
    <>
      {text.split(/(\s+)/).map((w, wi) => {
        if (/^\s+$/.test(w)) return w
        const dropWord = words && hash(wi, seed + 7) < 0.1
        return (
          <span key={wi}>
            {w.split('').map((ch, ci) => {
              const k = i++
              // the first letter of a word always stays, so words stay recognisable
              const gone = dropWord || (ci > 0 && hash(k, seed) < 0.26)
              return (
                <span key={k} style={gone ? { visibility: 'hidden' } : undefined}>
                  {ch}
                </span>
              )
            })}
          </span>
        )
      })}
    </>
  )
}

const Txt = ({ sk, text, seed, words }: { sk: boolean; text: string; seed: number; words?: boolean }) =>
  sk ? <Partial text={text} seed={seed} words={words} /> : <>{text}</>

const ids = ['products', 'industries', 'projects', 'about', 'support', 'contact']

export default function Chrome({
  variant,
  layout,
  mobile,
  onMenu,
  menuOpen,
}: {
  variant: Variant
  layout: ChromeLayout | null
  mobile: boolean
  onMenu: () => void
  menuOpen: boolean
}) {
  const sk = variant === 'sketch'
  const ink = sk ? 'hv-dim' : ''

  return (
    <>
      {/* header: logo left, navigation right */}
      <header className="absolute inset-x-0 top-0 z-10 flex h-[68px] items-center px-5 md:h-[76px] md:px-[max(28px,5vw)]">
        <a href="#top" className="shrink-0" aria-label="Leyard Middle East, home" tabIndex={sk ? -1 : 0}>
          <img src="/shared/leyardme/logo-color.png" alt={sk ? '' : 'Leyard Middle East'} className="h-[22px] w-auto md:h-[26px]" />
        </a>
        <nav className="ms-auto hidden items-center gap-8 lg:flex" aria-hidden={sk}>
          {copy.nav.map((n, i) => (
            <a key={n} href={`#${ids[i]}`} className={`text-[15px] font-medium transition-colors hover:text-[var(--hv-red)] ${ink}`}>
              <Txt sk={sk} text={n} seed={i + 11} words={false} />
            </a>
          ))}
        </nav>
        <button
          className={`ms-auto grid h-9 w-9 place-items-center rounded-[2px] border lg:hidden ${sk ? 'border-dashed border-[var(--hv-navy)]/60' : 'border-[var(--hv-navy)]/30'}`}
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={onMenu}
          tabIndex={sk ? -1 : 0}
        >
          <span className="relative block h-3 w-4">
            <span className="absolute inset-x-0 top-0 h-px bg-current" />
            <span className="absolute inset-x-0 top-1.5 h-px bg-current" />
            <span className="absolute inset-x-0 top-3 h-px bg-current" />
          </span>
        </button>
      </header>

      {layout && (mobile ? <MobileCopy layout={layout} sk={sk} /> : <DesktopCopy layout={layout} sk={sk} />)}
    </>
  )
}

function Cta({ sk, className = '', style }: { sk: boolean; className?: string; style?: CSSProperties }) {
  return (
    <a
      href="#contact"
      tabIndex={sk ? -1 : 0}
      aria-hidden={sk}
      className={`inline-flex items-center gap-2 rounded-[2px] px-6 py-3.5 text-[16px] font-semibold transition-colors ${
        sk ? 'hv-dim border border-dashed border-[var(--hv-navy)]' : 'border border-transparent bg-[var(--hv-red)] text-white hover:bg-[#93212a]'
      } ${className}`}
      style={style}
    >
      <Txt sk={sk} text={copy.cta} seed={3} words={false} />
    </a>
  )
}

/** The paragraph sits under ARABIA, starting at the left margin and running on under the A. */
function DesktopCopy({ layout, sk }: { layout: ChromeLayout; sk: boolean }) {
  const { x0, p, W, cols, gapRatio } = layout
  const gap = p * gapRatio
  const left = Math.max(24, W * 0.05)
  const dotRight = x0 + (cols - 1) * p - gap
  // The paragraph sits low, just above where the red line rests
  // (14px + step drop, see geometry() in Hero.tsx).
  return (
    <>
      <p
        aria-hidden={sk}
        className={`absolute text-[clamp(18px,min(1.85vw,3.1svh),34px)] leading-[1.28] ${sk ? 'hv-dim' : ''}`}
        style={{ left, bottom: 'calc(14px + clamp(60px, 10svh, 120px) + 26px)', width: Math.min(W * 0.52, 760) }}
      >
        <Txt sk={sk} text={copy.lede} seed={1} />
      </p>
      <Cta sk={sk} className="absolute" style={{ right: W - dotRight, bottom: 'max(40px, 6svh)' }} />
    </>
  )
}

function MobileCopy({ layout, sk }: { layout: ChromeLayout; sk: boolean }) {
  return (
    <div className="absolute inset-x-5" style={{ top: layout.top + layout.rows * layout.p + 24 }} aria-hidden={sk}>
      <p className={`text-[20px] leading-[1.35] ${sk ? 'hv-dim' : ''}`}>
        <Txt sk={sk} text={copy.lede} seed={1} />
      </p>
      <Cta sk={sk} className="mt-6" />
    </div>
  )
}
