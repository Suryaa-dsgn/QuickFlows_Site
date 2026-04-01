'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ease, dur, stagger } from '@/lib/motion.config'

/* ── Data ── */
const WORKFORCE_AGENTS = [
  'StaffAssist',
  'SchedulerAssist',
  'AutoSwap',
  'AutoApproval',
  'Visit Verification',
  'Burnout Prevention',
  'Credentialing',
]

const FINANCIAL_AGENTS = [
  'AP/AR Matching',
  'Payment Collection',
  'Contract Compliance',
  'REIT Deal Qualifier',
]

/* ── Shared card animation variants ── */
const cardVariants = (delay: number) => ({
  hidden:  { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.slow, ease: ease.primary, delay },
  },
})

const chipVariants = (delay: number) => ({
  hidden:  { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.medium, ease: ease.primary, delay },
  },
})

/* ── Vertical Card ── */
function VerticalCard({
  label,
  heading,
  sub,
  agents,
  ctaLabel,
  ctaHref,
  delay,
}: {
  label:    string
  heading:  string
  sub:      string
  agents:   string[]
  ctaLabel: string
  ctaHref:  string
  delay:    number
}) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <motion.div
      ref={ref}
      variants={cardVariants(delay)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ y: -5, boxShadow: '0 24px 80px rgba(107,63,160,0.13)' }}
      transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
      style={{
        flex:         1,
        background:   'var(--color-surface)',
        border:       '1px solid var(--color-border)',
        borderRadius: 16,
        padding:      '32px',
        display:      'flex',
        flexDirection: 'column',
        gap:          20,
        cursor:       'default',
        boxShadow:    'var(--shadow-1)',
        minHeight:    420,
      }}
    >
      {/* Eyebrow */}
      <div style={{
        fontSize:      10,
        fontWeight:    600,
        textTransform: 'uppercase',
        letterSpacing: '0.07em',
        color:         'var(--color-brand)',
      }}>
        {label}
      </div>

      {/* Heading */}
      <h3 style={{
        fontFamily:    'var(--font-display)',
        fontSize:      'clamp(20px, 2vw, 26px)',
        fontWeight:    400,
        letterSpacing: '-0.02em',
        lineHeight:    1.15,
        color:         'var(--color-ink)',
      }}>
        {heading}
      </h3>

      {/* Sub */}
      <p style={{
        fontFamily: 'var(--font-ui)',
        fontSize:   14,
        fontWeight: 400,
        lineHeight: 1.7,
        color:      'var(--color-ink-muted)',
        margin:     0,
      }}>
        {sub}
      </p>

      {/* Agent chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, flex: 1, alignContent: 'flex-start' }}>
        {agents.map((agent, i) => (
          <motion.span
            key={agent}
            variants={chipVariants(delay + 0.2 + i * 0.04)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            style={{
              fontFamily:    'var(--font-ui)',
              fontSize:      11,
              fontWeight:    500,
              color:         'var(--color-ink-muted)',
              background:    'var(--color-bg)',
              border:        '1px solid var(--color-border-mid)',
              borderRadius:  999,
              padding:       '4px 11px',
              whiteSpace:    'nowrap',
            }}
          >
            {agent}
          </motion.span>
        ))}
      </div>

      {/* CTA */}
      <motion.a
        href={ctaHref}
        style={{
          display:        'inline-flex',
          alignItems:     'center',
          gap:            6,
          fontFamily:     'var(--font-ui)',
          fontSize:       14,
          fontWeight:     500,
          color:          'var(--color-brand)',
          textDecoration: 'none',
          marginTop:      'auto',
          paddingTop:     16,
          borderTop:      '1px solid var(--color-border)',
        }}
        whileHover="hovered"
        initial="rest"
        animate="rest"
      >
        {ctaLabel}
        <motion.span
          variants={{ rest: { x: 0 }, hovered: { x: 4 } }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <ArrowRight size={15} />
        </motion.span>
      </motion.a>
    </motion.div>
  )
}

/* ── Main Section ── */
export function PlatformOverview() {
  const headRef    = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-10% 0px' })

  return (
    <section
      id="platform-overview"
      aria-labelledby="platform-heading"
      style={{ padding: '96px 40px' }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>

        {/* Section headline */}
        <motion.div
          ref={headRef}
          style={{ textAlign: 'center', marginBottom: 56 }}
          initial={{ opacity: 0, y: 40 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur.slow, ease: ease.primary }}
        >
          <h2
            id="platform-heading"
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--text-section)',
              fontWeight:    400,
              letterSpacing: '-0.02em',
              lineHeight:    1.1,
              color:         'var(--color-ink)',
              marginBottom:  20,
            }}
          >
            Every operation your business{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>
              can&rsquo;t afford to miss.
            </em>
          </h2>

          <p style={{
            fontFamily: 'var(--font-ui)',
            fontSize:   17,
            fontWeight: 400,
            lineHeight: 1.7,
            color:      '#6B7280',
            maxWidth:   520,
            margin:     '0 auto',
          }}>
            Quickflows brings intelligent automation to two critical areas of
            your business &mdash; the people who run it, and the money that
            flows through it.
          </p>
        </motion.div>

        {/* Cards row */}
        <div
          style={{
            display: 'flex',
            gap:     20,
            alignItems: 'stretch',
          }}
          className="platform-cards"
        >
          <VerticalCard
            label="Workforce Operations"
            heading="7 agents that handle every shift, credential, and staffing decision."
            sub="From the 6am callout to the last shift of the month."
            agents={WORKFORCE_AGENTS}
            ctaLabel="Explore Workforce Agents"
            ctaHref="/solutions/workforce"
            delay={0}
          />

          <VerticalCard
            label="Financial Operations"
            heading="4 agents that close the books before you open them."
            sub="Invoice matching, collections, contract enforcement, deal screening."
            agents={FINANCIAL_AGENTS}
            ctaLabel="Explore Financial Agents"
            ctaHref="/solutions/financial"
            delay={0.08}
          />
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 767px) {
          #platform-overview { padding: 72px 24px !important; }
          .platform-cards { flex-direction: column !important; }
        }
      `}</style>
    </section>
  )
}
