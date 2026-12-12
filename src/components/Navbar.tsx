import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { usePrefs } from '../config/i18n'
import { ThemeToggle } from './ThemeToggle'
import { LanguageSwitcher } from './LanguageSwitcher'

const navIds = ['home', 'about', 'tech', 'projects', 'process', 'services', 'contact']

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [hovered, setHovered] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0, top: 0, height: 0, ready: false })
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const navRef = useRef<HTMLDivElement | null>(null)
  const reduced = useReducedMotion()
  const { t, theme, lang } = usePrefs()

  const navItems = [
    { label: t.nav.home, href: '#home', id: 'home' },
    { label: t.nav.about, href: '#about', id: 'about' },
    { label: t.nav.skills, href: '#tech', id: 'tech' },
    { label: t.nav.projects, href: '#projects', id: 'projects' },
    { label: t.nav.experience, href: '#process', id: 'process' },
    { label: t.nav.services, href: '#services', id: 'services' },
    { label: t.nav.contact, href: '#contact', id: 'contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    navIds.forEach((id) => {
      const el = document.getElementById(id); if (!el) return
      const obs = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(id) }) }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 })
      obs.observe(el); observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => { if (!open) return; const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey) }, [open])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])

  const current = hovered ?? active

  useEffect(() => {
    const update = () => {
      const container = navRef.current
      const el = itemRefs.current[current]
      if (!container || !el) return
      const c = container.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) return
      setPill({ left: r.left - c.left, width: r.width, top: r.top - c.top, height: r.height, ready: true })
    }
    update()
    const raf = window.requestAnimationFrame(update)
    const t = window.setTimeout(update, 80)
    const t2 = window.setTimeout(update, 250)
    window.addEventListener('resize', update)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => update()) : null
    if (ro && navRef.current) ro.observe(navRef.current)
    return () => { window.cancelAnimationFrame(raf); window.clearTimeout(t); window.clearTimeout(t2); window.removeEventListener('resize', update); ro?.disconnect() }
  }, [current, lang, scrolled, open])

  const handleNav = (href: string) => {
    const wasOpen = open
    setOpen(false)
    const id = href.replace('#', ''); const el = document.getElementById(id); if (!el) return
    window.setTimeout(() => { el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); history.pushState(null, '', href) }, wasOpen ? 220 : 0)
  }

  return (
    <motion.header
      initial={reduced ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4"
      style={{ pointerEvents: 'none' }}
    >
      <div
        className={`portfolio-nav nav-floating-shell mx-auto ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
        style={{
          pointerEvents: 'auto',
          maxWidth: '1320px',
          backgroundColor: scrolled || open ? 'color-mix(in srgb, var(--header-bg) 94%, transparent)' : 'color-mix(in srgb, var(--header-bg) 82%, transparent)',
          border: '1px solid color-mix(in srgb, var(--border-strong) 78%, transparent)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          borderRadius: open ? '28px' : '999px',
          boxShadow: scrolled || open
            ? '0 16px 44px rgba(0,0,0,0.34), 0 0 24px rgba(22,139,255,0.08), inset 0 1px 0 rgba(255,255,255,0.05)'
            : '0 10px 30px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.04)',
          transition: 'background-color 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease, border-radius 0.28s ease',
        }}
      >
      <div className="nav-shell flex items-center justify-between gap-3 sm:gap-4 px-3 sm:px-5" style={{ height: scrolled ? '62px' : '72px' }}>
        <a href="#home" className="flex items-center gap-3 group relative z-10 shrink-0 pl-1" aria-label="Lincoln Richard home" onClick={(e) => { e.preventDefault(); handleNav('#home') }}>
          <Logo size={34} />
          <span className="sr-only">Lincoln Richard</span>
        </a>

        <nav className="hidden lg:flex items-center justify-center flex-1 min-w-0" aria-label={t.nav.primary}>
          <div ref={navRef} className="nav-pill-track" onMouseLeave={() => setHovered(null)}>
            {pill.ready && pill.width > 0 && (
              <motion.span
                className="nav-hover-pill"
                aria-hidden="true"
                animate={{ left: pill.left, width: pill.width, top: pill.top, height: pill.height, opacity: 1 }}
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }}
              />
            )}
            {navItems.map((item) => {
              const isActive = active === item.id
              const isCurrent = current === item.id
              return (
                <a
                  key={item.id}
                  ref={(el) => { itemRefs.current[item.id] = el }}
                  href={item.href}
                  onMouseEnter={() => setHovered(item.id)}
                  onFocus={() => setHovered(item.id)}
                  onBlur={() => setHovered(null)}
                  onClick={(e) => { e.preventDefault(); handleNav(item.href) }}
                  className={`nav-link-item ${isActive ? 'is-active' : ''} ${isCurrent ? 'is-current' : ''}`}
                >
                  <span className="nav-link-label">{item.label}</span>
                  {isActive && <motion.span layoutId="nav-active-dot" className="nav-active-dot" aria-hidden="true" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 30 }} />}
                </a>
              )
            })}
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <ThemeToggle />
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNav('#contact') }}
            className="accent-action nav-cta inline-flex items-center gap-2 px-5 py-2.5 text-[12px] font-semibold tracking-[0.18em] uppercase border border-[var(--accent)] text-[var(--cta-ink)] transition-colors duration-300 ml-1 rounded-full"
            whileHover={reduced ? undefined : { y: -2 }}
            whileTap={reduced ? undefined : { scale: 0.97 }}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--cta-ink)]/80" />{t.nav.letsTalk}
          </motion.a>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <motion.button
            type="button"
            className="nav-mobile-toggle relative z-10 inline-flex items-center justify-center w-11 h-11 -mr-1 text-[var(--text)]"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(v => !v)}
            whileTap={reduced ? undefined : { scale: 0.94 }}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span key={open ? 'x' : 'm'} initial={reduced ? false : { opacity: 0, rotate: -90, scale: 0.7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.7 }} transition={{ duration: 0.2 }} className="flex items-center justify-center">
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[var(--border)] mx-2 mb-2 rounded-2xl"
            style={{ backgroundColor: 'color-mix(in srgb, var(--header-bg) 96%, transparent)' }}
          >
            <nav className="px-4 sm:px-5 py-5 flex flex-col gap-1 max-h-[calc(100svh-var(--nav-height)-40px)] overflow-y-auto overscroll-contain" aria-label={t.nav.mobile}>
              <div className="flex items-center gap-3 pb-4 mb-2 border-b border-[var(--border)]">
                <LanguageSwitcher align="left" />
                <ThemeToggle />
                <span className="ml-auto text-[11px] tracking-[0.14em] uppercase text-[var(--text-dim)]">{theme === 'dark' ? (lang === 'sw' ? 'Giza' : 'Dark') : (lang === 'sw' ? 'Mwanga' : 'Light')}</span>
              </div>
              {navItems.map((item, i) => {
                const isActive = active === item.id
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    initial={reduced ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduced ? 0 : 0.03 + i * 0.035, duration: 0.32 }}
                    onClick={(e) => { e.preventDefault(); handleNav(item.href) }}
                    className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`mobile-nav-dot ${isActive ? 'is-active' : ''}`} aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <span className="text-[11px] text-[var(--text-dim)] font-mono">0{i + 1}</span>
                  </motion.a>
                )
              })}
              <motion.a initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.28, duration: 0.35 }} href="#contact" onClick={(e) => { e.preventDefault(); handleNav('#contact') }} className="accent-action mt-5 inline-flex items-center justify-center gap-3 px-6 py-4 bg-[var(--accent)] text-[var(--accent-ink)] text-[13px] font-semibold tracking-[0.16em] uppercase rounded-full">{t.nav.letsTalk}</motion.a>
              <p className="mt-5 text-[13px] text-[var(--text-dim)] tracking-wide">{t.hero.locationShort}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </motion.header>
  )
}
