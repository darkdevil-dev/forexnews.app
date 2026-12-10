import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BLOG_INDEX_TITLE } from '@/content/seo-titles'
import { Seo, breadcrumbs } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { POSTS, readMinutes } from '@/content/blog'

export const formatDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export function KindBadge({ kind }: { kind: string }) {
  return <span className="rounded-full bg-[#9b8cff]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#4f326c]">{kind}</span>
}

export function BlogIndex() {
  return (
    <section className="px-6 pb-20 pt-6 sm:px-10">
      <Seo
        title={BLOG_INDEX_TITLE}
        description="Practical forex guides on reading the economic calendar, setting NFP and CPI alerts, understanding nonfarm payrolls and CPI, and calculating position size."
        path="/blog/"
        keywords={['forex guides', 'economic calendar guide', 'NFP explained', 'CPI forex', 'forex position size formula']}
        jsonLd={[
          {
            '@type': 'Blog',
            name: 'Forex News Blog',
            url: 'https://forexnews.app/blog/',
            blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `https://forexnews.app/blog/${p.slug}/`, datePublished: p.date })),
          },
          breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }]),
        ]}
      />
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Blog</p>
        <h1 className="font-englebert mt-3 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight text-[#151723] sm:text-6xl">Get more out of every forex release.</h1>
        <p className="font-poppins mt-4 max-w-2xl text-lg leading-relaxed text-[#596072]">
          Practical guides to the economic calendar, alerts and risk, written by the team behind Forex News.
        </p>

        <p className="font-poppins mt-4 max-w-2xl text-sm leading-relaxed text-[#596072]">
          Also published on{' '}
          <a href={SITE.elsewhere.linkedin} target="_blank" rel="noopener" className="font-semibold text-[#4f326c] underline underline-offset-2">
            LinkedIn
          </a>
          ,{' '}
          <a href={SITE.elsewhere.medium} target="_blank" rel="noopener" className="font-semibold text-[#4f326c] underline underline-offset-2">
            Medium
          </a>{' '}
          and{' '}
          <a href={SITE.elsewhere.xPost} target="_blank" rel="noopener" className="font-semibold text-[#4f326c] underline underline-offset-2">
            X
          </a>
          .
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {POSTS.map((p, i) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}/`}
              className={`group flex flex-col rounded-[8px] border border-white/80 bg-white/80 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#9b8cff]/60 hover:shadow-[0_18px_42px_rgba(68,54,139,0.16)] sm:p-8 ${i === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <KindBadge kind={p.kind} />
                <span className="rounded-full border border-[#151723]/10 px-3 py-1 text-[11px] font-semibold text-[#596072]">{p.tag}</span>
                <span className="text-xs font-semibold text-[#89879a]">{p.kind} · {readMinutes(p.body)} min read</span>
              </div>
              <h2 className="font-sora mt-4 text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#151723] sm:text-[1.75rem]">{p.title}</h2>
              <p className="font-poppins mt-3 text-[15px] leading-7 text-[#596072]">{p.description}</p>
              <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-[#4f326c]">
                Read the guide
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
