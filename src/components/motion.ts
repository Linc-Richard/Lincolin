import { useReducedMotion, type Variants } from 'framer-motion'
export const easeOut = [0.22, 1, 0.36, 1] as const
export function useMotionPrefs() { const reduced = useReducedMotion(); return { reduced } }
export const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut, delay: i * 0.1 } }),
}
export const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } }
export const viewportOnce = { once: true, margin: '-10% 0px -10% 0px' as const }
