import { Hero } from '@/components/Hero'
import { Capabilities } from '@/components/Capabilities'
import { CalculatorPreview } from '@/components/CalculatorPreview'
import { Sessions } from '@/components/Sessions'
import { Reviews } from '@/components/Reviews'
import { Stats } from '@/components/Stats'
import { BlogTeaser } from '@/components/BlogTeaser'
import { Faq, FAQS } from '@/components/Faq'
import { Seo } from '@/lib/seo'

export function Home() {
  return (
    <>
      <Seo
        title="Forex News: Live Economic Calendar, Alerts and Trading Tools"
        description="Follow NFP, CPI and central bank decisions with a live forex economic calendar, price alerts, AI trade verdicts, a trade journal and risk calculators for Android."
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
        <BlogTeaser />
      </div>
      <Faq />
    </>
  )
}
