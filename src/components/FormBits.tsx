import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

export const fieldCls =
  'mt-2 w-full rounded-[10px] border border-gray-200 bg-white px-4 py-3 text-[15px] text-gray-800 outline-none transition-colors focus:border-[#9b8cff] focus:ring-2 focus:ring-[#9b8cff]/30'

export type FormState = 'idle' | 'loading' | 'success' | 'error'

export function SubmitButton({ state, children }: { state: FormState; children: string }) {
  return (
    <button
      type="submit"
      disabled={state === 'loading'}
      className="arc-gradient-x mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {state === 'loading' && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
      {state === 'loading' ? 'Sending...' : children}
    </button>
  )
}

export function FormMessage({ state, success, error }: { state: FormState; success: string; error: string }) {
  if (state === 'success') {
    return (
      <p role="status" className="font-poppins mt-4 flex items-start gap-2 rounded-[10px] bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
        <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> {success}
      </p>
    )
  }
  if (state === 'error') {
    return (
      <p role="alert" className="font-poppins mt-4 flex items-start gap-2 rounded-[10px] bg-red-50 p-4 text-sm leading-6 text-red-800">
        <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> {error}
      </p>
    )
  }
  return null
}
