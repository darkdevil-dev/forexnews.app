import { privacy } from './privacy'
import { terms } from './terms'
import { risk_disclaimer } from './risk-disclaimer'
import { refund_policy } from './refund-policy'
import { delete_account } from './delete-account'

export interface LegalDoc {
  slug: string
  title: string
  description: string
  intro: string
  updated: string
  body: string
}

export const LEGAL_DOCS: LegalDoc[] = [privacy, terms, risk_disclaimer, refund_policy, delete_account]

export const getLegal = (slug: string) => LEGAL_DOCS.find((d) => d.slug === slug)
