import { motion, useReducedMotion } from 'framer-motion'
import { Compass, MapPin, Sparkles } from 'lucide-react'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

export function About() {
  const reduced = useReducedMotion()
  const v = reduced ? undefined : reveal
  const { t } = usePrefs()

  return (
    <section id="about" className="journey-section relative py-24 sm:py-32 border-t border-[var(--border)]">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="journey-heading mb-6">
          <motion.p variants={v} className="section-label mb-3">{t.about.label}</motion.p>
          <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[clamp(1.7rem,3vw,2.4rem)] text-[var(--text)]">
            {t.about.headline[0]} <span className="accent-gradient-text">{t.about.headline[1]}</span>
          </motion.h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="journey-grid grid md:grid-cols-2 gap-4">
          <motion.article variants={v} className="journey-card philosophy-card border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="journey-icon shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-violet)]/20 text-[var(--accent-soft)]" aria-hidden="true">“</span>
              <div className="space-y-3">
                <p className="text-[15px] sm:text-[16px] leading-[1.75] text-[var(--text-muted)]">{t.about.p1}</p>
                <p className="text-[15px] sm:text-[16px] leading-[1.75] text-[var(--text-muted)]">{t.about.p2}</p>
                <span className="sr-only">{t.about.portrait}</span>
              </div>
            </div>
          </motion.article>
          <motion.article variants={v} className="journey-card background-card border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
            <div className="flex items-start gap-4 mb-5">
              <span className="journey-icon shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-blue)]/20 text-[var(--accent-blue)]" aria-hidden="true"><MapPin className="w-5 h-5" /></span>
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[var(--text)]">{t.about.location}</p>
                <p className="text-[13px] text-[var(--text-muted)] mt-1">{t.about.locationNote}</p>
              </div>
            </div>
            <div className="journey-highlights grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[var(--border)] pt-4">
              {t.about.highlights.map((highlight) => (
                <div key={highlight.label}>
                  <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[var(--text-dim)] mb-1">{highlight.label}</p>
                  <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">{highlight.value}</p>
                </div>
              ))}
            </div>
            <div className="journey-interests mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--text-dim)]"><Compass className="w-3.5 h-3.5 text-[var(--accent)]" />{t.about.interestsLabel}</span>
              {t.about.interests.map((interest) => (
                <span key={interest} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-2.5 py-1 text-[11px] text-[var(--text)]"><Sparkles className="w-3 h-3 text-[var(--accent)]" />{interest}</span>
              ))}
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  )
}
