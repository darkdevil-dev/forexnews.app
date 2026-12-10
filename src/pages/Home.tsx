import { Hero } from '@/components/Hero'
import { Capabilities } from '@/components/Capabilities'
import { CalculatorPreview } from '@/components/CalculatorPreview'
import { Sessions } from '@/components/Sessions'
import { Reviews } from '@/components/Reviews'
import { Stats } from '@/components/Stats'
import { BlogTeaser } from '@/components/BlogTeaser'
import { ToolsStrip } from '@/components/ToolsStrip'
import { Faq } from '@/components/Faq'
import { FAQS } from '@/content/faqs'
import { Seo } from '@/lib/seo'

export function Home() {
  return (
    <>
      <Seo
        title="Forex News: Live Economic Calendar, Alerts and Trading Tools"
        description="Live forex economic calendar for Android with NFP, CPI and FOMC alerts, price alerts, AI summaries, a trade journal and risk calculators."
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
        <BlogTeaser />
      </div>
      <Faq />
    </>
  )
}
