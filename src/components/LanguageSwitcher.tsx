import { motion, useReducedMotion } from 'framer-motion'
import { usePrefs, type Lang } from '../config/i18n'

const options: { code: Lang; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'sw', short: 'SW', label: 'Kiswahili' },
]

export function LanguageSwitcher({ align = 'right' }: { align?: 'left' | 'right' }) {
  const { lang, setLang, t } = usePrefs()
  const reduced = useReducedMotion()

  return (
    <div
      className={`segmented-bar ${align === 'left' ? '' : ''}`}
      role="radiogroup"
      aria-label={t.controls.language}
    >
      {options.map((opt) => {
        const active = lang === opt.code
        return (
          <button
            key={opt.code}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={opt.label}
            title={opt.label}
            onClick={() => setLang(opt.code)}
            className={`segmented-option segmented-option-text ${active ? 'is-active' : ''}`}
          >
            {active && (
              <motion.span
                layoutId="lang-seg-indicator"
                className="segmented-indicator"
                aria-hidden="true"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 35, mass: 0.6 }}
              />
            )}
            <span className="segmented-option-inner">
              <span className="segmented-text">{opt.short}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
