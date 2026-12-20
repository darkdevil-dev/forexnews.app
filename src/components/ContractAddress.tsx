import { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { toast } from 'sonner'
import { SITE } from '@/lib/site'

/** Contract address chip with a copy button and an explorer link. */
export function ContractAddress() {
  const [copied, setCopied] = useState(false)
  const explorer = `https://solscan.io/token/${SITE.tokenCa}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.tokenCa)
      setCopied(true)
      toast.success('Contract address copied')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error('Could not copy. Select the address and copy it manually.')
    }
  }

  return (
    <div
      className="mx-auto mb-3 flex w-full max-w-[420px] items-center gap-2 rounded-full border border-[#151723]/10 bg-white/85 py-1.5 pl-3 pr-1.5 shadow-sm backdrop-blur sm:mb-6 lg:mx-0"
      role="group"
      aria-label="Contract address"
    >
      <span className="shrink-0 rounded-full bg-[#151723] px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-white">CA</span>
      <code className="min-w-0 flex-1 select-all break-all text-left font-mono text-[10.5px] leading-tight text-[#25253d] sm:text-xs">{SITE.tokenCa}</code>
      <button
        type="button"
        onClick={() => void copy()}
        aria-label="Copy contract address"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[#4f326c] transition-colors hover:bg-[#9b8cff]/20"
      >
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </button>
      <a
        href={explorer}
        target="_blank"
        rel="nofollow noopener noreferrer"
        aria-label="View contract on Solscan"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[#4f326c] transition-colors hover:bg-[#9b8cff]/20"
      >
        <ExternalLink size={16} aria-hidden="true" />
      </a>
    </div>
  )
}
