import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Logo } from './Logo'

type IntroRevealProps = {
  onRevealStart: () => void
  onComplete: () => void
}

function getViewport() {
  const width = window.innerWidth
  const height = window.innerHeight
  return {
    width,
    height,
    radius: Math.hypot(width / 2, height / 2) + 32,
  }
}

export function shouldShowIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return window.sessionStorage.getItem('lr-intro-seen') !== 'true'
  } catch {
    return true
  }
}

export function IntroReveal({ onRevealStart, onComplete }: IntroRevealProps) {
  const reduced = useReducedMotion()
  const maskId = `intro-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [viewport, setViewport] = useState(getViewport)
  const revealStarted = useRef(false)
  const completed = useRef(false)

  const startReveal = () => {
    if (revealStarted.current) return
    revealStarted.current = true
    onRevealStart()
  }

  const finish = () => {
    if (completed.current) return
    completed.current = true
    startReveal()
    onComplete()
  }

  useEffect(() => {
    try {
      window.sessionStorage.setItem('lr-intro-seen', 'true')
    } catch {
      // The intro still completes normally when session storage is unavailable.
    }

    const updateViewport = () => setViewport(getViewport())
    const failSafe = window.setTimeout(finish, 5200)
    window.addEventListener('resize', updateViewport)
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(failSafe)
      window.removeEventListener('resize', updateViewport)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [])

  const revealTransition = reduced
    ? { duration: 0 }
    : { delay: 1.65, duration: 1.35, ease: [0.76, 0, 0.24, 1] as const }

  return (
    <div className="intro-reveal" role="dialog" aria-modal="true" aria-label="Portfolio introduction">
      <svg className="intro-curtain" viewBox={`0 0 ${viewport.width} ${viewport.height}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id={`${maskId}-dots`} width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#3387e9" fillOpacity=".2" />
          </pattern>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={viewport.width} height={viewport.height}>
            <rect width={viewport.width} height={viewport.height} fill="white" />
            <motion.circle
              cx={viewport.width / 2}
              cy={viewport.height / 2}
              initial={{ r: 0 }}
              animate={{ r: viewport.radius }}
              transition={revealTransition}
              onAnimationStart={startReveal}
              onAnimationComplete={finish}
              fill="black"
            />
          </mask>
        </defs>
        <rect width={viewport.width} height={viewport.height} fill="var(--bg)" mask={`url(#${maskId})`} />
        <rect width={viewport.width} height={viewport.height} fill={`url(#${maskId}-dots)`} mask={`url(#${maskId})`} />
      </svg>

      <div className="intro-atmosphere" aria-hidden="true" />
      <motion.div
        className="intro-mark"
        initial={{ opacity: 0, scale: 0.76, y: 12 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.76, 1, 1, 1.12], y: [12, 0, 0, -6] }}
        transition={{ duration: 3.2, times: [0, 0.16, 0.68, 1], ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
        aria-hidden="true"
      >
        <span className="intro-logo-glow" />
        <Logo size={88} className="intro-logo" />
        <span className="intro-wordmark">LINCOLN RICHARD</span>
        <span className="intro-caption">SOFTWARE &amp; WEB DEVELOPER</span>
      </motion.div>

      <button type="button" className="intro-skip" onClick={finish} autoFocus>
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
