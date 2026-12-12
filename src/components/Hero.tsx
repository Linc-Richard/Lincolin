import { useEffect, useRef } from 'react'
import type React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, MapPin } from 'lucide-react'
import { usePrefs } from '../config/i18n'
const easeOut = [0.22, 1, 0.36, 1] as const

export function Hero({ ready }: { ready: boolean }) {
  const reduced = useReducedMotion()
  const show = ready && !reduced
  const { t } = usePrefs()
  const lineVariant = { hidden: { opacity: 0, y: 60 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut, delay: 0.15 + i * 0.13 } }) }
  const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut, delay } }) }
  const handleScroll = (href: string) => { const el = document.getElementById(href.replace('#', '')); if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }) }

  return (
    <section id="home" className="hero-section relative min-h-[100svh] flex items-end overflow-hidden pt-[calc(var(--nav-height)+32px)] pb-10 sm:pb-14" aria-label="Introduction">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />
        <div className="absolute inset-0" style={{ background: 'var(--hero-overlay-2)' }} />
        <div className="absolute top-0 right-0 w-[55vw] max-w-[800px] h-full opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)', backgroundSize: '72px 72px', maskImage: 'radial-gradient(ellipse 70% 80% at 60% 40%, black 0%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 60% 40%, black 0%, transparent 100%)' }} />
        <div className="hidden lg:block absolute left-[calc(50%+60px)] top-24 bottom-24 w-px bg-gradient-to-b from-transparent via-[var(--accent)]/20 to-transparent" />
      </div>
      <div className="container-shell relative w-full">
        <div className="hero-grid grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 lg:gap-6 items-end">
          <div className="hero-copy relative z-10 max-w-[980px]">
            <motion.div className="hero-availability flex items-center gap-4 mb-8 sm:mb-10" initial="hidden" animate={ready ? 'visible' : 'hidden'} custom={0} variants={fadeUp}>
              <span className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.22em] uppercase text-[var(--text-muted)]">
                <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60" /><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--accent)]" /></span>
                {t.hero.availability}
              </span>
            </motion.div>
            <h1 className="mb-8 sm:mb-10 font-display font-extrabold uppercase text-[var(--text)] leading-[0.92] tracking-[-0.035em] text-[clamp(2.2rem,8.6vw,6.6rem)]" style={{ margin: 0 }}>
              {t.hero.headline.map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span custom={i} initial="hidden" animate={ready ? 'visible' : 'hidden'} variants={lineVariant} className="block">
                    {i === t.hero.headline.length - 1 ? <span className="accent-gradient-text">{line}</span> : line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p className="max-w-[640px] text-[16px] sm:text-[18px] leading-[1.8] text-[var(--text-muted)] mb-10" initial="hidden" animate={ready ? 'visible' : 'hidden'} custom={0.6} variants={fadeUp}>{t.hero.subheading}</motion.p>
            <motion.div className="flex flex-wrap items-center gap-4 sm:gap-5" initial="hidden" animate={ready ? 'visible' : 'hidden'} custom={0.75} variants={fadeUp}>
              <a href="#projects" onClick={(e) => { e.preventDefault(); handleScroll('#projects') }} className="accent-action group inline-flex items-center gap-3 px-7 py-4 bg-[var(--accent)] text-[var(--accent-ink)] text-[13px] font-bold tracking-[0.16em] uppercase transition-transform duration-300 hover:-translate-y-0.5">
                {t.hero.explore}
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); handleScroll('#contact') }} className="group inline-flex items-center gap-3 px-7 py-4 border border-[var(--border-mid)] text-[var(--text)] text-[13px] font-semibold tracking-[0.16em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300">{t.hero.letsWork}</a>
            </motion.div>
            <motion.div className="mt-12 sm:mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-[var(--text-dim)]" initial="hidden" animate={ready ? 'visible' : 'hidden'} custom={0.95} variants={fadeUp}>
              <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-[var(--accent)]" /><span className="tracking-[0.04em]">{t.hero.locationShort}</span></span>
              <span className="hidden sm:inline-block w-10 h-px bg-[var(--border-mid)]" />
              <span className="tracking-[0.04em]">{t.hero.title}</span>
            </motion.div>
          </div>
          <motion.div className="hero-visual relative flex items-center justify-center lg:justify-end min-h-[280px] sm:min-h-[340px] lg:min-h-[560px] mt-4 lg:mt-0" initial={{ opacity: 0, scale: 0.96 }} animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }} transition={{ duration: 1.1, ease: easeOut, delay: 0.35 }} aria-hidden="true">
            <HeroVisual show={show} />
          </motion.div>
        </div>
      </div>
      <motion.div className="absolute left-1/2 -translate-x-1/2 bottom-4 sm:bottom-6 hidden sm:flex flex-col items-center gap-3 text-[var(--text-dim)]" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 1.2, duration: 0.8 }} aria-hidden="true">
        <span className="text-[10px] tracking-[0.28em] uppercase">{t.hero.scroll}</span>
        <span className="w-px h-10 bg-gradient-to-b from-[var(--accent)]/70 to-transparent" />
      </motion.div>
    </section>
  )
}

function HeroVisual({ show }: { show: boolean }) {
  const reduced = useReducedMotion()
  const frameRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - y) * 8
    const ry = (x - 0.5) * 10
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`)
      el.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`)
      el.style.setProperty('--glow-x', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--glow-y', `${(y * 100).toFixed(1)}%`)
      el.style.setProperty('--lift', '1')
    })
  }

  const onPointerLeave = () => {
    const el = frameRef.current
    if (!el) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
    el.style.setProperty('--glow-x', '50%')
    el.style.setProperty('--glow-y', '38%')
    el.style.setProperty('--lift', '0')
  }

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }, [])

  return (
    <motion.div
      className="hero-portrait-wrap relative w-full max-w-[400px] sm:max-w-[440px] lg:max-w-[470px]"
      animate={show ? { y: [0, -10, 0], rotateZ: [0, -0.25, 0] } : undefined}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="hero-portrait-glow hero-portrait-glow-a" aria-hidden="true" />
      <div className="hero-portrait-glow hero-portrait-glow-b" aria-hidden="true" />
      <div className="hero-portrait-glow hero-portrait-glow-c" aria-hidden="true" />
      <motion.div
        ref={frameRef}
        className="hero-portrait-frame"
        initial={reduced ? false : { opacity: 0, y: 20, scale: 0.97 }}
        animate={show || reduced ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="hero-portrait-stage">
          <div className="hero-portrait-liquid hero-portrait-liquid-a" aria-hidden="true" />
          <div className="hero-portrait-liquid hero-portrait-liquid-b" aria-hidden="true" />
          <img
            src={`${import.meta.env.BASE_URL}images/hero-portrait.jpg`}
            alt="Lincoln Richard portrait"
            className="hero-portrait-img"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            draggable={false}
          />
          <div className="hero-portrait-overlay hero-portrait-overlay-tone" aria-hidden="true" />
          <div className="hero-portrait-overlay hero-portrait-overlay-vignette" aria-hidden="true" />
          <div className="hero-portrait-sheen" aria-hidden="true" />
        </div>
      </motion.div>
      <div className="hero-portrait-caption" aria-hidden="true">
        <span className="hero-portrait-caption-line" />
        <span className="hero-portrait-caption-text">Lincoln Richard</span>
      </div>
    </motion.div>
  )
}
