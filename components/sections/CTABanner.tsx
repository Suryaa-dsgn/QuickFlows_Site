'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { ease, dur, stagger } from '@/lib/motion.config'

const TRUST_PILLS = [
  '✓ No credit card required',
  '✓ Live in 24 hours',
  '✓ 678-267-0106',
]

export function CTABanner() {
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-25% 0px' })

  const containerVariants = {
    hidden:  {},
    visible: { transition: { staggerChildren: stagger.normal } },
  }
  const itemVariants = {
    hidden:  { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: ease.primary } },
  }

  return (
    <section
      ref={ref}
      id="cta"
      aria-label="Get started with Quickflows"
      style={{
        padding:    '96px 40px',
        background: 'var(--color-bg)',
        borderTop:  '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            background:   'var(--color-surface)',
            border:       '1px solid rgba(107,63,160,0.10)',
            borderRadius: 24,
            padding:      '72px 48px',
            textAlign:    'center',
            boxShadow:    'var(--shadow-2)',
          }}
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} style={{ marginBottom: 24 }}>
            <div className="pill-brand" style={{ display: 'inline-flex' }}>
              <span className="pill-dot" />
              Get started
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'clamp(38px, 4vw, 60px)',
              fontWeight:    400,
              letterSpacing: '-0.025em',
              lineHeight:    1.06,
              color:         'var(--color-ink)',
              marginBottom:  20,
              maxWidth:      700,
              margin:        '0 auto 20px',
            }}
          >
            From the 6am callout to the month-end close &mdash;{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>handled.</em>
          </motion.h2>

          {/* Sub */}
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily:  'var(--font-ui)',
              fontSize:    17,
              fontWeight:  400,
              lineHeight:  1.7,
              color:       '#6B7280',
              maxWidth:    480,
              margin:      '0 auto 36px',
            }}
          >
            Book a 20-minute demo and see three Quickflows agents working live
            in your operational context.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}
          >
            <motion.a
              href="/contact"
              className="btn btn-primary"
              style={{ fontSize: 15, padding: '14px 32px' }}
              whileHover={{ y: -1, boxShadow: '0 8px 24px rgba(107,63,160,0.30)' }}
              transition={{ duration: 0.15 }}
            >
              Book a demo
            </motion.a>
            <motion.a
              href="/contact"
              className="btn btn-ghost"
              style={{ fontSize: 15, padding: '14px 24px' }}
              whileHover="hovered"
              initial="rest"
              animate="rest"
            >
              Talk to sales
              <motion.span
                variants={{ rest: { x: 0 }, hovered: { x: 4 } }}
                transition={{ duration: 0.2 }}
                style={{ display: 'inline-flex', alignItems: 'center', marginLeft: 6 }}
              >
                <ArrowRight size={15} />
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Trust pills */}
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 20 }}
          >
            {TRUST_PILLS.map(pill => (
              <span key={pill} style={{
                fontFamily: 'var(--font-ui)',
                fontSize:   13,
                fontWeight: 400,
                color:      'var(--color-ink-muted)',
                display:    'flex',
                alignItems: 'center',
                gap:        6,
              }}>
                {pill}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          #cta { padding: 56px 20px !important; }
          #cta > div > div { padding: 48px 24px !important; border-radius: 16px !important; }
        }
      `}</style>
    </section>
  )
}
