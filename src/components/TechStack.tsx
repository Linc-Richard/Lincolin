import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BrainCircuit, Code2, Database, Wrench, Cpu } from 'lucide-react'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

const groupMeta = {
  frontend: { icon: Code2 },
  backend: { icon: Database },
  languages: { icon: Cpu },
  ai: { icon: BrainCircuit },
  tools: { icon: Wrench },
} as const

const categoryOrder = ['frontend', 'backend', 'languages', 'ai', 'tools'] as const
type Category = typeof categoryOrder[number]

export function TechStack() {
  const reduced = useReducedMotion()
  const v = reduced ? undefined : reveal
  const { t } = usePrefs()
  const [filter, setFilter] = useState<'all' | Category>('all')

  const grouped = useMemo(() => {
    return categoryOrder.map((cat) => ({
      cat,
      icon: groupMeta[cat].icon,
      items: siteConfig.techStack.filter((x) => x.category === cat),
    })).filter((g) => g.items.length > 0)
  }, [])

  const visible = filter === 'all' ? grouped : grouped.filter((g) => g.cat === filter)

  return (
    <section id="tech" className="skills-section relative py-24 sm:py-32 border-t border-[var(--border)] bg-[var(--bg-alt)]">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="skills-heading max-w-[760px] mb-10 sm:mb-12">
          <motion.p variants={v} className="section-label mb-3">{t.tech.label}</motion.p>
          <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)] mb-6">
            <span className="block">{t.tech.headlineA}</span>
            <span className="accent-gradient-text block">{t.tech.headlineB}</span>
          </motion.h2>
          <motion.p variants={v} className="skills-copy text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] max-w-[620px]">{t.tech.intro}</motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="mb-8 flex flex-wrap gap-2.5">
          {[{ id: 'all' as const, label: t.tech.filterAll }, ...categoryOrder.map((c) => ({ id: c, label: t.tech.groups[c] }))].map((item) => {
            const active = filter === item.id
            return (
              <motion.button key={item.id} variants={v} type="button" onClick={() => setFilter(item.id)} aria-pressed={active}
                className={`px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.04em] border transition-all duration-250 ${active ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]' : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-strong)] hover:text-[var(--text)] hover:border-[var(--accent)]/40'}`}>
                {item.label}
              </motion.button>
            )
          })}
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          {visible.map((group, gi) => {
            const Icon = group.icon
            const items = group.items
            return (
              <motion.div key={group.cat} initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} custom={gi}
                className="skill-group-card group p-6 sm:p-7 bg-[var(--bg-card)] border border-[var(--border-strong)] hover:border-[var(--border-hover)] transition-all duration-300">
                <motion.div variants={v} className="flex items-center gap-3 mb-6">
                  <span className="skill-group-icon w-11 h-11 inline-flex items-center justify-center bg-[var(--accent-soft)]/35 border border-[var(--accent)]/18 text-[var(--accent)]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display font-bold text-[17px] tracking-wide text-[var(--text)]">{t.tech.groups[group.cat]}</h3>
                </motion.div>
                <motion.div variants={v} className="grid grid-cols-2 max-[360px]:grid-cols-1 gap-3">
                  {items.map((tech) => {
                    const iconSrc = `${import.meta.env.BASE_URL}icons/${tech.icon}.svg`
                    return (
                      <motion.div key={tech.name} whileHover={reduced ? undefined : { y: -4, scale: 1.01 }} transition={{ duration: 0.2 }}
                        className="skill-card relative flex items-center gap-3 p-3 bg-[var(--bg-soft)]/40 border border-[var(--border)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft)]/20 transition-all duration-250">
                        <span className="skill-card-icon w-9 h-9 shrink-0 inline-flex items-center justify-center bg-[var(--bg)]/55 border border-[var(--border)]">
                          <img src={iconSrc} alt="" aria-hidden="true" loading="lazy" className="skill-icon w-[22px] h-[22px] object-contain" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[14px] text-[var(--text)] font-medium leading-tight">{tech.name}</span>
                          <span className="block text-[10px] text-[var(--text-dim)] leading-snug mt-0.5">{tech.note}</span>
                        </div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-10 text-[13px] text-[var(--text-dim)]">
          {t.tech.note}
        </motion.p>
      </div>
    </section>
  )
}
