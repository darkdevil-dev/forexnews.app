import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '@/lib/site'

const INLINE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g

function renderInline(raw: string): ReactNode[] {
  const text = raw.split('{{EMAIL}}').join(SITE.email)
  const out: ReactNode[] = []
  let last = 0
  let i = 0
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[3]) {
      out.push(<strong key={i++}>{m[3]}</strong>)
    } else {
      const href = m[2]
      const cls = 'font-semibold text-[#4f326c] underline decoration-[#9b8cff]/60 underline-offset-2 hover:text-[#6446d5]'
      if (href.startsWith('/')) {
        out.push(<Link key={i++} to={href} className={cls}>{m[1]}</Link>)
      } else {
        const external = /^https?:/.test(href)
        out.push(
          <a key={i++} href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {m[1]}
          </a>,
        )
      }
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/** Tiny markdown renderer: ##, ###, paragraphs, "- " lists, "1. " lists, bold and links. */
export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/)
  return (
    <div className="prose-forex">
      {blocks.map((block, bi) => {
        const lines = block.split('\n')
        if (block.startsWith('## ')) {
          const t = block.slice(3)
          return <h2 key={bi} id={slugify(t)}>{renderInline(t)}</h2>
        }
        if (block.startsWith('### ')) {
          const t = block.slice(4)
          return <h3 key={bi} id={slugify(t)}>{renderInline(t)}</h3>
        }
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={bi}>
              {lines.map((l, li) => <li key={li}>{renderInline(l.slice(2))}</li>)}
            </ul>
          )
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={bi}>
              {lines.map((l, li) => <li key={li}>{renderInline(l.replace(/^\d+\.\s/, ''))}</li>)}
            </ol>
          )
        }
        if (lines.length > 2 && lines.every((l) => l.startsWith('|'))) {
          const cells = (l: string) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
          const [head, , ...rows] = lines
          return (
            <div key={bi} className="table-wrap">
              <table>
                <thead>
                  <tr>{cells(head).map((c, ci) => <th key={ci}>{renderInline(c)}</th>)}</tr>
                </thead>
                <tbody>
                  {rows.map((r, ri) => (
                    <tr key={ri}>{cells(r).map((c, ci) => <td key={ci}>{renderInline(c)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        if (block.startsWith('> ')) {
          return <blockquote key={bi}>{renderInline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</blockquote>
        }
        return (
          <p key={bi}>
            {lines.map((l, li) => (
              <Fragment key={li}>{li > 0 && ' '}{renderInline(l)}</Fragment>
            ))}
          </p>
        )
      })}
    </div>
  )
}
