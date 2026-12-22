import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const NAV_LINKS = [
  { label: 'Proyek', href: '#proyek' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Pendidikan', href: '#pendidikan' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070b10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-cyan-300"
        >
          <span
            translate="no"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 font-mono text-xs font-semibold text-cyan-300"
          >
            HS
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#kontak"
            className="hidden min-h-[40px] items-center rounded-lg bg-cyan-400 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-300 sm:inline-flex"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/80 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="border-t border-slate-800/80 bg-[#0b1018] px-5 py-4 [overscroll-behavior:contain] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/70 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-cyan-400 px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              Hubungi Saya
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
