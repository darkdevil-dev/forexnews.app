import { useLocation } from 'react-router-dom'
import { ALL_BADGES, type FullBadge } from '@/content/badge-list'

function BadgeItem({ badge, home, hidden }: { badge: FullBadge; home: boolean; hidden?: boolean }) {
  return (
    <a
      href={home ? (badge.homeHref ?? badge.href) : badge.href}
      target="_blank"
      rel={badge.rel ?? 'noopener noreferrer'}
      aria-label={badge.label}
      tabIndex={hidden ? -1 : undefined}
      {...badge.attrs}
      className="flex min-h-[46px] shrink-0 items-center justify-center rounded-[7px] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#27203b] shadow-sm transition-transform hover:-translate-y-0.5"
    >
      {badge.img ? (
        <img src={badge.img} alt={badge.label} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="h-[34px] w-auto max-w-[160px] object-contain" />
      ) : (
        <span className="whitespace-nowrap">{badge.label}</span>
      )}
    </a>
  )
}

/** One horizontal row of directory badges that scrolls continuously from right to left. */
export function BadgeMarquee() {
  const home = useLocation().pathname === '/'
  return (
    <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">Featured in</h2>
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      </div>
      <div
        className="badge-marquee relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
        }}
      >
        <div className="badge-track flex w-max gap-4 py-1">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-4" aria-hidden={copy === 1 ? true : undefined}>
              {ALL_BADGES.map((b) => (
                <BadgeItem key={`${copy}-${b.href}`} badge={b} home={home} hidden={copy === 1} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
