'use client'

import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ease, dur } from '@/lib/motion.config'

const TABS = ['Healthcare', 'Finance & Real Estate', 'Operations & Logistics']

const INDUSTRIES: Record<string, { name: string; desc: string; href: string }[]> = {
  'Healthcare': [
    { name: 'Hospitals & Health Systems',              desc: 'Workforce scheduling, credentialing, and shift compliance at scale.', href: '/industries/healthcare' },
    { name: 'Home Health & Home Care Agencies',        desc: 'EVV compliance, visit verification, and caregiver scheduling automation.', href: '/industries/healthcare' },
    { name: 'Long-Term Care & Skilled Nursing',        desc: 'Shift coverage, credential tracking, and regulatory compliance.', href: '/industries/healthcare' },
    { name: 'Behavioral Health & Rehabilitation',      desc: 'Staff scheduling and compliance for complex care environments.', href: '/industries/healthcare' },
  ],
  'Finance & Real Estate': [
    { name: 'Revenue Cycle Management Firms',          desc: 'Invoice reconciliation, collections, and contract compliance automated.', href: '/industries/finance' },
    { name: 'SaaS Companies & Services',               desc: 'AP/AR matching and subscription billing dispute resolution.', href: '/industries/finance' },
    { name: 'B2B Manufacturing Enterprises',           desc: 'Contract validation and payment collection at scale.', href: '/industries/finance' },
    { name: 'REITs',                                   desc: 'AI-powered deal screening, underwriting, and portfolio compliance.', href: '/industries/finance' },
  ],
  'Operations & Logistics': [
    { name: 'Large Healthcare Staffing Agencies',      desc: 'Automated candidate matching, compliance, and shift fulfillment.', href: '/industries/operations' },
    { name: 'Airports & Aviation Ground Ops',          desc: 'Shift coverage automation for 24/7 ground operations teams.', href: '/industries/operations' },
    { name: 'Manufacturing Plants',                    desc: 'Workforce scheduling and shift compliance across multiple facilities.', href: '/industries/operations' },
    { name: 'Private Security Services',               desc: 'Guard scheduling, credential verification, and shift coverage.', href: '/industries/operations' },
  ],
}

export function IndustriesSection() {
  const [activeTab, setActiveTab] = useState(TABS[0])
  const headRef    = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-8% 0px' })

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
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
          style={{ textAlign: 'center', marginBottom: 48 }}
          initial={{ opacity: 0, y: 32 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur.slow, ease: ease.primary }}
        >
          <div className="section-eyebrow" style={{ marginBottom: 14 }}>Industries</div>
          <h2
            id="industries-heading"
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--text-section)',
              fontWeight:    400,
              letterSpacing: '-0.02em',
              lineHeight:    1.1,
              color:         'var(--color-ink)',
            }}
          >
            Built for the sectors where operations{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>can&rsquo;t stop.</em>
          </h2>
        </motion.div>

        {/* Tab bar */}
        <div
          className="industries-tab-outer"
          style={{
            display:        'flex',
            justifyContent: 'center',
            marginBottom:   48,
          }}
        >
          <div
            className="industries-tab-inner"
            style={{
              display:      'inline-flex',
              background:   'var(--color-bg)',
              border:       '1px solid var(--color-border)',
              borderRadius: 12,
              padding:      4,
              gap:          0,
              position:     'relative',
            }}
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    position:     'relative',
                    fontFamily:   'var(--font-ui)',
                    fontSize:     13,
                    fontWeight:   isActive ? 600 : 400,
                    color:        isActive ? '#fff' : 'var(--color-ink-muted)',
                    background:   'transparent',
                    border:       'none',
                    borderRadius: 8,
                    padding:      '9px 20px',
                    cursor:       'pointer',
                    transition:   'color 200ms ease',
                    zIndex:       1,
                    whiteSpace:   'nowrap',
                  }}
                  aria-selected={isActive}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-pill"
                      style={{
                        position:     'absolute',
                        inset:        0,
                        background:   'var(--color-brand)',
                        borderRadius: 8,
                        zIndex:       -1,
                      }}
                      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    />
                  )}
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

        {/* Industry cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}
            className="industry-grid"
          >
            {INDUSTRIES[activeTab].map((industry, i) => (
              <motion.a
                key={industry.name}
                href={industry.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur.medium, ease: ease.primary, delay: i * 0.08 }}
                whileHover={{ y: -5, boxShadow: '0 16px 48px rgba(107,63,160,0.10)' }}
                style={{
                  background:     'var(--color-surface)',
                  border:         '1px solid var(--color-border)',
                  borderRadius:   16,
                  padding:        '24px 28px',
                  textDecoration: 'none',
                  display:        'flex',
                  flexDirection:  'column',
                  gap:            12,
                  boxShadow:      'var(--shadow-1)',
                  transition:     'box-shadow 200ms ease',
                  cursor:         'pointer',
                }}
              >
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, color: 'var(--color-ink)' }}>
                  {industry.name}
                </div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: 1.6, color: 'var(--color-ink-muted)', flex: 1 }}>
                  {industry.desc}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 500, color: 'var(--color-brand)' }}>
                  Learn more <ArrowRight size={13} />
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 767px) {
          #industries { padding: 72px 24px !important; }
          .industry-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
