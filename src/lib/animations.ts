import type { Variants } from "framer-motion"

/**
 * Animation Token System
 * All durations and easing values reference the global CSS tokens
 * in globals.css for consistency across the site.
 */

/* --- Duration Constants (ms) --- */
export const DURATION_FAST = 0.15
export const DURATION_BASE = 0.2
export const DURATION_SLOW = 0.3
export const DURATION_ENTRANCE = 0.5

/* --- Easing Constants --- */
export const EASE_DEFAULT = [0.25, 0.46, 0.45, 0.94] as const
export const EASE_IN_OUT = "easeInOut" as const
export const EASE_OUT = "easeOut" as const

/**
 * Standard item entrance animation - for Section cards, tool lists, etc.
 */
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_ENTRANCE,
      ease: EASE_DEFAULT,
    },
  },
}

/**
 * Hero area dedicated item entrance animation - larger displacement for emphasis
 */
export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_ENTRANCE,
      ease: EASE_DEFAULT,
    },
  },
}

/**
 * Container stagger rhythm presets
 */
export const STAGGER_PRESETS = {
  /** Hero first screen - slower rhythm, highlighting main visual */
  hero: { staggerChildren: 0.12, delayChildren: 0.1 },

  /** Section blocks - medium rhythm, clear paragraph feel */
  section: { staggerChildren: 0.1, delayChildren: 0.15 },

  /** Card grid - compact rhythm, smooth list feel */
  grid: { staggerChildren: 0.08, delayChildren: 0.1 },

  /** Dense grid - fastest rhythm, many elements entering quickly */
  compact: { staggerChildren: 0.06, delayChildren: 0.05 },
} as const

/**
 * Factory function for creating container variants
 * @param staggerChildren interval between children (seconds)
 * @param delayChildren delay before starting (seconds)
 */
export function createContainerVariants(
  staggerChildren: number,
  delayChildren: number
): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren, delayChildren },
    },
  }
}

/**
 * Page transition variants
 */
export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
}

/**
 * Standard page transition config
 */
export const pageTransitionConfig = {
  duration: DURATION_BASE,
  ease: EASE_IN_OUT,
}

/**
 * Fade animation variants
 */
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

/**
 * Scale fade animation variants - for modals, popovers
 */
export const scaleFadeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: DURATION_BASE, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -8,
    transition: { duration: DURATION_FAST, ease: EASE_IN_OUT },
  },
}
