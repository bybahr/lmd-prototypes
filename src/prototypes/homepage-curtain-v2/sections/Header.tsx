import { useEffect, useState } from 'react'
import { Arrow } from '../ui'

const nav = [
  ['Products', '#products'],
  ['Industries', '#industries'],
  ['Projects', '#projects'],
  ['About', '#about'],
  ['Support', '#support'],
  ['Contact', '#contact'],
]

/** Slim header that slides in once the hero has gone by. */
export default function Header() {
  const [show, setShow] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => {
      const hero = document.getElementById('hv-hero')
      setShow(!!hero && hero.getBoundingClientRect().bottom < 40)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-[var(--hv-line)] bg-[var(--hv-paper)]/95 transition-transform duration-500 ${show ? 'translate-y-0' : '-translate-y-full'}`}
      aria-hidden={!show}
    >
      <div className="hv-wrap flex h-[60px] items-center gap-8">
        <a href="#top" aria-label="Leyard Middle East, back to top" tabIndex={show ? 0 : -1}>
          <img src="/shared/leyardme/logo-color.png" alt="" className="h-[20px] w-auto" />
        </a>
        <nav className="ms-auto hidden items-center gap-7 lg:flex">
          {nav.map(([n, h]) => (
            <a key={n} href={h} tabIndex={show ? 0 : -1} className="text-[14.5px] font-medium transition-colors hover:text-[var(--hv-red)]">
              {n}
            </a>
          ))}
        </nav>
        <a href="#contact" tabIndex={show ? 0 : -1} className="hv-btn hv-btn-red ms-auto whitespace-nowrap !px-4 !py-2.5 !text-[14px] lg:ms-0">
          Request a quote <Arrow className="hidden sm:block" />
        </a>
        <button className="grid h-9 w-9 place-items-center rounded-[2px] border border-[var(--hv-navy)]/30 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} tabIndex={show ? 0 : -1}>
          <span className="relative block h-3 w-4">
            <span className="absolute inset-x-0 top-0 h-px bg-current" />
            <span className="absolute inset-x-0 top-1.5 h-px bg-current" />
            <span className="absolute inset-x-0 top-3 h-px bg-current" />
          </span>
        </button>
      </div>
      {open && (
        <nav className="hv-wrap border-t border-[var(--hv-line)] pb-5 lg:hidden">
          {nav.map(([n, h]) => (
            <a key={n} href={h} onClick={() => setOpen(false)} className="block border-b border-[var(--hv-line)] py-3.5 text-[15px]">
              {n}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
