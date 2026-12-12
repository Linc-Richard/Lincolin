import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { TerminalSquare } from 'lucide-react'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

type Line = { kind: 'in' | 'out'; text: string }

export function Terminal() {
  const reduced = useReducedMotion(); const v = reduced ? undefined : reveal
  const { t, lang } = usePrefs()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [, setHistIndex] = useState<number | null>(null)
  const [lines, setLines] = useState<Line[]>([])
  const [typing, setTyping] = useState(false)
  const outRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const commandMap = useMemo(() => {
    const skills = siteConfig.techStack.map((s) => s.name).join(', ')
    const statusLabel = (s: string) => (t as any).status?.[s] || s
    const projects = siteConfig.projects.map((p) => `${p.name} (${statusLabel(p.status)})`).join('; ')
    const services = siteConfig.services.map((s) => ((t.services.items as any)[s.id]?.title || s.title)).join(', ')
    const contact = [
      siteConfig.email ? `Email: ${siteConfig.email}` : '',
      siteConfig.whatsapp ? 'WhatsApp: configured' : '',
      siteConfig.socials.github ? `GitHub: ${siteConfig.socials.github}` : '',
      `Location: ${siteConfig.location}`,
    ].filter(Boolean).join(' | ')

    const help = `help, about, skills, projects, services, contact, clear`
    const about = `${siteConfig.name} — ${t.hero.title}. ${(t.about as any).p1 || siteConfig.about.paragraphs[0]}`
    return {
      help,
      about,
      skills: `${lang === 'sw' ? 'Ujuzi' : 'Skills'}: ${skills}`,
      projects: `${lang === 'sw' ? 'Miradi' : 'Projects'}: ${projects}`,
      services: `${lang === 'sw' ? 'Huduma' : 'Services'}: ${services}`,
      contact,
      clear: '__CLEAR__',
    } as Record<string, string>
  }, [lang, t])

  useEffect(() => {
    setLines([{ kind: 'out', text: t.terminal.welcome }])
  }, [t.terminal.welcome])

  useEffect(() => {
    const el = outRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, typing])

  const typeOut = async (text: string) => {
    if (reduced) { setLines((p) => [...p, { kind: 'out', text }]); return }
    setTyping(true)
    let cur = ''
    const step = Math.max(2, Math.floor(text.length / 60))
    for (let i = 0; i < text.length; i += step) {
      cur = text.slice(0, i + step)
      setLines((p) => {
        const next = [...p]
        if (next[next.length - 1]?.kind === 'out-typing' as any) next[next.length - 1] = { kind: 'out', text: cur }
        else next.push({ kind: 'out', text: cur })
        return next
      })
      await new Promise((r) => setTimeout(r, 12))
    }
    setLines((p) => {
      const next = [...p]
      next[next.length - 1] = { kind: 'out', text }
      return next
    })
    setTyping(false)
  }

  const run = async (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) { setLines((p) => [...p, { kind: 'out', text: t.terminal.empty }]); return }
    setLines((p) => [...p, { kind: 'in', text: raw.trim() }])
    setHistory((p) => [...p, raw.trim()])
    setHistIndex(null)
    setInput('')
    if (cmd === 'clear') { setLines([]); return }
    const response = commandMap[cmd]
    if (!response) { await typeOut(t.terminal.notFound); return }
    if (cmd === 'help') { await typeOut(`${t.terminal.helpTitle} ${response}`); return }
    await typeOut(response)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') { e.preventDefault(); if (!typing) void run(input) }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHistIndex((prev) => {
        const next = prev === null ? history.length - 1 : Math.max(0, prev - 1)
        if (history[next]) setInput(history[next])
        return next
      })
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHistIndex((prev) => {
        if (prev === null) return null
        const next = prev + 1
        if (next >= history.length) { setInput(''); return null }
        setInput(history[next] || '')
        return next
      })
    }
  }

  const shortcuts = ['help', 'about', 'skills', 'projects', 'services', 'contact', 'clear']

  return (
    <section id="terminal" className="relative py-24 sm:py-32 border-t border-[var(--border)] bg-[var(--bg-alt)]">
      <div className="container-shell">
        <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger} className="max-w-[760px] mb-10">
          <motion.p variants={v} className="section-label mb-6">{t.terminal.label}</motion.p>
          <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)] mb-6">
            <span className="block">{t.terminal.headlineA}</span>
            <span className="accent-gradient-text block">{t.terminal.headlineB}</span>
          </motion.h2>
          <motion.p variants={v} className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] max-w-[640px]">{t.terminal.intro}</motion.p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="border border-[var(--border-strong)] bg-[#0a1220] shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b6b]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffd166]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7ae7a0]/80" />
            </div>
            <div className="flex items-center gap-2 text-[12px] text-white/55 font-mono">
              <TerminalSquare className="w-4 h-4" />
              <span>lincoln@portfolio</span>
            </div>
            <div className="w-12" />
          </div>
          <div ref={outRef} className="p-4 sm:p-6 min-h-[260px] max-h-[380px] overflow-y-auto font-mono text-[13px] sm:text-[14px] leading-[1.8]" onClick={() => inputRef.current?.focus()}>
            {lines.map((line, i) => (
              <div key={i} className={line.kind === 'in' ? 'text-white/90' : 'text-[#a7d7ff]'}>
                {line.kind === 'in' ? <span><span className="text-[var(--accent)] mr-2">$</span>{line.text}</span> : <span className="whitespace-pre-wrap">{line.text}</span>}
              </div>
            ))}
            {typing && <span className="inline-block w-2 h-4 bg-[var(--accent)]/80 align-middle animate-pulse ml-1" />}
          </div>
          <div className="border-t border-white/10 px-4 sm:px-5 py-3 bg-black/20">
            <form onSubmit={(e) => { e.preventDefault(); if (!typing) void run(input) }} className="flex items-center gap-3">
              <label htmlFor="terminal-input" className="sr-only">{t.terminal.placeholder}</label>
              <span className="text-[var(--accent)] font-mono text-sm">$</span>
              <input id="terminal-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKeyDown}
                className="flex-1 bg-transparent outline-none text-white/90 font-mono text-[13px] sm:text-[14px] placeholder:text-white/30 min-w-0"
                placeholder={t.terminal.placeholder} autoCapitalize="off" autoCorrect="off" spellCheck={false} autoComplete="off" />
              <button type="submit" disabled={typing} className="px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase border border-white/15 text-white/70 hover:text-white hover:border-[var(--accent)]/50 transition-colors disabled:opacity-50">{t.terminal.run}</button>
            </form>
          </div>
        </motion.div>
        <div className="mt-4 flex flex-wrap gap-2">
          {shortcuts.map((cmd) => (
            <button key={cmd} type="button" onClick={() => { void run(cmd) }} className="px-3 py-1.5 text-[11px] font-mono border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-colors">
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
