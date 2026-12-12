import { useEffect, useState } from 'react'
import type React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle, MapPin, Github, Linkedin, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { reveal, stagger, viewportOnce } from './motion'

type FormData = { name: string; email: string; subject: string; projectType: string; budget: string; message: string }
type FormErrors = Partial<Record<keyof FormData, string>>
type Status = { type: 'idle' } | { type: 'submitting' } | { type: 'success'; message: string } | { type: 'error'; message: string }

const initial: FormData = { name: '', email: '', subject: '', projectType: '', budget: '', message: '' }

export function Contact() {
  const reduced = useReducedMotion(); const v = reduced ? undefined : reveal
  const { t, lang } = usePrefs()
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>({ type: 'idle' })
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState<string | null>(null)
  const hasEmail = Boolean(siteConfig.email)
  const hasWhatsApp = Boolean(siteConfig.whatsapp)
  const hasLinkedIn = Boolean(siteConfig.socials.linkedin)
  const hasGitHub = Boolean(siteConfig.socials.github)

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; subject?: string }>).detail || {}
      setData((prev) => ({
        ...prev,
        projectType: detail.service || prev.projectType,
        subject: detail.subject || prev.subject || (detail.service ? (lang === 'sw' ? `Ombi la bei: ${detail.service}` : `Quote request: ${detail.service}`) : prev.subject),
      }))
    }
    window.addEventListener('prefill-contact', onPrefill as EventListener)
    return () => window.removeEventListener('prefill-contact', onPrefill as EventListener)
  }, [lang])

  const projectTypes = [
    lang === 'sw' ? 'Utengenezaji wa Tovuti' : 'Website Development',
    lang === 'sw' ? 'Utengenezaji wa Programu' : 'Software Development',
    lang === 'sw' ? 'Ubunifu wa Posta' : 'Poster Design',
    lang === 'sw' ? 'Ubunifu wa Kadi za Biashara' : 'Business Card Design',
    lang === 'sw' ? 'Graphic Design & UI/UX' : 'Graphic Design & UI/UX',
    lang === 'sw' ? 'Zana na Suluhisho za AI' : 'AI Tools & Solutions',
    lang === 'sw' ? 'Nyingine' : 'Other',
  ]

  const validate = (next: FormData): FormErrors => {
    const e: FormErrors = {}
    if (!next.name.trim()) e.name = t.contact.validation.name
    if (!next.email.trim()) e.email = t.contact.validation.email
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) e.email = t.contact.validation.emailInvalid
    if (!next.subject.trim()) e.subject = t.contact.validation.subject
    if (!next.message.trim()) e.message = t.contact.validation.message
    else if (next.message.trim().length < 20) e.message = t.contact.validation.messageShort
    return e
  }

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.value
    setData((p) => ({ ...p, [field]: value }))
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }))
    if (status.type !== 'idle') setStatus({ type: 'idle' })
  }

  const composeMessage = () => {
    const lines = [
      `${lang === 'sw' ? 'Jina' : 'Name'}: ${data.name}`,
      `${lang === 'sw' ? 'Barua pepe' : 'Email'}: ${data.email}`,
      `${lang === 'sw' ? 'Aina ya mradi' : 'Project type'}: ${data.projectType || '-'}`,
      `${lang === 'sw' ? 'Bajeti' : 'Budget'}: ${data.budget || '-'}`,
      '',
      data.message,
    ]
    return lines.join('\n')
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors = validate(data)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) { setStatus({ type: 'error', message: t.contact.validation.fix }); return }
    if (!hasEmail) {
      // No address is configured yet, so give the visitor the message to copy or open.
      const composed = `${data.subject}\n\n${composeMessage()}`
      setFallback(composed)
      try {
        await navigator.clipboard.writeText(composed)
        setStatus({ type: 'success', message: t.contact.copiedToClipboard })
      } catch {
        setStatus({ type: 'error', message: t.contact.notConfigured })
      }
      return
    }
    setStatus({ type: 'submitting' })
    const subject = encodeURIComponent(data.subject)
    const body = encodeURIComponent(composeMessage())
    // Real action: open the user's mail client with the composed message.
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setTimeout(() => {
      setStatus({ type: 'success', message: t.contact.success })
    }, 350)
  }

  const copyFallback = async () => {
    if (!fallback) return
    try {
      await navigator.clipboard.writeText(fallback)
      setStatus({ type: 'success', message: t.contact.copiedToClipboard })
    } catch {
      setStatus({ type: 'error', message: t.contact.notConfigured })
    }
  }

  const copyEmail = async () => {
    if (!hasEmail) return
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t border-[var(--border)] bg-[var(--bg-alt)] overflow-hidden">
      <div className="absolute right-0 top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-[var(--accent)]/15 to-transparent hidden lg:block" aria-hidden="true" />
      <div className="container-shell">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={stagger}>
            <motion.p variants={v} className="section-label mb-6">{t.contact.label}</motion.p>
            <motion.h2 variants={v} className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[clamp(2rem,5.5vw,4.2rem)] text-[var(--text)] mb-6">
              <span className="block">{t.contact.headlineA}</span>
              <span className="accent-gradient-text block">{t.contact.headlineB}</span>
            </motion.h2>
            <motion.p variants={v} className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-muted)] max-w-[480px] mb-10">{t.contact.intro}</motion.p>
            <motion.div variants={v} className="space-y-5">
              {hasEmail && (
                <div className="group flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--accent)]"><Mail className="w-4.5 h-4.5" /></div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--text-dim)] mb-1.5">{t.contact.email}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a href={`mailto:${siteConfig.email}`} className="text-[15px] text-[var(--text)] hover:text-[var(--accent)] transition-colors break-all">{siteConfig.email}</a>
                      <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 text-[11px] border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-colors">
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? t.contact.copied : t.contact.copyEmail}
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {hasWhatsApp && (
                <div className="group flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--accent)]"><MessageCircle className="w-4.5 h-4.5" /></div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--text-dim)] mb-1.5">{t.contact.whatsapp}</p>
                    <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[15px] text-[var(--text)] hover:text-[var(--accent)] transition-colors">{t.contact.chatWhatsApp}</a>
                  </div>
                </div>
              )}
              <div className="group flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--accent)]"><MapPin className="w-4.5 h-4.5" /></div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--text-dim)] mb-1.5">{t.contact.location}</p>
                  <p className="text-[15px] text-[var(--text)]">{t.hero.locationShort}</p>
                  <p className="text-[13px] text-[var(--text-muted)] mt-1">{t.contact.locationNote}</p>
                </div>
              </div>
            </motion.div>
            {(hasGitHub || hasLinkedIn) && <motion.div variants={v} className="mt-10 pt-8 border-t border-[var(--border)]">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--text-dim)] mb-4">{t.contact.elsewhere}</p>
              <div className="flex flex-wrap gap-3">
                {hasGitHub && <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-all duration-300"><Github className="w-4 h-4" />GitHub<ArrowUpRight className="w-3.5 h-3.5 opacity-70" /></a>}
                {hasLinkedIn && <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-all duration-300"><Linkedin className="w-4 h-4" />LinkedIn<ArrowUpRight className="w-3.5 h-3.5 opacity-70" /></a>}
              </div>
            </motion.div>}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="bg-[var(--bg-card)] border border-[var(--border-strong)] p-6 sm:p-8 lg:p-9">
            <div className="mb-7">
              <p className="font-display font-bold text-[22px] text-[var(--text)] tracking-[-0.01em] mb-2">{t.contact.formTitle}</p>
              <p className="text-[14px] leading-[1.75] text-[var(--text-muted)]">{t.contact.formSubtitle}</p>
            </div>
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label={t.contact.name} name="name" value={data.name} onChange={set('name')} placeholder={t.contact.namePlaceholder} error={errors.name} autoComplete="name" />
                <Field label={t.contact.yourEmail} name="email" type="email" value={data.email} onChange={set('email')} placeholder={t.contact.emailPlaceholder} error={errors.email} autoComplete="email" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)] mb-2.5">{t.contact.projectType}</span>
                  <select value={data.projectType} onChange={set('projectType')} className="w-full px-4 py-3.5 bg-[var(--bg)]/70 border border-[var(--border-strong)] text-[14px] text-[var(--text)] outline-none transition-all duration-200 focus:border-[var(--accent)]">
                    <option value="">{lang === 'sw' ? 'Chagua aina ya mradi' : 'Select a project type'}</option>
                    {projectTypes.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </label>
                <Field label={t.contact.budget} name="budget" value={data.budget} onChange={set('budget')} placeholder={t.contact.budgetPlaceholder} />
              </div>
              <Field label={t.contact.subject} name="subject" value={data.subject} onChange={set('subject')} placeholder={t.contact.subjectPlaceholder} error={errors.subject} />
              <div>
                <label htmlFor="message" className="block text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)] mb-2.5">{t.contact.message}</label>
                <textarea id="message" name="message" rows={6} value={data.message} onChange={set('message')} placeholder={t.contact.messagePlaceholder}
                  className={`w-full px-4 py-3.5 bg-[var(--bg)]/70 border text-[14px] text-[var(--text)] placeholder:text-[var(--text-dim)] outline-none transition-all duration-200 resize-y min-h-[140px] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30 ${errors.message ? 'border-[#d97070]' : 'border-[var(--border-strong)]'}`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
                {errors.message && <p id="message-error" className="mt-2 text-[12px] text-[#d9a0a0]">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button type="submit" disabled={status.type === 'submitting'} className="accent-action group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[var(--accent)] text-[var(--accent-ink)] text-[13px] font-bold tracking-[0.14em] uppercase hover:brightness-110 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed self-start">
                  {status.type === 'submitting' ? t.contact.sending : t.contact.send}
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
                <p className="text-[12px] text-[var(--text-dim)]">{hasEmail ? t.contact.sendingHintConfigured : t.contact.sendingHintUnconfigured}</p>
              </div>

              {fallback && (
                <div className="space-y-3">
                  <label htmlFor="composed-message" className="block text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)]">{t.contact.message}</label>
                  <textarea id="composed-message" readOnly value={fallback} rows={6} onFocus={(e) => e.currentTarget.select()}
                    className="w-full px-4 py-3 bg-[var(--bg)]/70 border border-[var(--border-strong)] font-mono text-[13px] leading-[1.7] text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)] resize-y min-h-[140px]" />
                  <button type="button" onClick={copyFallback} className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-[12px] font-semibold border border-[var(--border-strong)] text-[var(--text)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 transition-colors">
                    <Copy className="w-3.5 h-3.5" />{t.contact.copyMessage}
                  </button>
                </div>
              )}

              {status.type === 'success' && <div className="flex items-start gap-3 p-4 border border-[var(--accent)]/25 bg-[var(--accent-soft)]/35 text-[14px] text-[var(--text)]"><CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" /><p className="leading-[1.7]">{status.message}</p></div>}
              {status.type === 'error' && <div className="flex items-start gap-3 p-4 border border-[#a65f5f]/30 bg-[#a65f5f]/[0.06] text-[14px] text-[#e8caca]"><AlertCircle className="w-5 h-5 text-[#d9a0a0] shrink-0 mt-0.5" /><p className="leading-[1.7]">{status.message}</p></div>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, value, onChange, placeholder, error, type = 'text', autoComplete }: { label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; error?: string; type?: string; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)] mb-2.5">{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} autoComplete={autoComplete}
        className={`w-full px-4 py-3.5 bg-[var(--bg)]/70 border text-[14px] text-[var(--text)] placeholder:text-[var(--text-dim)] outline-none transition-all duration-200 focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30 ${error ? 'border-[#d97070]' : 'border-[var(--border-strong)]'}`}
        aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} />
      {error && <p id={`${name}-error`} className="mt-2 text-[12px] text-[#d9a0a0]">{error}</p>}
    </div>
  )
}
