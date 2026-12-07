import { SITE } from '@/lib/site'

const rawKey: unknown = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
const ACCESS_KEY = typeof rawKey === 'string' ? rawKey : ''

export const web3formsReady = ACCESS_KEY.length > 0

interface Web3FormsResponse {
  success?: boolean
  message?: string
}

/** Sends a form to the site owner's inbox through Web3Forms. Throws an Error with a readable message on failure. */
export async function submitWeb3Form(fields: Record<string, string>): Promise<void> {
  if (!web3formsReady) {
    throw new Error(`The form is not configured yet. Please email ${SITE.email} instead.`)
  }
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: ACCESS_KEY, source_url: window.location.href, botcheck: '', ...fields }),
  })
  const result = (await response.json()) as Web3FormsResponse
  if (!response.ok || !result.success) {
    throw new Error(result.message ?? `Submission failed. You can also email ${SITE.email}.`)
  }
}
