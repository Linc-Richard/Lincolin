import { motion, useReducedMotion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

export function Testimonials() {
  const reduced = useReducedMotion(); const v = reduced ? undefined : reveal
  const { t } = usePrefs()
  const items = siteConfig.testimonials

  if (items.length === 0) {
    return (
      <section id="testimonials" className="relative py-24 sm:py-28 border-t border-[var(--border)] bg-[var(--bg-alt)]">
        <div className="container-shell">
          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="max-w-[760px] mb-10">
            <motion.p variants={v} className="section-label mb-6">{t.testimonials.label}</motion.p>
            <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)] mb-6">
              <span className="block">{t.testimonials.headlineA}</span>
              <span className="accent-gradient-text block">{t.testimonials.headlineB}</span>
            </motion.h2>
            <motion.p variants={v} className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] max-w-[620px]">{t.testimonials.intro}</motion.p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="max-w-[720px] p-8 sm:p-10 border border-[var(--border-strong)] bg-[var(--bg-card)]">
            <Quote className="w-8 h-8 text-[var(--accent)] mb-5" />
            <h3 className="font-display font-bold text-[24px] text-[var(--text)] mb-3">{t.testimonials.emptyTitle}</h3>
            <p className="text-[15px] leading-[1.85] text-[var(--text-muted)]">{t.testimonials.emptyBody}</p>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className="relative py-24 sm:py-28 border-t border-[var(--border)] bg-[var(--bg-alt)]">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="max-w-[760px] mb-10">
          <motion.p variants={v} className="section-label mb-6">{t.testimonials.label}</motion.p>
          <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)]">
            <span className="block">{t.testimonials.headlineA}</span>
            <span className="accent-gradient-text block">{t.testimonials.headlineB}</span>
          </motion.h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-5">
          {items.map((item, i) => (
            <motion.blockquote key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-7 bg-[var(--bg-card)] border border-[var(--border-strong)]">
              <p className="text-[15px] leading-[1.85] text-[var(--text-muted)] mb-5">"{item.quote}"</p>
              <footer className="text-[13px] text-[var(--text)] font-medium">{item.name} <span className="text-[var(--text-dim)] font-normal">· {item.role}</span></footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
