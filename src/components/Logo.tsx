import { useId } from 'react'

type LogoProps = { size?: number; className?: string }
export function Logo({ size = 40, className }: LogoProps) {
  const gradientId = `lr-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="13" y1="13" x2="53" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--accent)" />
          <stop offset=".52" stopColor="var(--accent-blue)" />
          <stop offset="1" stopColor="var(--accent-violet)" />
        </linearGradient>
      </defs>
      <path d="M14 13 L14 51 L33 51" stroke={`url(#${gradientId})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 13 L29 34 L46 13" stroke={`url(#${gradientId})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35 30 L51 51" stroke={`url(#${gradientId})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="53" cy="12" r="4" fill="var(--accent-violet)" />
    </svg>
  )
}
