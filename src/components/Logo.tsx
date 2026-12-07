/** Header/footer wordmark: the fx logo plus the name in a blocky pixel display face. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 sm:gap-2 ${className}`}>
      <img src="/images/logo-white.png" alt="" width={512} height={512} className="size-8 shrink-0 object-contain sm:size-10" />
      <span className="font-logo text-[1.45rem] font-bold leading-none tracking-[0.01em] text-[#f8f7f4] sm:text-[2rem]">ForexNews</span>
    </span>
  )
}
