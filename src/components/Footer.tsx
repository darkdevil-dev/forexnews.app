import { Link } from 'react-router-dom'
import { SITE } from '@/lib/site'
import { Logo } from '@/components/Logo'
import { BadgeMarquee } from '@/components/BadgeMarquee'

const linkCls = 'text-[13px] text-white/55 transition-colors hover:text-white/90'
const headCls = 'mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35'

const XIcon = ({ className = 'h-[18px] w-[18px]' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const LEGAL = [
  { label: 'Privacy Policy', to: '/privacy/' },
  { label: 'Terms of Service', to: '/terms/' },
  { label: 'Risk Disclaimer', to: '/risk-disclaimer/' },
  { label: 'Refund Policy', to: '/refund-policy/' },
  { label: 'Delete account and data', to: '/delete-account/' },
]

export function Footer() {
  return (
    <footer className="footer-pattern relative mt-auto w-full overflow-hidden border-t border-white/[0.08]">
      <div className="relative pt-10 sm:pt-12">
        <BadgeMarquee />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-9 md:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,0.6fr))] md:items-start md:gap-8">
          <div className="col-span-2 flex flex-col items-center md:col-span-1 md:items-start">
            <div className="flex flex-col items-center gap-2 md:items-start">
              <Link to="/" aria-label="Forex News home">
                <Logo />
              </Link>
              <p className="mt-2 text-center text-xs leading-relaxed text-white/45 md:text-left">{SITE.tagline}</p>
              <a href={`mailto:${SITE.email}`} className={`${linkCls} mt-1`}>
                {SITE.email}
              </a>
              <p className="mt-1 text-center text-xs leading-relaxed text-white/35">© 2026 {SITE.name}. All rights reserved.</p>
              <a
                href={SITE.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on X"
                className="mt-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <XIcon />
              </a>
            </div>
          </div>

          <nav className="flex flex-col text-center md:text-left" aria-label="Company">
            <p className={headCls}>Company</p>
            <ul className="space-y-2.5">
              <li><Link className={linkCls} to="/about/">About</Link></li>
              <li><Link className={linkCls} to="/download-forex-news-app/">Download the app</Link></li>
              <li><Link className={linkCls} to="/blog/">Blog</Link></li>
              <li><Link className={linkCls} to="/contact/">Contact</Link></li>
              <li><Link className={linkCls} to="/forex-faq/">Forex FAQ</Link></li>
              <li>
                <a className={linkCls} href={SITE.elsewhere.linkedin} target="_blank" rel="noopener">
                  LinkedIn article
                </a>
              </li>
              <li>
                <a className={linkCls} href={SITE.elsewhere.medium} target="_blank" rel="noopener">
                  Medium
                </a>
              </li>
            </ul>
          </nav>

          <nav className="flex flex-col text-center md:text-left" aria-label="Tools">
            <p className={headCls}>Tools</p>
            <ul className="space-y-2.5">
              <li><Link className={linkCls} to="/economic-calendar/">Economic calendar</Link></li>
              <li><Link className={linkCls} to="/position-size-calculator/">Position size calculator</Link></li>
              <li><Link className={linkCls} to="/risk-reward-calculator/">Risk to reward calculator</Link></li>
              <li><Link className={linkCls} to="/pip-value-calculator/">Pip value calculator</Link></li>
              <li><Link className={linkCls} to="/forex-market-hours/">Forex market hours</Link></li>
              <li><Link className={linkCls} to="/forex-glossary/">Forex glossary</Link></li>
              <li>
                <a className={linkCls} href={SITE.play} target="_blank" rel="noopener noreferrer">
                  Google Play
                </a>
              </li>
            </ul>
          </nav>

          <nav className="col-span-2 flex flex-col text-center md:col-span-1 md:text-left" aria-label="Legal">
            <p className={headCls}>Legal</p>
            <ul className="space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l.to}><Link className={linkCls} to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 text-center text-[11px] leading-relaxed text-white/30">
          Forex News provides information and analysis for education only. It is not financial advice. Trading carries risk.
        </p>
      </div>
    </footer>
  )
}
