import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Renders children only once the placeholder is near the viewport, so heavy below-the-fold chunks load on demand. */
export function LazyOnVisible({ children, minHeight = 420 }: { children: ReactNode; minHeight?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || show) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [show])

  if (show) return <>{children}</>
  return <div ref={ref} style={{ minHeight }} aria-hidden="true" />
}
