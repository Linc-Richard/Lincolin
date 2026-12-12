import { useEffect, useRef } from 'react'

export function ParticleBackground() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const small = window.matchMedia('(max-width: 768px)')
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0, h = 0, raf = 0, running = false
    let mx = -9999, my = -9999
    // Read the accent colour once, not on every frame.
    let color = '#4f8dfd'
    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#4f8dfd'
    }
    const particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = []

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles.length = 0
      const count = small.matches ? 18 : 42
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.8 + 0.6,
          a: Math.random() * 0.35 + 0.12,
        })
      }
    }

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        // subtle mouse response
        const dx = p.x - mx, dy = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy) || 1
        if (dist < 140) {
          const force = (140 - dist) / 140 * 0.35
          p.vx += (dx / dist) * force * 0.08
          p.vy += (dy / dist) * force * 0.08
        }
        p.x += p.vx; p.y += p.vy
        p.vx *= 0.99; p.vy *= 0.99
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20

        ctx.beginPath()
        ctx.fillStyle = color
        ctx.globalAlpha = p.a
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const ddx = p.x - q.x, ddy = p.y - q.y
          const d = Math.sqrt(ddx * ddx + ddy * ddy)
          if (d < 120) {
            ctx.beginPath()
            ctx.globalAlpha = (1 - d / 120) * 0.12
            ctx.strokeStyle = color
            ctx.lineWidth = 1
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1
      raf = window.requestAnimationFrame(draw)
    }

    const start = () => {
      if (reduce.matches) return
      if (running) return
      if (document.hidden) return
      running = true
      readColor()
      setup()
      raf = window.requestAnimationFrame(draw)
    }
    const stop = () => { running = false; window.cancelAnimationFrame(raf); ctx.clearRect(0, 0, w, h) }
    const handleMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY }
    const handleLeave = () => { mx = -9999; my = -9999 }
    const onChange = () => { stop(); start() }
    // Pause the canvas while the tab is in the background to save mobile battery.
    const onVisibility = () => { if (document.hidden) stop(); else start() }

    start()
    window.addEventListener('resize', setup, { passive: true })
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerleave', handleLeave, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    const themeObserver = new MutationObserver(() => { if (running) readColor() })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    reduce.addEventListener?.('change', onChange)
    return () => {
      stop()
      window.removeEventListener('resize', setup)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerleave', handleLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      themeObserver.disconnect()
      reduce.removeEventListener?.('change', onChange)
    }
  }, [])

  return <canvas ref={ref} className="particle-bg" aria-hidden="true" />
}
