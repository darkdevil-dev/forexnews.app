import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { POSTS, readMinutes } from '@/content/blog'

export function BlogTeaser() {
  return (
    <section className="relative z-10 w-full px-6 py-16 sm:px-10 lg:py-24" aria-labelledby="blog-teaser-title">
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="flex flex-col items-center text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">From the blog</p>
          <h2 id="blog-teaser-title" className="font-englebert text-4xl font-medium leading-[1.02] tracking-tight text-[#151723] sm:text-5xl lg:text-6xl">
            Learn to trade the calendar.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}/`}
              className="group flex flex-col rounded-[8px] border border-white/80 bg-white/80 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#9b8cff]/60 hover:shadow-[0_18px_42px_rgba(68,54,139,0.16)]"
            >
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4f326c]">{p.kind} · {p.tag}</span>
              <h3 className="font-sora mt-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-[#151723]">{p.title}</h3>
              <p className="font-poppins mt-2 text-sm leading-6 text-[#596072]">{p.description}</p>
              <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-[#4f326c]">
                {readMinutes(p.body)} min read
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link to="/blog/" className="inline-flex min-h-[44px] items-center rounded-full border border-[#151723]/15 bg-white px-6 text-sm font-semibold text-[#151723] hover:border-[#9b8cff]">
            View all guides
          </Link>
        </div>
      </div>
    </section>
  )
}
