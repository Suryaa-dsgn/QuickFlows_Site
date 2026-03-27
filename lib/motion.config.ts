// lib/motion.config.ts
// Single source of truth for all animation values across Quickflows

export const dur = {
  instant: 0.08,
  fast:    0.20,
  medium:  0.45,
  slow:    0.75,
  xslow:   1.00,
}

export const ease = {
  primary: [0.16, 1, 0.3, 1]   as const,  // dominant — bottom-to-top reveals
  snappy:  [0.4,  0, 0.2, 1]   as const,  // UI interactions
  smooth:  [0.25, 0.1, 0.25, 1] as const, // gentle transitions
}

export const dist = {
  subtle: 8,
  normal: 24,
  large:  40,
  hero:   56,
}

export const stagger = {
  tight:  0.05,
  normal: 0.08,
  loose:  0.12,
}

export const trigger = {
  standard: 'top 85%',
  early:    'top 90%',
  late:     'top 70%',
}

// Framer Motion variants — reusable across components
export const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0,  transition: { duration: dur.slow, ease: ease.primary } },
}

export const fadeUpStagger = (delay = 0) => ({
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0,  transition: { duration: dur.slow, ease: ease.primary, delay } },
})
