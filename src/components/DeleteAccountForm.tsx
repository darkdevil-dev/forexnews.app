import { useState, type FormEvent } from 'react'
import { Trash2 } from 'lucide-react'
import { fieldCls, FormMessage, SubmitButton, type FormState } from '@/components/FormBits'
import { submitWeb3Form } from '@/lib/web3forms'
import { SITE } from '@/lib/site'

const SCOPES = [
  { value: 'full', label: 'Full deletion: Google sign-in profile data, push tokens, alert preferences and support emails' },
  { value: 'push_only', label: 'Push notifications only: remove my notification token and alert preferences' },
  { value: 'support_only', label: 'Support only: delete my emails and feedback tickets' },
]

const SCOPE_TEXT: Record<string, string> = {
  full: 'Full deletion: Google sign-in profile data, push tokens, alert preferences and support correspondence',
  push_only: 'Push notifications only: invalidate FCM token and alert preferences',
  support_only: 'Support and communications only: purge email correspondence and feedback tickets',
}

export function DeleteAccountForm() {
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
    if (f.get('confirm') !== 'on') {
      setError('Please tick the confirmation box to authorize the deletion.')
      setState('error')
      return
    }
    setState('loading')
    try {
      await submitWeb3Form({
        subject: 'Google Play Account and Data Deletion Request: Forex News (com.forexnews.app)',
        from_name: 'Forex News Account Deletion Portal',
        name: val('name'),
        email: val('email'),
        google_account_email: val('google_email') || val('email'),
        sign_in_method: 'Google sign-in',
        device_model: val('device_model') || 'Not specified',
        deletion_scope: SCOPE_TEXT[val('scope')] ?? SCOPE_TEXT.full,
        reason: val('reason') || 'No specific reason provided',
        app_package: 'com.forexnews.app',
      })
      setState('success')
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : `Submission failed. Email ${SITE.email} instead.`)
      setState('error')
    }
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="mt-10 rounded-[12px] border border-white/80 bg-white/85 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-10" aria-labelledby="delete-form-title">
      <div className="flex items-center gap-3">
        <span className="arc-gradient grid size-10 place-items-center rounded-xl text-white"><Trash2 size={18} aria-hidden="true" /></span>
        <h2 id="delete-form-title" className="font-sora text-xl font-semibold tracking-[-0.02em] text-[#151723]">Submit a deletion request</h2>
      </div>
      <p className="font-poppins mt-3 text-sm leading-6 text-[#596072]">
        The app uses Google sign-in. Enter the Google account email you sign in with so we can find and verify your data. Verified requests are completed within 30 calendar days.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#25253d]">
          Name
          <input name="name" autoComplete="name" required className={fieldCls} />
        </label>
        <label className="text-sm font-semibold text-[#25253d]">
          Contact email
          <input name="email" type="email" autoComplete="email" required className={fieldCls} />
        </label>
      </div>

      <label className="mt-5 block text-sm font-semibold text-[#25253d]">
        Google account email used to sign in
        <input name="google_email" type="email" autoComplete="email" placeholder="Same as contact email if left blank" className={fieldCls} />
      </label>

      <label className="mt-5 block text-sm font-semibold text-[#25253d]">
        Android device model (optional)
        <input name="device_model" placeholder="For example Pixel 8" className={fieldCls} />
      </label>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-[#25253d]">What should we delete?</legend>
        <div className="mt-2 space-y-2">
          {SCOPES.map((s, i) => (
            <label key={s.value} className="font-poppins flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[10px] border border-gray-200 bg-white p-3 text-sm leading-5 text-[#3b4252]">
              <input type="radio" name="scope" value={s.value} defaultChecked={i === 0} className="mt-0.5 size-4 accent-[#6446d5]" />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block text-sm font-semibold text-[#25253d]">
        Reason (optional)
        <textarea name="reason" rows={3} className={fieldCls} />
      </label>

      <label className="font-poppins mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#3b4252]">
        <input type="checkbox" name="confirm" className="mt-1.5 size-4 accent-[#6446d5]" />
        I confirm that I own this account and I want the selected data permanently deleted.
      </label>

      <SubmitButton state={state}>Request deletion</SubmitButton>
      <FormMessage
        state={state}
        success="Request received. We will verify it and confirm by email once your data is deleted, within 30 calendar days."
        error={error}
      />
    </form>
  )
}
