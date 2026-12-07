import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { SITE } from '@/lib/site'
import { Logo } from '@/components/Logo'

const XIcon = ({ className = 'w-[18px] h-[18px]' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const NAV = [
  { label: 'Features', to: '/#features' },
  { label: 'Sessions', to: '/#sessions' },
  { label: 'Blog', to: '/blog/' },
  { label: 'Contact', to: '/contact/' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-50 w-full px-4 pb-7 pt-8 sm:pb-7 sm:pt-9">
      <div
        className="header-pattern pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 rounded-lg sm:top-9"
        style={{
          width: 'min(1280px, 100% - 3rem)',
          bottom: open ? 'calc(1.75rem - 300px)' : '1.75rem',
        }}
        aria-hidden="true"
      />
      <div
        className="relative mx-auto flex w-full flex-col items-stretch rounded-lg bg-[#181c21]/50 px-6 backdrop-blur-[14px] backdrop-saturate-[120%]"
        style={{ width: 'min(1280px, 100% - 3rem)', minHeight: 64 }}
      >
        <div className="flex min-h-[58px] w-full items-center justify-between">
          <Link to="/" aria-label="Forex News home">
            <Logo />
          </Link>

          <nav className="ml-auto hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            <a
              href={SITE.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Forex News builder on X"
              title="Follow on X"
              className="flex h-8 w-8 items-center justify-center text-white transition-colors hover:text-white/80"
            >
              <XIcon />
            </a>
            {NAV.map((n) => (
              <Link key={n.label} to={n.to} className="text-[15px] font-semibold text-white/90 transition-colors hover:text-white">
                {n.label}
              </Link>
            ))}
            <a
              href={SITE.play}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 rounded-full bg-[#9b8cff] px-6 py-2.5 text-[15px] font-bold text-black shadow-[0_0_15px_rgba(155,140,255,0.3)] transition-transform hover:scale-105 hover:bg-[#a699ff]"
            >
              Get the App
            </a>
          </nav>

          <button
            type="button"
            className="relative ml-auto flex h-[42px] w-[42px] items-center justify-center p-2 text-white md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <div className="flex w-full flex-col gap-1 border-t border-white/10 pb-4 pt-3 md:hidden">
            {NAV.map((n) => (
              <Link key={n.label} to={n.to} onClick={() => setOpen(false)} className="flex min-h-[44px] items-center text-[15px] font-semibold text-white/90">
                {n.label}
              </Link>
            ))}
            <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-white/90">
              <XIcon className="h-4 w-4" /> Follow on X
            </a>
            <a
              href={SITE.play}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-[#9b8cff] px-6 py-3 text-center text-[15px] font-bold text-black"
            >
              Get the App
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
