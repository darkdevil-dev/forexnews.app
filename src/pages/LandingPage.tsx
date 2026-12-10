import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { Markdown } from '@/components/Markdown'
import { PositionSizeTool } from '@/components/tools/PositionSizeTool'
import { RiskRewardTool } from '@/components/tools/RiskRewardTool'
import { PipValueTool } from '@/components/tools/PipValueTool'
import { Sessions } from '@/components/Sessions'
import { getLanding } from '@/content/landing'
import { Seo, breadcrumbs } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { articleNode, PAGE_UPDATED } from '@/content/landing/dates'
import { NotFound } from '@/pages/NotFound'

export function LandingPage({ slug }: { slug: string }) {
  const page = getLanding(slug)
  if (!page) return <NotFound />
  const path = `/${page.slug}/`
  const url = `${SITE.url}${path}`

  const main =
    page.slug === 'download-forex-news-app'
      ? { '@type': 'MobileApplication', name: 'Forex News: Economic Calendar', description: page.description, url: url, applicationCategory: 'FinanceApplication', operatingSystem: 'Android 8.0+', downloadUrl: 'https://play.google.com/store/apps/details?id=com.forexnews.app', installUrl: 'https://play.google.com/store/apps/details?id=com.forexnews.app', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, isPartOf: { '@id': `${SITE.url}/#website` } }
      : page.slug === 'about'
      ? { '@type': 'AboutPage', name: page.title, description: page.description, url, isPartOf: { '@id': `${SITE.url}/#website` } }
      : page.tool
        ? { '@type': 'WebApplication', name: page.title, description: page.description, url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, isPartOf: { '@id': `${SITE.url}/#website` } }
        : { '@type': 'WebPage', name: page.title, description: page.description, url, isPartOf: { '@id': `${SITE.url}/#website` } }

  return (
    <section className="px-6 pb-20 pt-6 sm:px-10">
      <Seo
        title={page.seoTitle}
        description={page.description}
        path={path}
        keywords={page.keywords}
        jsonLd={[
          main,
          articleNode({ title: page.title, description: page.description, url, site: SITE.url }),
          { '@type': 'FAQPage', mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          breadcrumbs([{ name: 'Home', path: '/' }, { name: page.title, path }]),
        ]}
      />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-[#89879a]">
          <Link to="/" className="hover:text-[#4f326c]">Home</Link> <span aria-hidden="true">/</span> <span className="text-[#4f326c]">{page.title}</span>
        </nav>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">{page.eyebrow}</p>
        <h1 className="font-englebert mt-3 text-4xl font-medium leading-[1.05] tracking-tight text-[#151723] sm:text-5xl">{page.title}</h1>
        <p className="font-poppins mt-4 text-lg leading-relaxed text-[#596072]">{page.intro}</p>
        <p className="mt-3 text-sm font-medium text-[#89879a]">
          Last updated <time dateTime={PAGE_UPDATED}>December 10, 2026</time>
        </p>

        {page.tool === 'position-size' && <PositionSizeTool />}
        {page.tool === 'risk-reward' && <RiskRewardTool />}
        {page.tool === 'pip-value' && <PipValueTool />}
      </div>

      {page.tool === 'sessions' && (
        <div className="-mx-6 mt-6 sm:-mx-10">
          <Sessions />
        </div>
      )}

      <div className="mx-auto max-w-3xl">
        <div className="mt-10 rounded-[12px] border border-white/80 bg-white/85 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-10">
          <Markdown source={page.body} />
        </div>

        <section className="mt-12" aria-labelledby="faq-title">
          <h2 id="faq-title" className="font-sora text-2xl font-semibold tracking-[-0.02em] text-[#151723]">Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {page.faqs.map((f) => (
              <details key={f.q} className="group rounded-[10px] border border-white/80 bg-white/85 shadow-sm">
                <summary className="font-sora flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-base font-semibold text-[#151723]">
                  {f.q}
                  <ChevronDown size={20} className="shrink-0 text-[#89879a] transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="font-poppins px-5 pb-5 text-[15px] leading-7 text-[#596072]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <aside className="arc-gradient-x mt-12 rounded-[12px] p-6 text-white sm:p-8" aria-label="Get the app">
          <p className="font-sora text-xl font-semibold tracking-[-0.02em]">Follow every release with Forex News</p>
          <p className="font-poppins mt-2 text-sm leading-6 text-white/85">Live economic calendar, release alerts, risk calculators, a trade journal and a market session map for Android.</p>
          <a href={SITE.play} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-white px-6 text-sm font-bold text-[#151723]">
            Get it on Google Play
          </a>
        </aside>

        <nav className="mt-12" aria-label="Keep going">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#89879a]">Keep going</p>
          <ul className="flex flex-wrap gap-2">
            {page.related.map((r) => (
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
