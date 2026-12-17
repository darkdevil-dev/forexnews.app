import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ChevronDown, Zap } from 'lucide-react'
import { Markdown, slugify } from '@/components/Markdown'
import { pageTitle } from '@/content/seo-titles'
import { Seo, breadcrumbs } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { getPost, POSTS, readMinutes } from '@/content/blog'
import { NotFound } from '@/pages/NotFound'
import { formatDate, KindBadge } from '@/pages/BlogIndex'

export function BlogPost() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />

  const path = `/blog/${post.slug}/`
  const url = `${SITE.url}${path}`
  const toc = post.body.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3))
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <article className="px-6 pb-20 pt-6 sm:px-10">
      <Seo
        title={pageTitle(post.title, post.seoTitle)}
        description={post.description}
        path={path}
        type="article"
        keywords={post.keywords}
        published={`${post.date}T00:00:00Z`}
        modified={post.updated?.includes('T') ? post.updated : `${post.updated ?? post.date}T00:00:00Z`}
        jsonLd={[
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            url,
            mainEntityOfPage: url,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            articleSection: post.kind,
            keywords: post.keywords.join(', '),
            abstract: post.takeaway,
            inLanguage: 'en',
            image: `${SITE.url}/og-card-v3.png`,
            author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
            publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/icon-512.png` } },
          },
          breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: post.title, path }]),
          {
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ]}
      />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex min-h-[44px] flex-wrap items-center gap-2 text-sm font-semibold text-[#5f5d76]">
          <Link to="/" className="hover:text-[#4f326c]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog/" className="hover:text-[#4f326c]">Blog</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#4f326c]">{post.kind}</span>
        </nav>

        <header className="mt-4">
          <h1 className="font-englebert text-4xl font-medium leading-[1.08] tracking-tight text-[#151723] sm:text-5xl">{post.title}</h1>
          <aside className="mt-5 rounded-[12px] border border-[#9b8cff]/40 bg-[#9b8cff]/10 p-5 sm:p-6" aria-label="Key takeaway">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4f326c]">
              <Zap size={14} aria-hidden="true" /> Key takeaway
            </p>
            <p className="font-poppins mt-2 text-[16px] leading-7 text-[#25253d]">{post.takeaway}</p>
          </aside>
          <p className="font-poppins mt-4 text-lg leading-relaxed text-[#596072]">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2">
              <img src="/icon-192.png" alt="" width={32} height={32} className="size-8 rounded-full" />
              <span className="text-sm font-semibold text-[#151723]">Forex News team</span>
            </span>
            <time dateTime={post.date} className="text-sm text-[#5f5d76]">{formatDate(post.date)}</time>
            {post.updated && post.updated.slice(0, 10) !== post.date && (
              <span className="text-sm text-[#5f5d76]">
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </span>
            )}
            <span className="text-sm text-[#5f5d76]">{readMinutes(post.body)} min read</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <KindBadge kind={post.kind} />
            <span className="rounded-full border border-[#151723]/10 px-3 py-1 text-[11px] font-semibold text-[#596072]">{post.tag}</span>
          </div>
        </header>

        <nav aria-label="Table of contents" className="mt-8 rounded-[12px] border border-white/80 bg-white/70 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5f5d76]">In this guide</p>
          <ol className="mt-3 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-2">
            {toc.map((t, i) => (
              <li key={t}>
                <a href={`#${slugify(t)}`} className="flex min-h-[32px] items-center gap-2 font-medium text-[#4f326c] hover:text-[#6446d5]">
                  <span className="text-[#5f5d76]">{i + 1}.</span>
                  {t}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 rounded-[12px] border border-white/80 bg-white/85 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-10">
          <Markdown source={post.body} />
        </div>

        <section className="mt-12" aria-labelledby="faq-title">
          <h2 id="faq-title" className="font-sora text-2xl font-semibold tracking-[-0.02em] text-[#151723]">Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {post.faqs.map((f) => (
              <details key={f.q} className="group rounded-[10px] border border-white/80 bg-white/85 shadow-sm">
                <summary className="font-sora flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-base font-semibold text-[#151723]">
                  {f.q}
                  <ChevronDown size={20} className="shrink-0 text-[#5f5d76] transition-transform group-open:rotate-180" aria-hidden="true" />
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

        <p className="font-poppins mt-6 text-xs leading-relaxed text-[#5f5d76]">
          This guide is for education only and is not financial advice. Trading leveraged products involves a high risk of loss. Read the <Link to="/risk-disclaimer/" className="underline">Risk Disclaimer</Link>.
        </p>

        <section className="mt-14" aria-labelledby="related-title">
          <h2 id="related-title" className="font-sora text-xl font-semibold tracking-[-0.02em] text-[#151723]">More guides</h2>
          <div className="mt-4 grid gap-3">
            {related.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}/`} className="group flex items-center justify-between gap-4 rounded-[8px] border border-white/80 bg-white/80 p-5 hover:border-[#9b8cff]/60">
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#4f326c]">{p.kind} · {p.tag}</span>
                  <span className="font-sora mt-1 block text-base font-semibold text-[#151723]">{p.title}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-[#4f326c] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
