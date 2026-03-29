'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { APARMockup, PaymentCollectionMockup, ContractComplianceMockup, REITDealMockup } from '@/components/ui/mockups/FinancialMockups'
import { ease, dur } from '@/lib/motion.config'

/* ── Agent data ── */
const AGENTS = [
  {
    label:    'AP/AR Matching',
    name:     ['Every payment. Every invoice.', 'Reconciled.'],
    subline:  'Automate payment reconciliation across your entire receivables stack.',
    bullets:  [
      'Matches bank transactions to invoices automatically',
      'Resolves short-pays & deductions without manual intervention',
      'Learns from historical patterns to improve over time',
      'Flags anomalies for human review — nothing slips through',
    ],
    impact:   'Reduced DSO, improved cash visibility, no manual reconciliation',
    cta:      'Learn more',
    href:     '/agents/apar-matching',
    Mockup:   APARMockup,
  },
  {
    label:    'Payment Collection',
    name:     ['Overdue accounts that', 'collect themselves.'],
    subline:  'Intelligent collections and dispute resolution — prioritized, automated, tracked.',
    bullets:  [
      'Prioritizes overdue accounts by risk and recovery likelihood',
      'Automates reminder workflows across email and portal',
      'Classifies dispute types and routes to resolution',
      'Tracks recovery rates and escalates high-risk accounts',
    ],
    impact:   'Improved cash flow, faster dispute closure, reduced collection costs',
    cta:      'Learn more',
    href:     '/agents/payment-collection',
    Mockup:   PaymentCollectionMockup,
  },
  {
    label:    'Contract Compliance',
    name:     ['Every invoice checked against', 'every clause.'],
    subline:  'Extract contract terms, convert to enforceable rules, validate every invoice automatically.',
    bullets:  [
      'Extracts key terms and obligations from contracts',
      'Converts clauses into executable rule trees',
      'Validates every invoice line against contract rules',
      'Flags violations with exact dollar impact before payment',
    ],
    impact:   'Reduced revenue leakage, faster dispute resolution, no manual validation',
    cta:      'Learn more',
    href:     '/agents/contract-compliance',
    Mockup:   ContractComplianceMockup,
  },
  {
    label:    'REIT Deal Qualifier',
    name:     ['Deals screened before', 'you even see them.'],
    subline:  'AI-powered real estate deal screening — IRR, DSCR, cash flow, risk score, all before IC review.',
    bullets:  [
      'Screens deals against your investment criteria automatically',
      'Simulates IRR, DSCR, cap rate, and cash flow scenarios',
      'Runs variance and scenario analysis on key assumptions',
      'Flags red flags and gaps before IC review',
    ],
    impact:   'Faster underwriting, higher-quality pipeline, data-driven decisions',
    cta:      'Learn more',
    href:     '/agents/reit-deal-qualifier',
    Mockup:   REITDealMockup,
  },
]

/* ── Alternating row ── */
function AgentRow({
  agent,
  index,
}: {
  agent: typeof AGENTS[number]
  index: number
}) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })
  const isEven = index % 2 === 0
  const { Mockup } = agent

  const textAnim = {
    hidden:  { opacity: 0, x: isEven ? -40 : 40 },
    visible: { opacity: 1, x: 0, transition: { duration: dur.slow, ease: ease.primary } },
  }
  const imgAnim = {
    hidden:  { opacity: 0, x: isEven ? 40 : -40 },
    visible: { opacity: 1, x: 0, transition: { duration: dur.slow, ease: ease.primary, delay: 0.1 } },
  }

  const textCol = (
    <motion.div
      variants={textAnim}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      style={{
        flex: '0 0 48%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 20,
        padding: isEven ? '0 48px 0 0' : '0 0 0 48px',
      }}
    >
      {/* Eyebrow */}
      <div className="section-eyebrow">{agent.label}</div>

      {/* Agent name (Instrument Serif) */}
      <h3 style={{
        fontFamily:    'var(--font-display)',
        fontSize:      'clamp(24px, 2.5vw, 32px)',
        fontWeight:    400,
        letterSpacing: '-0.02em',
        lineHeight:    1.1,
        color:         'var(--color-ink)',
        margin:        0,
      }}>
        {agent.name[0]}<br />
        <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>{agent.name[1]}</em>
      </h3>

      {/* Subline */}
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 500, lineHeight: 1.65, color: 'var(--color-ink-muted)', margin: 0 }}>
        {agent.subline}
      </p>

      {/* Bullets */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {agent.bullets.map(b => (
          <li key={b} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--color-ink-muted)', lineHeight: 1.5 }}>
            <span style={{ color: 'var(--color-ink-faint)', flexShrink: 0, marginTop: 2 }}>—</span>
            {b}
          </li>
        ))}
      </ul>

      {/* Business Impact */}
      <div style={{
        display:    'flex',
        alignItems: 'flex-start',
        gap:        10,
        padding:    '12px 14px',
        background: 'rgba(5,150,105,0.05)',
        border:     '1px solid rgba(5,150,105,0.15)',
        borderRadius: 10,
      }}>
        <TrendingUp size={15} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
        <span style={{ fontSize: 13, color: '#065F46', lineHeight: 1.5 }}>{agent.impact}</span>
      </div>

      {/* Ghost CTA */}
      <motion.a
        href={agent.href}
        style={{
          display:        'inline-flex',
          alignItems:     'center',
          gap:            6,
          fontSize:       14,
          fontWeight:     500,
          color:          'var(--color-brand)',
          textDecoration: 'none',
          alignSelf:      'flex-start',
        }}
        whileHover="hovered"
        initial="rest"
        animate="rest"
      >
        {agent.cta}
        <motion.span
          variants={{ rest: { x: 0 }, hovered: { x: 4 } }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <ArrowRight size={14} />
        </motion.span>
      </motion.a>
    </motion.div>
  )

  const imgCol = (
    <motion.div
      variants={imgAnim}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'tween', duration: 0.4, ease: ease.primary }}
      style={{ flex: '0 0 52%', minHeight: 380 }}
    >
      <Mockup />
    </motion.div>
  )

  return (
    <div
      ref={ref}
      style={{
        display:        'flex',
        alignItems:     'center',
        minHeight:      480,
        gap:            0,
        padding:        '56px 0',
        borderBottom:   '1px solid var(--color-border)',
      }}
    >
      {isEven ? <>{textCol}{imgCol}</> : <>{imgCol}{textCol}</>}
    </div>
  )
}

/* ── Main section ── */
export function FinancialAgents() {
  const headRef    = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-8% 0px' })

  return (
    <section
      id="financial-agents"
      aria-labelledby="financial-heading"
      style={{ padding: '96px 40px 0', background: 'var(--color-bg)' }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
        {/* Section headline */}
        <motion.div
          ref={headRef}
          style={{ textAlign: 'center', marginBottom: 72 }}
          initial={{ opacity: 0, y: 40 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: dur.slow, ease: ease.primary }}
        >
          <div className="section-eyebrow" style={{ marginBottom: 16 }}>Financial Operations</div>
          <h2
            id="financial-heading"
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
            Four agents that close the books<br />
            before{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>
              you open them.
            </em>
          </h2>
          <p style={{
            fontFamily: 'var(--font-ui)',
            fontSize:   17,
            fontWeight: 400,
            lineHeight: 1.7,
            color:      '#6B7280',
            maxWidth:   480,
            margin:     '0 auto',
          }}>
            From invoice matching to deal screening — Quickflows handles your
            financial operations so your team can focus on decisions, not data entry.
          </p>
        </motion.div>

        {/* Agent rows */}
        {AGENTS.map((agent, i) => (
          <AgentRow key={agent.label} agent={agent} index={i} />
        ))}
      </div>

      {/* Mobile overrides */}
      <style>{`
        @media (max-width: 767px) {
          #financial-agents { padding: 72px 24px 0 !important; }
          #financial-agents [style*="flex: 0 0"] {
            flex: 1 1 100% !important;
            padding: 0 !important;
          }
          #financial-agents > div > div > div {
            flex-direction: column !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </section>
  )
}
