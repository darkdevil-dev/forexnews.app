export type PostKind = 'How-to' | 'Comparison' | 'Explainer'

export interface Faq {
  q: string
  a: string
}

export interface BlogPost {
  slug: string
  title: string
  /** Optional shorter browser title (60 characters or fewer). */
  seoTitle?: string
  /** Meta description, 140 to 160 characters. */
  description: string
  kind: PostKind
  /** Short topic label shown next to the kind, for example "Economic calendar". */
  tag: string
  /** ISO publish date. */
  date: string
  /** ISO date of the last substantive edit. Update it whenever the body changes. */
  updated?: string
  keywords: string[]
  /** One sentence main answer, shown in the Key takeaway box directly under the headline. */
  takeaway: string
  /** One or two sentence direct answer shown in a highlighted box under the headline. */
  shortAnswer: string
  /** Markdown body. Supports ##, ###, lists, tables, > callouts, bold and links. */
  body: string
  faqs: Faq[]
}

export const wordCount = (s: string) => s.trim().split(/\s+/).length

export const readMinutes = (s: string) => Math.max(1, Math.round(wordCount(s) / 230))
