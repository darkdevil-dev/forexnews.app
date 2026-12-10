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
  { label: 'Calendar', to: '/economic-calendar/' },
  { label: 'Calculator', to: '/position-size-calculator/' },
  { label: 'Blog', to: '/blog/' },
  { label: 'Contact', to: '/contact/' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="pointer-events-none sticky top-[-0.5rem] z-50 w-full px-4 pb-5 pt-5 sm:top-[-1.5rem] sm:pb-7 sm:pt-9">
      {/* The patterned band is the outer box, so it grows with the mobile menu instead of overlapping the page. */}
      <div className="header-pattern pointer-events-auto relative mx-auto overflow-hidden rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.22)]" style={{ width: 'min(1280px, 100%)' }}>
        <div className="rounded-lg bg-[#181c21]/50 px-4 backdrop-blur-[14px] backdrop-saturate-[120%] sm:px-6">
          <div className="flex min-h-[60px] w-full items-center justify-between gap-3 sm:min-h-[64px]">
            <Link to="/" aria-label="Forex News home" onClick={() => setOpen(false)} className="min-w-0">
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
              className="relative -mr-2 flex h-[44px] w-[44px] shrink-0 items-center justify-center text-white md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
            </button>
          </div>

          {open && (
            <div className="flex w-full flex-col gap-1 border-t border-white/10 pb-5 pt-3 md:hidden">
              {NAV.map((n) => (
                <Link key={n.label} to={n.to} onClick={() => setOpen(false)} className="flex min-h-[48px] items-center text-[16px] font-semibold text-white">
                  {n.label}
                </Link>
              ))}
              <a
                href={SITE.x}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center gap-2 text-[16px] font-semibold text-white"
              >
                <XIcon className="h-4 w-4" /> Follow on X
              </a>
              <a
                href={SITE.play}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-[52px] items-center justify-center rounded-full bg-[#9b8cff] px-6 text-[16px] font-bold text-black"
              >
                Get the App
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
