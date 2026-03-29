'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ease, dur } from '@/lib/motion.config'

const STATS = [
  { number: 28, suffix: 's',  label: 'Average fill time',   sub: 'From open shift detected to caregiver confirmed' },
  { number: 94, suffix: '%',  label: 'Compliance rate',      sub: 'EVV visits validated without manual intervention' },
  { number: 60, suffix: '%',  label: 'Less admin time',      sub: 'Hours reclaimed weekly per operations manager' },
]

/* ─── Count-up hook ─── */
function useCountUp(target: number, durationMs: number, active: boolean) {
  const [count, setCount] = useState(0)
  const rafRef  = useRef<number | null>(null)
  const hasRun  = useRef(false)

  useEffect(() => {
    if (!active || hasRun.current) return
    hasRun.current = true

    // Skip animation if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target)
      return
    }

    let startTime: number | null = null

    const tick = (now: number) => {
      if (!startTime) startTime = now
      const elapsed  = now - startTime
      const progress = Math.min(elapsed / durationMs, 1)

      // power2.out easing: fast start, slow finish — feels like a dialer
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [active, target, durationMs])

  return count
}

/* ─── Individual stat card ─── */
function StatCard({
  stat,
  index,
  inView,
}: {
  stat: typeof STATS[number]
  index: number
  inView: boolean
}) {
  // Each card gets a slightly different duration for natural feel
  const durations = [1600, 2000, 1800]
  const count = useCountUp(stat.number, durations[index], inView)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: dur.slow,
        ease: ease.primary,
        delay: index * 0.10,
      }}
      style={{
        background:   'var(--color-surface)',
        border:       '1px solid var(--color-border)',
        borderRadius: 16,
        padding:      '40px 32px',
        textAlign:    'center',
        boxShadow:    'var(--shadow-1)',
        position:     'relative',
        overflow:     'hidden',
      }}
    >
      {/* Subtle top accent line */}
      <div style={{
        position:  'absolute',
        top:       0,
        left:      '20%',
        right:     '20%',
        height:    2,
        background:'var(--color-brand)',
        borderRadius: '0 0 4px 4px',
        opacity:   inView ? 0.4 : 0,
        transition:'opacity 600ms ease',
      }} />

      {/* The big counting number */}
      <div
        style={{
          marginBottom:  10,
          lineHeight:    1,
          letterSpacing: '-0.03em',
          display:       'flex',
          alignItems:    'baseline',
          justifyContent:'center',
          gap:           2,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize:   'clamp(56px, 6vw, 88px)',
            fontWeight: 400,
            color:      'var(--color-ink)',
          }}
        >
          {count}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize:   'clamp(40px, 4.5vw, 66px)',
            fontWeight: 400,
            color:      'var(--color-brand)',
          }}
        >
          {stat.suffix}
        </span>
      </div>

      {/* Label */}
      <div style={{
        fontFamily:   'var(--font-ui)',
        fontSize:     14,
        fontWeight:   600,
        color:        'var(--color-ink)',
        marginBottom: 8,
        letterSpacing:'-0.01em',
      }}>
        {stat.label}
      </div>

      {/* Sub */}
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize:   13,
        lineHeight: 1.6,
        color:      'var(--color-ink-muted)',
      }}>
        {stat.sub}
      </div>
    </motion.div>
  )
}

/* ─── Main section ─── */
export function StatsSection() {
  // Use a tighter margin so the trigger only fires when
  // the cards actually scroll into view — not on page load
  const sectionRef = useRef<HTMLElement>(null)
  const headRef    = useRef<HTMLDivElement>(null)

  const inView     = useInView(sectionRef, {
    once:   true,
    amount: 0.35,   // 35% of the section must be visible
  })
  const headInView = useInView(headRef, {
    once:   true,
    amount: 0.5,
  })

  return (
    <section
      ref={sectionRef}
      id="stats"
      aria-labelledby="stats-heading"
      style={{
        padding:    '96px 40px',
        background: 'var(--color-bg)',
        borderTop:  '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>

        {/* Headline */}
        <motion.div
          ref={headRef}
          style={{ textAlign: 'center', marginBottom: 56 }}
          initial={{ opacity: 0, y: 32 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur.slow, ease: ease.primary }}
        >
          <h2
            id="stats-heading"
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--text-section)',
              fontWeight:    400,
              letterSpacing: '-0.02em',
              lineHeight:    1.1,
              color:         'var(--color-ink)',
            }}
          >
            The numbers that matter to the{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>
              people running operations.
            </em>
          </h2>
        </motion.div>

        {/* Stat cards — count-up fires when inView becomes true */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}
          className="stats-grid"
        >
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          #stats { padding: 72px 24px !important; }
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
