import { useEffect, useRef } from 'react'

const TAU = 2 * Math.PI

// Small seeded PRNG so the bars look identical on every load.
function mulberry(seed = 7) {
  let t = seed
  return () => {
    t |= 0
    t = (t + 0x6d2b79f5) | 0
    let x = Math.imul(t ^ (t >>> 15), 1 | t)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 0x100000000
  }
}

const wave = (k: number, phase: number, time: number) => Math.sin(TAU * (k * time + phase))

export function StreakCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const rnd = mulberry(7)
    const lerp = (a: number, b: number) => a + (b - a) * rnd()
    const scale = window.matchMedia('(max-width: 640px)').matches ? 0.46 : 1

    const makeBar = (wide: boolean) => ({
      x: rnd(),
      width: wide ? lerp(1, 1.55) : lerp(0.6, 1.1),
      max: lerp(0.18, wide ? 0.8 : 0.9),
      k1: 1 + Math.floor(3 * rnd()),
      k2: 3 + Math.floor(6 * rnd()),
      p1: rnd(),
      p2: rnd(),
      mix: lerp(0.3, 0.7),
    })

    const bars = Array.from({ length: Math.round(260 * scale) }, () => makeBar(false))
    const accent = Array.from({ length: Math.round(110 * scale) }, () => makeBar(true))
    const thin = Array.from({ length: Math.round(420 * scale) }, () => ({
      x: rnd(),
      max: lerp(0.3, 0.95),
      k: 1 + Math.floor(3 * rnd()),
      phase: rnd(),
    }))
    const dots = Array.from({ length: Math.round(80 * scale) }, () => ({
      x: rnd(),
      y: rnd(),
      radius: 6 * Math.pow(rnd(), 2.2) + 1.5,
      lap: 1 + Math.floor(2 * rnd()),
      sway: lerp(4, 16),
      k: 1 + Math.floor(2 * rnd()),
      phase: rnd(),
      alpha: lerp(0.35, 0.9),
      twinkle: 1 + Math.floor(3 * rnd()),
    }))

    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 64
    const sctx = sprite.getContext('2d')
    if (!sctx) return
    const glow = sctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    glow.addColorStop(0, 'rgba(155,140,255,0.95)')
    glow.addColorStop(0.35, 'rgba(155,140,255,0.55)')
    glow.addColorStop(1, 'rgba(155,140,255,0)')
    sctx.fillStyle = glow
    sctx.fillRect(0, 0, 64, 64)

    const size = { w: 1, h: 1 }
    const loop = { id: 0 }
    const start = performance.now()

    const draw = (time: number) => {
      const { w, h } = size
      ctx.clearRect(0, 0, w, h)

      ctx.fillStyle = 'rgba(40,40,70,0.045)'
      for (const b of thin) {
        const height = h * b.max * (0.8 + 0.2 * wave(b.k, b.phase, time))
        ctx.fillRect(Math.round(b.x * w), h - height, 1, height)
      }

      const dark = ctx.createLinearGradient(0, h, 0, 0)
      dark.addColorStop(0, 'rgba(50,50,70,0.52)')
      dark.addColorStop(1, 'rgba(50,50,70,0.12)')
      ctx.fillStyle = dark
      for (const b of bars) {
        const a = 0.5 + 0.5 * (b.mix * wave(b.k1, b.p1, time) + (1 - b.mix) * wave(b.k2, b.p2, time))
        const height = h * b.max * Math.pow(a, 1.7)
        if (height > 2) ctx.fillRect(b.x * w, h - height, b.width, height)
      }

      const purple = ctx.createLinearGradient(0, h, 0, 0)
      purple.addColorStop(0, 'rgba(155,140,255,0.92)')
      purple.addColorStop(1, 'rgba(155,140,255,0.4)')
      ctx.fillStyle = purple
      for (const b of accent) {
        const a = 0.5 + 0.5 * (b.mix * wave(b.k1, b.p1, time) + (1 - b.mix) * wave(b.k2, b.p2, time))
        const height = h * b.max * Math.pow(a, 2.1)
        if (height > 2) ctx.fillRect(b.x * w, h - height, b.width, height)
      }

      const span = h + 40
      for (const d of dots) {
        const y = ((((d.y * span - d.lap * span * time) % span) + span) % span) - 20
        const x = d.x * w + d.sway * wave(d.k, d.phase, time)
        const fade = Math.min(1, Math.min(y + 20, h - y + 20) / 60)
        ctx.globalAlpha = d.alpha * (0.75 + 0.25 * wave(d.twinkle, d.phase, time)) * Math.max(0, fade) * (0.45 + (y / h) * 0.55)
        ctx.drawImage(sprite, x - 2 * d.radius, y - 2 * d.radius, 4 * d.radius, 4 * d.radius)
      }
      ctx.globalAlpha = 1

      const pulse = 0.85 + 0.15 * wave(2, 0.1, time)
      ctx.save()
      ctx.translate(w / 2, h)
      ctx.scale(1, 0.085)
      const floor = ctx.createRadialGradient(0, 0, 0, 0, 0, 0.5 * w)
      floor.addColorStop(0, `rgba(155,140,255,${0.9 * pulse})`)
      floor.addColorStop(0.45, `rgba(155,140,255,${0.42 * pulse})`)
      floor.addColorStop(1, 'rgba(155,140,255,0)')
      ctx.fillStyle = floor
      ctx.fillRect(-w / 2, -w, w, 2 * w)
      ctx.restore()
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size.w = Math.max(1, rect.width)
      size.h = Math.max(1, rect.height)
      canvas.width = Math.round(size.w * dpr)
      canvas.height = Math.round(size.h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(0)
    }

    // Draw at a lower frame rate on small screens and pause while the hero is off screen to keep the main thread free.
    const gap = window.innerWidth < 768 ? 45 : 0
    const state = { last: 0, visible: true }
    const tick = (now: number) => {
      loop.id = requestAnimationFrame(tick)
      if (!state.visible || now - state.last < gap) return
      state.last = now
      draw((((now - start) / 1000) % 10) / 10)
    }
    const io = new IntersectionObserver((entries) => {
      state.visible = entries.some((e) => e.isIntersecting)
    })
    io.observe(canvas)

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) loop.id = requestAnimationFrame(tick)

    return () => {
      io.disconnect()
      cancelAnimationFrame(loop.id)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={ref} className={className} />
}
