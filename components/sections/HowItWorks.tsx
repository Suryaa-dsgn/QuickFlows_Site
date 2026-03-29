'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Plug, Bot, CheckCircle } from 'lucide-react'
import { ease, dur } from '@/lib/motion.config'

const STEPS = [
  {
    num:   '01',
    icon:  Plug,
    title: 'Connect your systems',
    desc:  'Link your existing scheduling software, ERP, or financial tools in minutes. Quickflows reads your data — no rip-and-replace required.',
  },
  {
    num:   '02',
    icon:  Bot,
    title: 'Agents onboard themselves',
    desc:  'Each agent learns your workflows, compliance rules, and business logic automatically. They flag what they need from you — once. Then they\'re off.',
  },
  {
    num:   '03',
    icon:  CheckCircle,
    title: 'Review, approve, move on',
    desc:  'Your only job is the exceptions. Agents surface what matters, with context, so every decision takes seconds instead of hours.',
  },
]

export function HowItWorks() {
  const headRef    = useRef<HTMLDivElement>(null)
  const cardsRef   = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef,  { once: true, margin: '-8% 0px' })
  const cardsInView = useInView(cardsRef, { once: true, margin: '-8% 0px' })

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      style={{
        padding:    '96px 40px',
        background: 'var(--color-surface)',
        borderTop:  '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>

        {/* Headline */}
        <motion.div
          ref={headRef}
          style={{ textAlign: 'center', marginBottom: 64 }}
          initial={{ opacity: 0, y: 32 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur.slow, ease: ease.primary }}
        >
          <div className="section-eyebrow" style={{ marginBottom: 14 }}>How It Works</div>
          <h2
            id="how-heading"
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
            Set it up once. Let your agents{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>handle the rest.</em>
          </h2>
          <p style={{
            fontFamily: 'var(--font-ui)',
            fontSize:   17,
            lineHeight: 1.7,
            color:      '#6B7280',
            maxWidth:   500,
            margin:     '0 auto',
          }}>
            Getting started with Quickflows takes hours, not months. Your agents
            are live before you finish your first cup of coffee.
          </p>
        </motion.div>

        {/* Cards + connector */}
        <div ref={cardsRef} style={{ position: 'relative' }}>

          {/* Dashed connector line — desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={cardsInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: ease.primary, delay: 0.7 }}
            style={{
              position:        'absolute',
              top:             52,
              left:            '16.5%',
              right:           '16.5%',
              height:          1,
              borderTop:       '1.5px dashed rgba(107,63,160,0.2)',
              transformOrigin: 'left center',
              zIndex:          0,
            }}
            className="hiw-connector"
          />

          {/* 3 cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="hiw-grid">
            {STEPS.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  animate={cardsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.55,
                    ease: ease.primary,
                    delay: 0.3 + i * 0.12,
                  }}
                  style={{
                    background:   'var(--color-surface)',
                    border:       '1px solid var(--color-border)',
                    borderRadius: 16,
                    padding:      '28px 24px',
                    position:     'relative',
                    zIndex:       1,
                    boxShadow:    'var(--shadow-1)',
                  }}
                >
                  {/* Icon circle */}
                  <div style={{
                    width:          44,
                    height:         44,
                    borderRadius:   '50%',
                    background:     'rgba(107,63,160,0.08)',
                    border:         '1px solid rgba(107,63,160,0.12)',
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    marginBottom:   20,
                  }}>
                    <Icon size={18} color="var(--color-brand)" />
                  </div>

                  {/* Step number */}
                  <div style={{
                    fontFamily:    'var(--font-ui)',
                    fontSize:      11,
                    fontWeight:    600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color:         'var(--color-brand)',
                    marginBottom:  10,
                  }}>
                    {step.num}
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      22,
                    fontWeight:    400,
                    letterSpacing: '-0.015em',
                    color:         'var(--color-ink)',
                    lineHeight:    1.15,
                    marginBottom:  12,
                  }}>
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize:   14,
                    fontWeight: 400,
                    lineHeight: 1.7,
                    color:      'var(--color-ink-muted)',
                    margin:     0,
                  }}>
                    {step.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          #how-it-works { padding: 72px 24px !important; }
          .hiw-grid { grid-template-columns: 1fr !important; }
          .hiw-connector { display: none !important; }
        }
      `}</style>
    </section>
  )
}
