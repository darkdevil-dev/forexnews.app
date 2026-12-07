import { Link } from 'react-router-dom'
import { Seo } from '@/lib/seo'

export function NotFound() {
  return (
    <section className="px-6 pb-24 pt-10 text-center sm:px-10">
      <Seo title="Page not found | Forex News" description="This page could not be found. Return to the Forex News home page or read the blog." path="/404/" noindex />
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Error 404</p>
      <h1 className="font-englebert mt-3 text-5xl font-medium text-[#151723]">Page not found</h1>
      <p className="font-poppins mx-auto mt-4 max-w-md text-[#596072]">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="arc-gradient-x rounded-full px-6 py-3 text-sm font-semibold text-white">Go home</Link>
        <Link to="/blog/" className="rounded-full border border-[#151723]/15 bg-white px-6 py-3 text-sm font-semibold text-[#151723]">Read the blog</Link>
      </div>
    </section>
  )
}
