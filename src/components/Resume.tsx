import { motion, useReducedMotion } from 'framer-motion'
import { Download, Eye, GraduationCap, Briefcase, Award, FileText } from 'lucide-react'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

export function Resume() {
  const reduced = useReducedMotion(); const v = reduced ? undefined : reveal
  const { t, lang } = usePrefs()

  const timeline = [
    {
      kind: 'experience' as const,
      icon: Briefcase,
      title: lang === 'sw' ? 'Msanidi Huru (Miradi Binafsi)' : 'Independent Developer (Personal Projects)',
      place: lang === 'sw' ? 'Kazi ya kujitegemea' : 'Self-directed',
      period: lang === 'sw' ? '2024 — Sasa' : '2024 — Present',
      description: lang === 'sw'
        ? 'Ninabuni na kujenga miradi ya wavuti na programu, nikijifunza kwa vitendo kupitia mawazo halisi kama TeacherSwap, Orbit, Aria, Quantara/Axion, David Fabrics, na SkillTrack.'
        : 'Designing and building web and software projects, learning through real product ideas such as TeacherSwap, Orbit, Aria, Quantara/Axion, David Fabrics, and SkillTrack.',
    },
    {
      kind: 'education' as const,
      icon: GraduationCap,
      title: lang === 'sw' ? 'Kujifunza kwa Vitendo Teknolojia' : 'Self-Directed Learning in Software & Web Development',
      place: lang === 'sw' ? 'Mtandaoni / Mazoezi ya miradi' : 'Online resources & project-based practice',
      period: lang === 'sw' ? 'Inaendelea' : 'Ongoing',
      description: lang === 'sw'
        ? 'Ninajifunza HTML, CSS, JavaScript, React, Python, FastAPI, na misingi ya AI/ML kwa kujenga na kufanya majaribio.'
        : 'Learning HTML, CSS, JavaScript, React, Python, FastAPI, and AI/ML fundamentals through hands-on building and experimentation.',
    },
  ]

  return (
    <section id="resume" className="relative py-24 sm:py-32 border-t border-[var(--border)]">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-[760px]">
            <motion.p variants={v} className="section-label mb-6">{t.resume.label}</motion.p>
            <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)] mb-6">
              <span className="block">{t.resume.headlineA}</span>
              <span className="accent-gradient-text block">{t.resume.headlineB}</span>
            </motion.h2>
            <motion.p variants={v} className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] max-w-[640px]">{t.resume.intro}</motion.p>
          </div>
          <motion.div variants={v} className="flex flex-wrap gap-3">
            <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer"
              className="accent-action inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--accent)] text-[var(--accent-ink)] text-[12px] font-bold tracking-[0.14em] uppercase hover:brightness-110 transition-all"
              aria-label={t.resume.download}>
              <Download className="w-4 h-4" />{t.resume.download}
            </a>
            <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[var(--border-strong)] text-[var(--text)] text-[12px] font-semibold tracking-[0.14em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors">
              <Eye className="w-4 h-4" />{t.resume.preview}
            </a>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-8 lg:gap-10">
          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent)]/50 via-[var(--border-strong)] to-transparent" aria-hidden="true" />
            <div className="space-y-6">
              {timeline.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div key={i} variants={v} className="relative pl-14">
                    <span className="absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-card)] border border-[var(--accent)]/30 text-[var(--accent)] shadow-[0_0_0_6px_var(--bg)]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-strong)]">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <div>
                          <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-1.5">{t.resume[item.kind === 'education' ? 'education' : 'experience']}</p>
                          <h3 className="font-display font-bold text-[19px] sm:text-[21px] text-[var(--text)] tracking-[-0.01em]">{item.title}</h3>
                        </div>
                        <span className="text-[12px] font-mono text-[var(--text-dim)] border border-[var(--border)] px-2.5 py-1">{item.period}</span>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] mb-3">{item.place}</p>
                      <p className="text-[14px] leading-[1.8] text-[var(--text-muted)]">{item.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="space-y-5">
            <motion.div variants={v} className="p-6 sm:p-7 bg-[var(--bg-card)] border border-[var(--border-strong)]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 inline-flex items-center justify-center bg-[var(--accent-soft)]/35 border border-[var(--accent)]/15 text-[var(--accent)]"><Award className="w-4.5 h-4.5" /></span>
                <h3 className="font-display font-bold text-[18px] text-[var(--text)]">{t.resume.certifications}</h3>
              </div>
              <p className="text-[14px] leading-[1.8] text-[var(--text-muted)]">{t.resume.empty}</p>
            </motion.div>

            <motion.div variants={v} className="p-6 sm:p-7 bg-[var(--bg-soft)]/40 border border-[var(--border)]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 inline-flex items-center justify-center bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--accent)]"><FileText className="w-4.5 h-4.5" /></span>
                <h3 className="font-display font-bold text-[18px] text-[var(--text)]">CV</h3>
              </div>
              <p className="text-[14px] leading-[1.8] text-[var(--text-muted)]">{t.resume.note}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
