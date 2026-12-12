import { Moon, Sun } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { usePrefs, type Theme } from '../config/i18n'

const options: { value: Theme; icon: typeof Sun; labelKey: 'light' | 'dark' }[] = [
  { value: 'light', icon: Sun, labelKey: 'light' },
  { value: 'dark', icon: Moon, labelKey: 'dark' },
]

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, setTheme, t, lang } = usePrefs()
  const reduced = useReducedMotion()

  const labelFor = (v: Theme) => {
    if (v === 'light') return lang === 'sw' ? 'Hali ya mwanga' : 'Light mode'
    return lang === 'sw' ? 'Hali ya giza' : 'Dark mode'
  }

  return (
    <div
      className={`segmented-bar ${className}`}
      role="radiogroup"
      aria-label={t.controls.theme}
    >
      {options.map((opt) => {
        const active = theme === opt.value
        const Icon = opt.icon
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={labelFor(opt.value)}
            title={labelFor(opt.value)}
            onClick={() => setTheme(opt.value)}
            className={`segmented-option ${active ? 'is-active' : ''}`}
          >
            {active && (
              <motion.span
                layoutId="theme-seg-indicator"
                className="segmented-indicator"
                aria-hidden="true"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 35, mass: 0.6 }}
              />
            )}
            <span className="segmented-option-inner">
              <Icon className="w-[15px] h-[15px]" />
            </span>
          </button>
        )
      })}
    </div>
  )
}
