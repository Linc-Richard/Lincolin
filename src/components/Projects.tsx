import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, X, Layers, Filter } from 'lucide-react'
import { siteConfig, type Project } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

const statusStyles: Record<Project['status'], string> = {
  Live: 'text-[var(--accent)] border-[var(--accent)]/30 bg-[var(--accent)]/5',
  'In Development': 'text-[var(--text)] border-[var(--border-strong)] bg-[var(--bg-soft)]',
  Prototype: 'text-[var(--text-muted)] border-[var(--border-strong)] bg-[var(--bg-soft)]',
  Concept: 'text-[var(--text-muted)] border-[var(--border-strong)] bg-[var(--bg-soft)]',
}

export function Projects() {
  const reduced = useReducedMotion(); const v = reduced ? undefined : reveal
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState('all')
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const { t, lang } = usePrefs()
  const categories = useMemo(() => ['all', ...Array.from(new Set(siteConfig.projects.map((p) => p.category)))], [])
  const filtered = useMemo(() => filter === 'all' ? siteConfig.projects : siteConfig.projects.filter((p) => p.category === filter), [filter])

  useEffect(() => { if (!selected) return; const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null) }; window.addEventListener('keydown', onKey); const prev = document.body.style.overflow; document.body.style.overflow = 'hidden'; lastFocus.current = document.activeElement as HTMLElement | null; window.setTimeout(() => closeRef.current?.focus(), 60); return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; lastFocus.current?.focus() } }, [selected])

  return (
    <section id="projects" className="relative py-24 sm:py-32 border-t border-[var(--border)]">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10 sm:mb-12">
          <div className="max-w-[760px]">
            <motion.p variants={v} className="section-label mb-6">{t.projects.label}</motion.p>
            <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)] mb-6"><span className="block">{t.projects.headlineA}</span><span className="accent-gradient-text block">{t.projects.headlineB}</span></motion.h2>
            <motion.p variants={v} className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] max-w-[620px]">{t.projects.intro}</motion.p>
          </div>
          <motion.div variants={v} className="flex items-center gap-3 text-[13px] text-[var(--text-muted)]"><Layers className="w-4 h-4 text-[var(--accent)]" /><span className="tracking-wide">{siteConfig.projects.length} {lang === 'sw' ? 'miradi' : 'projects'}</span></motion.div>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="mb-8 sm:mb-10">
          <motion.div variants={v} className="flex flex-wrap items-center gap-2.5" aria-label={t.projects.filtersLabel}>
            <span className="inline-flex items-center gap-2 pr-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--text-dim)]"><Filter className="w-3.5 h-3.5 text-[var(--accent)]" />{t.projects.filtersLabel}</span>
            {categories.map((cat) => {
              const active = filter === cat
              const label = cat === 'all' ? t.projects.filterAll : cat
              return (
                <button key={cat} type="button" onClick={() => setFilter(cat)} className={`px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.04em] border transition-all duration-250 ${active ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] shadow-[0_8px_24px_rgba(0,0,0,0.18)]' : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-strong)] hover:text-[var(--text)] hover:border-[var(--accent)]/40'}`} aria-pressed={active}>
                  {label}
                </button>
              )
            })}
          </motion.div>
        </motion.div>

        <motion.div layout initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article layout key={project.id} variants={v} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.35 }} className="group bg-[var(--bg-card)] border border-[var(--border-strong)] hover:border-[var(--border-hover)] transition-colors duration-300 flex flex-col">
                <button type="button" onClick={() => setSelected(project)} className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-soft)] border-b border-[var(--border)] text-left" aria-label={`${t.projects.viewDetails}: ${project.name}`}>
                  <img src={project.image} alt={project.imageAlt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)]/60 via-transparent to-transparent opacity-70" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase bg-[var(--bg)]/75 backdrop-blur-sm text-[var(--text)] border border-[var(--border-strong)]">{project.category}</span>
                    <span className={`px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase border backdrop-blur-sm ${statusStyles[project.status]}`}>{t.status[project.status]}</span>
                  </div>
                  <div className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center bg-[var(--bg)]/75 backdrop-blur-sm border border-[var(--border-strong)] text-[var(--text-muted)] group-hover:text-[var(--accent-ink)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] transition-all duration-300"><ArrowUpRight className="w-4 h-4" /></div>
                </button>
                <div className="p-6 sm:p-7 flex flex-col gap-4 flex-1">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-display font-bold text-[22px] sm:text-[24px] tracking-[-0.01em] text-[var(--text)]">{project.name}</h3>
                      <span className="text-[11px] font-mono text-[var(--text-dim)] pt-2 shrink-0">/{project.id.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <p className="text-[13px] text-[var(--accent)] font-medium tracking-wide mb-3">{project.tagline}</p>
                    <p className="text-[14px] leading-[1.8] text-[var(--text-muted)]">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {project.technologies.map((tech) => <span key={tech} className="px-2.5 py-1.5 text-[11px] tracking-[0.04em] text-[var(--text-muted)] border border-[var(--border)] bg-[var(--bg-soft)]/40">{tech}</span>)}
                  </div>
                  <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-4">
                    <button type="button" onClick={() => setSelected(project)} className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors group/btn">{t.projects.viewDetails}<ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" /></button>
                    <div className="flex items-center gap-3">
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[12px] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">{t.projects.viewLive}</a>}
                      {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--text-dim)] hover:text-[var(--accent)] transition-colors" aria-label="GitHub"><Github className="w-4 h-4" /></a>}
                      {!project.liveUrl && !project.repoUrl && <span className="text-[11px] text-[var(--text-dim)] tracking-wide">{t.projects.linksOnRequest}</span>}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-10 text-[13px] text-[var(--text-dim)] max-w-[620px] leading-[1.8]">{t.projects.note}</motion.p>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden={false}>
            <button type="button" aria-label="Close project details" className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-sm" onClick={() => setSelected(null)} />
            <motion.div role="dialog" aria-modal="true" aria-label={`${selected.name} ${t.projects.details}`} initial={reduced ? { opacity: 1 } : { opacity: 0, y: 40, scale: 0.98 }} animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="relative w-full sm:max-w-[980px] max-h-[92svh] overflow-y-auto bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl">
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[var(--bg-card)]/95 backdrop-blur-md border-b border-[var(--border)]">
                <div className="flex items-center gap-3 min-w-0"><span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: selected.accent }} /><p className="text-[13px] text-[var(--text-muted)] truncate"><span className="text-[var(--text)] font-medium">{selected.name}</span><span className="text-[var(--text-dim)]"> / {t.projects.details}</span></p></div>
                <button ref={closeRef} type="button" onClick={() => setSelected(null)} className="w-10 h-10 inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] border border-transparent hover:border-[var(--border-strong)] transition-colors" aria-label={t.projects.close}><X className="w-5 h-5" /></button>
              </div>
              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-full bg-[var(--bg-soft)] border-b lg:border-b-0 lg:border-r border-[var(--border)]">
                  <img src={selected.image} alt={selected.imageAlt} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)]/35 via-transparent to-transparent" />
                </div>
                <div className="p-6 sm:p-8 lg:p-9">
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    <span className="px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--text-muted)] border border-[var(--border-strong)] bg-[var(--bg-soft)]">{selected.category}</span>
                    <span className={`px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase border ${statusStyles[selected.status]}`}>{t.status[selected.status]}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.02em] leading-[1] text-[var(--text)] mb-3">{selected.name}</h3>
                  <p className="text-[15px] text-[var(--accent)] font-medium tracking-wide mb-6">{selected.tagline}</p>
                  <p className="text-[15px] sm:text-[16px] leading-[1.9] text-[var(--text-muted)] mb-7">{selected.longDescription}</p>
                  <div className="grid gap-4 mb-8">
                    {[{ label: t.projects.problem, value: selected.problem }, { label: t.projects.solution, value: selected.solution }, { label: t.projects.outcome, value: selected.outcome }].map((row) => (
                      <div key={row.label} className="p-4 border border-[var(--border)] bg-[var(--bg-soft)]/35">
                        <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-2">{row.label}</p>
                        <p className="text-[14px] leading-[1.75] text-[var(--text-muted)]">{row.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mb-8">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--text-dim)] mb-3">{t.projects.focusAreas}</p>
                    <div className="flex flex-wrap gap-2">{selected.technologies.map((tech) => <span key={tech} className="px-3 py-2 text-[12px] tracking-[0.03em] text-[var(--text)] border border-[var(--border-strong)] bg-[var(--bg-soft)]/40">{tech}</span>)}</div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {selected.liveUrl && <a href={selected.liveUrl} target="_blank" rel="noopener noreferrer" className="accent-action inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--accent-ink)] text-[12px] font-bold tracking-[0.14em] uppercase hover:brightness-110 transition-all">{t.projects.viewLive}<ArrowUpRight className="w-4 h-4" /></a>}
                    {selected.repoUrl && <a href={selected.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-strong)] text-[var(--text)] text-[12px] font-semibold tracking-[0.14em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"><Github className="w-4 h-4" />{t.projects.sourceCode}</a>}
                    {!selected.liveUrl && !selected.repoUrl && <p className="text-[13px] leading-[1.75] text-[var(--text-muted)] border border-[var(--border)] bg-[var(--bg-soft)]/30 px-4 py-3">{t.projects.statusNote.replace('{status}', t.status[selected.status].toLowerCase())}</p>}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
