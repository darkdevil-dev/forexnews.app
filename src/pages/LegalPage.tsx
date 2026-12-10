import { Link } from 'react-router-dom'
import { Markdown } from '@/components/Markdown'
import { LEGAL_SEO_TITLES } from '@/content/seo-titles'
import { Seo, breadcrumbs } from '@/lib/seo'
import { getLegal, LEGAL_DOCS } from '@/content/legal'
import { NotFound } from '@/pages/NotFound'
import { DeleteAccountForm } from '@/components/DeleteAccountForm'

export function LegalPage({ slug }: { slug: string }) {
  const doc = getLegal(slug)
  if (!doc) return <NotFound />
  const path = `/${doc.slug}/`

  return (
    <section className="px-6 pb-20 pt-6 sm:px-10">
      <Seo
        title={LEGAL_SEO_TITLES[doc.slug] ?? `${doc.title} | Forex News`}
        description={doc.description}
        path={path}
        jsonLd={[
          { '@type': 'WebPage', name: doc.title, description: doc.description, url: `https://forexnews.app${path}`, isPartOf: { '@id': 'https://forexnews.app/#website' } },
          breadcrumbs([{ name: 'Home', path: '/' }, { name: doc.title, path }]),
        ]}
      />
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Legal</p>
        <h1 className="font-englebert mt-3 text-4xl font-medium leading-[1.05] tracking-tight text-[#151723] sm:text-5xl">{doc.title}</h1>
        <p className="font-poppins mt-4 text-lg leading-relaxed text-[#596072]">{doc.intro}</p>
        {doc.updated && <p className="mt-3 text-sm font-medium text-[#89879a]">Last updated {doc.updated}</p>}

        <div className="mt-10 rounded-[12px] border border-white/80 bg-white/85 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-10">
          <Markdown source={doc.body} />
        </div>

        {doc.slug === 'delete-account' && <DeleteAccountForm />}

        <nav className="mt-10" aria-label="Other legal pages">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#89879a]">More legal information</p>
          <ul className="flex flex-wrap gap-2">
            {LEGAL_DOCS.filter((d) => d.slug !== doc.slug).map((d) => (
              <li key={d.slug}>
                <Link to={`/${d.slug}/`} className="inline-flex min-h-[44px] items-center rounded-full border border-[#151723]/10 bg-white/70 px-4 text-sm font-semibold text-[#4f326c] hover:border-[#9b8cff]/60">
                  {d.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact/" className="inline-flex min-h-[44px] items-center rounded-full border border-[#151723]/10 bg-white/70 px-4 text-sm font-semibold text-[#4f326c] hover:border-[#9b8cff]/60">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  )
}
