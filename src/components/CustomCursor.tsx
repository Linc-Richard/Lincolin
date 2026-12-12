import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduce.matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = window.innerWidth / 2, my = window.innerHeight / 2
    let rx = mx, ry = my
    let raf = 0
    let visible = false

    const show = () => { if (visible) return; visible = true; dot.style.opacity = '1'; ring.style.opacity = '1' }
    const hide = () => { visible = false; dot.style.opacity = '0'; ring.style.opacity = '0' }

    const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; show(); dot.style.transform = `translate(${mx}px, ${my}px)` }
    const onDown = () => { ring.classList.add('is-down'); dot.classList.add('is-down') }
    const onUp = () => { ring.classList.remove('is-down'); dot.classList.remove('is-down') }
    const onOver = (e: Event) => {
      const t = e.target as HTMLElement | null
      const clickable = t?.closest('a,button,[role="button"],input,textarea,select,.magnetic')
      ring.classList.toggle('is-link', Boolean(clickable))
      dot.classList.toggle('is-link', Boolean(clickable))
    }

    const onMoveMagnetic = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.magnetic, .accent-action, .nav-cta')
      document.querySelectorAll<HTMLElement>('[data-mag-shift]').forEach((el) => {
        if (el === target) return
        el.style.transform = ''
        el.removeAttribute('data-mag-shift')
      })
      if (!target) return
      const r = target.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const dist = Math.hypot(dx, dy)
      if (dist < 120) {
        target.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`
        target.setAttribute('data-mag-shift', '1')
      }
    }
    const resetMagnetic = () => {
      document.querySelectorAll<HTMLElement>('[data-mag-shift]').forEach((el) => { el.style.transform = ''; el.removeAttribute('data-mag-shift') })
    }

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      ring.style.transform = `translate(${rx}px, ${ry}px)`
      raf = window.requestAnimationFrame(loop)
    }

    document.documentElement.classList.add('has-custom-cursor')
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointermove', onMoveMagnetic, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('pointerleave', hide)
    window.addEventListener('pointerleave', resetMagnetic)
    raf = window.requestAnimationFrame(loop)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      resetMagnetic()
      window.cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointermove', onMoveMagnetic)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('pointerleave', hide)
      window.removeEventListener('pointerleave', resetMagnetic)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
