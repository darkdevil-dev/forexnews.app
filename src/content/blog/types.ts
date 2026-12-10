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
  /** ISO date. */
  date: string
  keywords: string[]
  /** One or two sentence direct answer shown in a highlighted box under the headline. */
  shortAnswer: string
  /** Markdown body. Supports ##, ###, lists, tables, > callouts, bold and links. */
  body: string
  faqs: Faq[]
}

export const wordCount = (s: string) => s.trim().split(/\s+/).length

export const readMinutes = (s: string) => Math.max(1, Math.round(wordCount(s) / 230))
