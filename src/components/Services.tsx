import { motion, useReducedMotion } from 'framer-motion'
import { Globe, Layout, PenTool, Code2, Sparkles, ArrowUpRight, Palette } from 'lucide-react'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'
const icons = { globe: Globe, layout: Layout, pen: PenTool, code: Code2, sparkles: Sparkles, palette: Palette, shopping: Globe } as const

export function Services() {
  const reduced = useReducedMotion(); const v = reduced ? undefined : reveal
  const { t, lang } = usePrefs()

  const requestQuote = (serviceTitle: string) => {
    window.dispatchEvent(new CustomEvent('prefill-contact', { detail: { service: serviceTitle, subject: lang === 'sw' ? `Ombi la bei: ${serviceTitle}` : `Quote request: ${serviceTitle}` } }))
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-[var(--border)]">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-end mb-14 sm:mb-18">
          <div>
            <motion.p variants={v} className="section-label mb-6">{t.services.label}</motion.p>
            <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)]">
              <span className="block">{t.services.headlineA}</span>
              <span className="accent-gradient-text block">{t.services.headlineB}</span>
            </motion.h2>
          </div>
          <motion.div variants={v} className="lg:justify-self-end lg:max-w-[540px]">
            <p className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] mb-5">{t.services.intro}</p>
            <p className="text-[13px] leading-[1.75] text-[var(--text-dim)]">{t.services.quoteNote}</p>
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          {siteConfig.services.map((service) => {
            const Icon = icons[service.icon]
            const localized = t.services.items[service.id] || { title: service.title, description: service.description }
            return (
              <motion.div key={service.id} variants={v} className="service-card group relative p-7 sm:p-8 bg-[var(--bg-card)] border border-[var(--border-strong)] hover:border-[var(--accent)]/30 transition-all duration-300 flex flex-col">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" aria-hidden="true" />
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div className="w-12 h-12 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-soft)]/50 text-[var(--accent)] group-hover:bg-[var(--accent-soft)] transition-colors duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <span className="font-mono text-[12px] text-[var(--text-dim)] tracking-[0.12em] pt-1">{service.number}</span>
                </div>
                <h3 className="font-display font-bold text-[22px] sm:text-[24px] leading-[1.2] tracking-[-0.01em] text-[var(--text)] mb-4 pr-2">{localized.title}</h3>
                <p className="text-[14px] leading-[1.85] text-[var(--text-muted)] mb-6">{localized.description}</p>
                <div className="mt-auto pt-5 border-t border-[var(--border)] flex items-center justify-between gap-4">
                  <span className="text-[12px] text-[var(--text-dim)]">{(service as { price?: string }).price || (lang === 'sw' ? 'Bei: Omba nukuu' : 'Pricing: Request a quote')}</span>
                  <button type="button" onClick={() => requestQuote(localized.title)}
                    className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">
                    {t.services.requestQuote}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
