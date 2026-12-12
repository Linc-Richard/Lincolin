import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

export function Process() {
  const reduced = useReducedMotion(); const v = reduced ? undefined : reveal
  const { t } = usePrefs()
  return (
    <section id="process" className="relative py-24 sm:py-32 border-t border-[var(--border)] overflow-hidden">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="max-w-[760px] mb-14 sm:mb-20">
          <motion.p variants={v} className="section-label mb-6">{t.process.label}</motion.p>
          <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)] mb-6"><span className="block">{t.process.headlineA}</span><span className="accent-gradient-text block">{t.process.headlineB}</span></motion.h2>
          <motion.p variants={v} className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] max-w-[600px]">{t.process.intro}</motion.p>
        </motion.div>
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="relative">
          <div className="hidden lg:block absolute top-[34px] left-0 right-0 h-px bg-[var(--border)]" aria-hidden="true">
            <motion.div className="h-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent)]/50 to-[var(--accent)]/10" initial={{ width: reduced ? '100%' : '0%' }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }} />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {siteConfig.process.map((step, i) => { const copy = t.process.steps[i]; return (
              <motion.div key={step.number} variants={v} className="relative">
                {i < siteConfig.process.length - 1 && <div className="lg:hidden absolute left-[15px] top-10 bottom-[-40px] w-px bg-[var(--border)]" aria-hidden="true" />}
                <div className="flex items-start gap-5 lg:block">
                  <div className="relative flex-shrink-0"><div className="w-[30px] h-[30px] lg:w-[68px] lg:h-[68px] rounded-full border border-[var(--accent)]/40 bg-[var(--bg)] flex items-center justify-center"><span className="font-mono text-[11px] lg:text-[14px] text-[var(--accent)] font-semibold tracking-wider">{step.number}</span></div></div>
                  <div className="pt-0 lg:pt-8">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-faint)] mb-2">{t.process.step} {step.number}</p>
                    <h3 className="font-display font-bold text-[1.6rem] sm:text-[1.9rem] tracking-[-0.01em] text-[var(--text)] uppercase mb-3">{copy?.title ?? step.title}</h3>
                    <p className="text-[15px] leading-[1.85] text-[var(--text-muted)] max-w-[300px]">{copy?.description ?? step.description}</p>
                  </div>
                </div>
              </motion.div>
            )})}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
