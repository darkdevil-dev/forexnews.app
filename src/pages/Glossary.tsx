import { Link } from 'react-router-dom'
import { GLOSSARY, termSlug } from '@/content/glossary'
import { Seo, breadcrumbs } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { articleNode, PAGE_UPDATED } from '@/content/landing/dates'

const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term))
const letters = Array.from(new Set(sorted.map((t) => t.term[0].toUpperCase())))

export const GLOSSARY_DESCRIPTION = `Plain English definitions of ${GLOSSARY.length} forex trading terms, from pip, spread and leverage to NFP, CPI, FOMC, hawkish and dovish.`

export function Glossary() {
  const path = '/forex-glossary/'
  return (
    <section className="px-6 pb-20 pt-6 sm:px-10">
      <Seo
        title="Forex Glossary: Trading Terms and Definitions"
        description={GLOSSARY_DESCRIPTION}
        path={path}
        keywords={['forex glossary', 'forex terms', 'forex dictionary', 'what is a pip', 'what is spread', 'forex trading terms']}
        jsonLd={[
          {
            '@type': 'DefinedTermSet',
            name: 'Forex News glossary',
            url: `${SITE.url}${path}`,
            hasDefinedTerm: sorted.map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: t.def, url: `${SITE.url}${path}#${termSlug(t.term)}`, inDefinedTermSet: `${SITE.url}${path}` })),
          },
          articleNode({ title: 'Forex glossary', description: GLOSSARY_DESCRIPTION, url: `${SITE.url}${path}`, site: SITE.url }),
          breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Forex glossary', path }]),
        ]}
      />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-[#89879a]">
          <Link to="/" className="hover:text-[#4f326c]">Home</Link> <span aria-hidden="true">/</span> <span className="text-[#4f326c]">Forex glossary</span>
        </nav>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Forex dictionary</p>
        <h1 className="font-englebert mt-3 text-4xl font-medium leading-[1.05] tracking-tight text-[#151723] sm:text-5xl">Forex Glossary: {GLOSSARY.length} Trading Terms Explained</h1>
        <p className="font-poppins mt-4 text-lg leading-relaxed text-[#596072]">
          Clear, short definitions of the terms you meet on the economic calendar and in your trading platform. The Forex News app includes the same dictionary on your phone.
        </p>
        <p className="mt-3 text-sm font-medium text-[#89879a]">
          Last updated <time dateTime={PAGE_UPDATED}>December 10, 2026</time>
        </p>

        <nav aria-label="Jump to letter" className="mt-8 flex flex-wrap gap-2">
          {letters.map((l) => (
            <a key={l} href={`#letter-${l}`} className="inline-flex size-10 items-center justify-center rounded-full border border-[#151723]/10 bg-white/80 text-sm font-bold text-[#4f326c] hover:border-[#9b8cff]/60">
              {l}
            </a>
          ))}
        </nav>

        <div className="mt-8 rounded-[12px] border border-white/80 bg-white/85 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-10">
          {letters.map((l) => (
            <section key={l} id={`letter-${l}`} aria-label={`Terms starting with ${l}`} className="scroll-mt-28 border-b border-[#151723]/10 pb-6 pt-6 first:pt-0 last:border-0 last:pb-0">
              <h2 className="font-sora text-2xl font-semibold text-[#4f326c]">{l}</h2>
              <dl className="mt-3 space-y-5">
                {sorted
                  .filter((t) => t.term[0].toUpperCase() === l)
                  .map((t) => (
                    <div key={t.term} id={termSlug(t.term)} className="scroll-mt-28">
                      <dt className="font-sora text-lg font-semibold text-[#151723]">{t.term}</dt>
                      <dd className="font-poppins mt-1 text-[15px] leading-7 text-[#596072]">{t.def}</dd>
                    </div>
                  ))}
              </dl>
            </section>
          ))}
        </div>

        <aside className="arc-gradient-x mt-12 rounded-[12px] p-6 text-white sm:p-8" aria-label="Get the app">
          <p className="font-sora text-xl font-semibold tracking-[-0.02em]">Keep the dictionary in your pocket</p>
          <p className="font-poppins mt-2 text-sm leading-6 text-white/85">Forex News has a built-in forex dictionary, a live economic calendar, alerts and calculators for Android.</p>
          <a href={SITE.play} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-white px-6 text-sm font-bold text-[#151723]">
            Get it on Google Play
          </a>
        </aside>

        <nav className="mt-12" aria-label="Keep going">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#89879a]">Keep going</p>
          <ul className="flex flex-wrap gap-2">
            {[
              { label: 'Forex economic calendar', to: '/economic-calendar/' },
              { label: 'Position size calculator', to: '/position-size-calculator/' },
              { label: 'Risk to reward calculator', to: '/risk-reward-calculator/' },
              { label: 'Forex guides', to: '/blog/' },
            ].map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="inline-flex min-h-[44px] items-center rounded-full border border-[#151723]/10 bg-white/70 px-4 text-sm font-semibold text-[#4f326c] hover:border-[#9b8cff]/60">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
