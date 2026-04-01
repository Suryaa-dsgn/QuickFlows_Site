'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import {
  BurnoutMockup, StaffAssistMockup, SchedulerMockup,
  VisitVerificationMockup, AutoApprovalMockup, AutoSwapMockup, CredentialingMockup,
} from '@/components/ui/mockups/WorkforceMockups'
import { ease, dur } from '@/lib/motion.config'

/* ── Agent data ── */
const AGENTS = [
  {
    label:   'Staff Burnout Prevention',
    name:    ['Catch attrition before it', 'becomes a callout.'],
    subline: 'Proactively detect fatigue, overtime spikes, and morale risks before they cost you a shift.',
    bullets: [
      'Detects overtime spikes and schedule overloads automatically',
      'Monitors sentiment signals across your workforce',
      'Flags high-risk fatigue scenarios before callouts happen',
      'Recommends workload redistribution in real time',
    ],
    impact: 'Lower turnover, improved morale, fewer last-minute disruptions',
    cta:    'Learn more',
    href:   '#workforce-agents',
    Mockup: BurnoutMockup,
  },
  {
    label:   'StaffAssist',
    name:    ['An AI assistant every frontline', 'worker can talk to.'],
    subline: 'Answer schedule queries, accept swap requests, and surface open shifts — no training needed.',
    bullets: [
      'Answers schedule & policy queries instantly',
      'Accepts PTO requests and shift swap initiations',
      'Shows open shifts filtered by eligibility',
      'Works via SMS, app, or web — no training needed',
    ],
    impact: 'Reduced coordination friction, empowered staff, improved transparency',
    cta:    'Learn more',
    href:   '#workforce-agents',
    Mockup: StaffAssistMockup,
  },
  {
    label:   'Scheduler Assist',
    name:    ['Optimized schedules built', 'before you ask.'],
    subline: 'Identify coverage gaps, generate conflict-free schedules, and simulate impact before publishing.',
    bullets: [
      'Identifies coverage gaps proactively before shifts start',
      'Auto-generates optimized schedules with zero conflicts',
      'Recommends best-fit staff by skill, cert & availability',
      'Simulates schedule impact before publishing',
    ],
    impact: 'Faster cycles, reduced agency dependency, fewer unfilled shifts',
    cta:    'Learn more',
    href:   '#workforce-agents',
    Mockup: SchedulerMockup,
  },
  {
    label:   'Visit Verification',
    name:    ['GPS-verified compliance', 'on every visit.'],
    subline: 'EVV validation at every check-in — flags missed visits before billing syncs, every time.',
    bullets: [
      'GPS & time-based EVV validation at every check-in',
      'Captures images for additional verification',
      'Flags missed or shortened visits before billing syncs',
      'Verified data flows directly into billing pipeline',
    ],
    impact: 'Reduced compliance risk, faster reimbursements, fraud prevention',
    cta:    'Learn more',
    href:   '#workforce-agents',
    Mockup: VisitVerificationMockup,
  },
  {
    label:   'Auto Approval',
    name:    ['Routine approvals that', 'run themselves.'],
    subline: 'Compliant shift interests, time-off requests, and license checks — handled without a human in the loop.',
    bullets: [
      'Auto-approves compliant shift interests instantly',
      'Handles time-off requests against coverage rules',
      'Checks license, overtime, and compliance before approval',
      'Escalates only genuine exceptions — zero noise',
    ],
    impact: 'Reduced admin burden, faster decision cycles, standardized governance',
    cta:    'Learn more',
    href:   '#workforce-agents',
    Mockup: AutoApprovalMockup,
  },
  {
    label:   'AutoSwap',
    name:    ['Every internal swap,', 'optimized intelligently.'],
    subline: 'Suggest highest-match swaps, minimize overtime, and verify compliance — before confirmation.',
    bullets: [
      'Suggests highest-match internal swaps automatically',
      'Minimizes overtime across the whole schedule',
      'Matches skills, certifications, and unit experience',
      'Ensures compliance is verified before confirmation',
    ],
    impact: 'Increased internal utilization, reduced agency cost',
    cta:    'Learn more',
    href:   '#workforce-agents',
    Mockup: AutoSwapMockup,
  },
  {
    label:   'Physician Credentialing',
    name:    ['Never let a credential', 'expire again.'],
    subline: 'Track license expirations, verify against databases, automate renewals, stay audit-ready.',
    bullets: [
      'Tracks license & certification expirations across all providers',
      'Verifies credentials against regulatory databases',
      'Automates renewal reminders before deadlines',
      'Maintains audit-ready documentation at all times',
    ],
    impact: 'Reduced compliance risk, faster onboarding, minimized legal exposure',
    cta:    'Learn more',
    href:   '#workforce-agents',
    Mockup: CredentialingMockup,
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
      className="financial-text"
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
      className="financial-img"
      style={{ flex: '0 0 52%', minHeight: 380 }}
    >
      <Mockup />
    </motion.div>
  )

  return (
    <div
      ref={ref}
      className="financial-row"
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
export function WorkforceAgents() {
  const headRef    = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-8% 0px' })

  return (
    <section
      id="workforce-agents"
      aria-labelledby="workforce-heading"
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
          <div className="section-eyebrow" style={{ marginBottom: 16 }}>Workforce Operations</div>
          <h2
            id="workforce-heading"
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
            Seven agents that handle every shift,<br />
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>
              credential, and staffing decision.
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
            From the 6am callout to the last credential renewal — Quickflows handles your
            workforce operations so your team can focus on people, not paperwork.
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
          #workforce-agents { padding: 72px 24px 0 !important; }
        }
      `}</style>
    </section>
  )
}
