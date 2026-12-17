import { lazy, Suspense } from 'react'
import { LazyOnVisible } from '@/components/LazyOnVisible'
import { Hero } from '@/components/Hero'
import { Capabilities } from '@/components/Capabilities'
import { CalculatorPreview } from '@/components/CalculatorPreview'
import { Sessions } from '@/components/Sessions'
import { Reviews } from '@/components/Reviews'
import { Stats } from '@/components/Stats'
import { ToolsStrip } from '@/components/ToolsStrip'
import { Faq } from '@/components/Faq'
import { FAQS } from '@/content/faqs'
import { Seo } from '@/lib/seo'

const BlogTeaser = lazy(() => import('@/components/BlogTeaser').then((m) => ({ default: m.BlogTeaser })))

export function Home() {
  return (
    <>
      <Seo
        title="Forex News App for Android: Economic Calendar and Alerts"
        description="Forex News app for Android: live economic calendar with NFP, CPI and FOMC alerts, price alerts, AI summaries, a trade journal and risk calculators."
        path="/"
        keywords={['forex news', 'economic calendar', 'forex calendar app', 'NFP', 'CPI', 'FOMC', 'price alerts', 'position size calculator']}
        jsonLd={[
          {
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ]}
      />
      <Hero />
      <div className="relative z-10 bg-[#e3e4e4]">
        <Capabilities />
        <CalculatorPreview />
        <Sessions />
        <Reviews />
        <Stats />
        <ToolsStrip />
        <LazyOnVisible>
          <Suspense fallback={<div className="min-h-[420px]" />}>
            <BlogTeaser />
          </Suspense>
        </LazyOnVisible>
      </div>
      <Faq />
    </>
  )
}
