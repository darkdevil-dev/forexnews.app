import { useEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Home } from '@/pages/Home'
import { BlogIndex } from '@/pages/BlogIndex'
import { BlogPost } from '@/pages/BlogPost'
import { Contact } from '@/pages/Contact'
import { LegalPage } from '@/pages/LegalPage'
import { NotFound } from '@/pages/NotFound'
import { LandingPage } from '@/pages/LandingPage'
import { Glossary } from '@/pages/Glossary'
import { LEGAL_DOCS } from '@/content/legal'
import { LANDING_PAGES } from '@/content/landing'

/** Scrolls to a #hash target after navigation, or to the top of the page. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-white">
      <ScrollManager />
      <Header />
      <main className="flex-1 bg-[#f1f2f4] [&:has(>section.relative:first-child)]:bg-white">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blog" element={<BlogIndex />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="forex-glossary" element={<Glossary />} />
          {LANDING_PAGES.map((p) => (
            <Route key={p.slug} path={p.slug} element={<LandingPage slug={p.slug} />} />
          ))}
          {LEGAL_DOCS.map((d) => (
            <Route key={d.slug} path={d.slug} element={<LegalPage slug={d.slug} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
