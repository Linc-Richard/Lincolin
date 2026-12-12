import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { siteConfig } from '../config/site'
import { usePrefs } from '../config/i18n'
import { Logo } from './Logo'

export function Footer() {
  const { t } = usePrefs()
  const scrollToTop = () => { const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) }
  const hasEmail = Boolean(siteConfig.email); const hasLinkedIn = Boolean(siteConfig.socials.linkedin); const hasGitHub = Boolean(siteConfig.socials.github)
  const navItems = [
    { label: t.nav.home, href: '#home' }, { label: t.nav.about, href: '#about' }, { label: t.nav.skills, href: '#tech' }, { label: t.nav.projects, href: '#projects' }, { label: t.nav.experience, href: '#process' }, { label: t.nav.services, href: '#services' }, { label: t.nav.contact, href: '#contact' },
  ]
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="container-shell py-14 sm:py-16">
        <div className="grid md:grid-cols-[1.1fr_0.7fr_0.7fr] gap-10 lg:gap-16 items-start">
          <div>
            <div className="flex items-center gap-3 mb-5"><Logo size={42} /><div><p className="font-display font-bold text-[18px] tracking-[0.1em] uppercase text-[var(--text)]">Lincoln Richard</p><p className="text-[12px] text-[var(--text-muted)] tracking-wide mt-0.5">{t.hero.title}</p></div></div>
            <p className="text-[16px] leading-[1.8] text-[var(--text-muted)] max-w-[360px] mb-6">{t.footer.tagline}</p>
            <div className="flex items-center gap-3">
              {hasGitHub && <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 inline-flex items-center justify-center border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--accent-ink)] hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300"><Github className="w-4 h-4" /></a>}
              {hasLinkedIn && <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 inline-flex items-center justify-center border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--accent-ink)] hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300"><Linkedin className="w-4 h-4" /></a>}
              {hasEmail && <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="w-10 h-10 inline-flex items-center justify-center border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--accent-ink)] hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300"><Mail className="w-4 h-4" /></a>}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--text-dim)] mb-5">{t.footer.nav}</p>
            <ul className="space-y-3">{navItems.map((item) => (<li key={item.href}><a href={item.href} className="text-[14px] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200" onClick={(e) => { e.preventDefault(); const el = document.getElementById(item.href.replace('#','')); if (el) { const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); history.pushState(null,'',item.href) } }}>{item.label}</a></li>))}</ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--text-dim)] mb-5">{t.footer.details}</p>
            <ul className="space-y-3 text-[14px] text-[var(--text-muted)]"><li>{t.footer.basedIn}</li><li className="text-[var(--text-dim)]">{t.footer.worldwide}</li><li><a href="#contact" className="text-[var(--accent)] hover:underline underline-offset-4" onClick={(e)=>{e.preventDefault(); const el=document.getElementById('contact'); if(el){const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches; el.scrollIntoView({behavior:reduce?'auto':'smooth', block:'start'})}}}>{t.footer.startProject}</a></li></ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <p className="text-[13px] text-[var(--text-dim)]">{t.footer.copyright}</p>
          <button type="button" onClick={scrollToTop} className="group inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors" aria-label={t.footer.backToTop}>
            <span>{t.footer.backToTop}</span><span className="w-10 h-10 inline-flex items-center justify-center border border-[var(--border-strong)] group-hover:border-[var(--accent)]/50 transition-colors"><ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" /></span>
          </button>
        </div>
      </div>
    </footer>
  )
}
