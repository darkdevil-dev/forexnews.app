/** Header/footer wordmark: a rising-chart icon plus the name in a blocky pixel display face. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 sm:gap-2.5 ${className}`}>
      <svg viewBox="0 0 44 36" className="h-7 w-auto shrink-0 sm:h-9" aria-hidden="true">
        <path d="M2 30 L14 14 Q16 12 18 14 L22 19 L36 4" fill="none" stroke="#f8f7f4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.92" />
        <path d="M28 4 H38 V14" fill="none" stroke="#5b7cff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 30 L19 25 L24 30 L19 35 Z" fill="#a78bfa" />
      </svg>
      <span className="font-logo text-[1.45rem] font-bold leading-none tracking-[0.01em] text-[#f8f7f4] sm:text-[2rem]">ForexNews</span>
    </span>
  )
}
