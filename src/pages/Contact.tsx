import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ExternalLink } from 'lucide-react'
import { Seo, breadcrumbs } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { submitWeb3Form } from '@/lib/web3forms'
import { fieldCls, FormMessage, SubmitButton, type FormState } from '@/components/FormBits'

const TOPICS = [
  'General Question',
  'App Bug or Issue',
  'Economic Calendar Data Inquiry',
  'Calculator Feature Request',
  'Alert or Notification Issue',
  'Privacy and Data Deletion Inquiry',
  'Partnership or Directory Listing',
  'Other',
]

export function Contact() {
  const [state, setState] = useState<FormState>('idle')
  const [error, setError] = useState('')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    const val = (k: string) => {
      const v = f.get(k)
      return typeof v === 'string' ? v.trim() : ''
    }
    const topic = val('topic')
    setState('loading')
    try {
      await submitWeb3Form({
        subject: `[Forex News] ${val('subject') || topic}`,
        from_name: 'Forex News Contact Form',
        name: val('name'),
        email: val('email'),
        topic,
        message: val('message'),
      })
      setState('success')
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : `Something went wrong. Email ${SITE.email} instead.`)
      setState('error')
    }
  }

  return (
    <section className="px-6 pb-20 pt-6 sm:px-10">
      <Seo
        title="Contact Forex News | Support, Feedback and Partnerships"
        description="Contact the Forex News team for help with the Android app, economic calendar data, alerts, privacy requests, feedback or directory partnerships."
        path="/contact/"
        jsonLd={[
          { '@type': 'ContactPage', name: 'Contact Forex News', url: 'https://forexnews.app/contact/', isPartOf: { '@id': 'https://forexnews.app/#website' } },
          breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact/' }]),
        ]}
      />
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Support</p>
        <h1 className="font-englebert mt-3 text-4xl font-medium leading-[1.05] tracking-tight text-[#151723] sm:text-6xl">Contact Forex News</h1>
        <p className="font-poppins mt-4 max-w-2xl text-lg leading-relaxed text-[#596072]">
          Get help with the Android app, economic calendar, alerts or trading tools.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]">
          <form onSubmit={(e) => void onSubmit(e)} className="rounded-[12px] border border-white/80 bg-white/85 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold text-[#25253d]">
                Name
                <input name="name" autoComplete="name" required className={fieldCls} />
              </label>
              <label className="text-sm font-semibold text-[#25253d]">
                Email
                <input name="email" type="email" autoComplete="email" required className={fieldCls} />
              </label>
            </div>
            <label className="mt-5 block text-sm font-semibold text-[#25253d]">
              Topic
              <select name="topic" className={fieldCls} defaultValue={TOPICS[0]}>
                {TOPICS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="mt-5 block text-sm font-semibold text-[#25253d]">
              Subject (optional)
              <input name="subject" className={fieldCls} />
            </label>
            <label className="mt-5 block text-sm font-semibold text-[#25253d]">
              Message
              <textarea name="message" rows={6} required className={fieldCls} />
            </label>
            <SubmitButton state={state}>Send request</SubmitButton>
            <FormMessage state={state} success="Thank you. Your message was sent and we will reply by email as soon as we can." error={error} />
          </form>

          <aside className="space-y-4">
            <div className="rounded-[12px] border border-white/80 bg-white/85 p-6">
              <span className="arc-gradient grid size-10 place-items-center rounded-xl text-white"><Mail size={18} aria-hidden="true" /></span>
              <h2 className="font-sora mt-4 text-base font-semibold text-[#151723]">Email</h2>
              <a href={`mailto:${SITE.email}`} className="font-poppins mt-1 block break-all text-sm font-medium text-[#4f326c] underline">{SITE.email}</a>
              <p className="font-poppins mt-2 text-sm leading-6 text-[#596072]">We read every message and reply as soon as we can.</p>
            </div>
            <div className="rounded-[12px] border border-white/80 bg-white/85 p-6">
              <h2 className="font-sora text-base font-semibold text-[#151723]">Follow on X</h2>
              <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="font-poppins mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#4f326c] underline">
                @BuildByAman <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="rounded-[12px] border border-white/80 bg-white/85 p-6">
              <h2 className="font-sora text-base font-semibold text-[#151723]">Privacy requests</h2>
              <p className="font-poppins mt-2 text-sm leading-6 text-[#596072]">
                To delete data linked to the app, see <Link className="font-medium text-[#4f326c] underline" to="/delete-account/">Delete account and data</Link>.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
