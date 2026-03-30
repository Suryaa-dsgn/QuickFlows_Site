'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { TrendingDown, MessageCircle, Calendar, MapPin, CheckSquare, RefreshCw, Shield } from 'lucide-react'
import {
  BurnoutMockup, StaffAssistMockup, SchedulerMockup,
  VisitVerificationMockup, AutoApprovalMockup, AutoSwapMockup, CredentialingMockup,
} from '@/components/ui/mockups/WorkforceMockups'
import { ease, dur } from '@/lib/motion.config'

/* ── Agent data ── */
const AGENTS = [
  {
    name:       'Staff Burnout Prevention',
    descriptor: 'Proactively stops attrition before it starts',
    icon:       TrendingDown,
    bullets:    ['Detects overtime spikes and schedule overloads', 'Monitors sentiment signals across your workforce', 'Flags high-risk fatigue scenarios before callouts happen', 'Recommends workload redistribution in real time'],
    impact:     'Lower turnover, improved morale, fewer last-minute disruptions',
    Mockup:     BurnoutMockup,
  },
  {
    name:       'StaffAssist',
    descriptor: 'AI assistant every frontline worker can talk to',
    icon:       MessageCircle,
    bullets:    ['Answers schedule & policy queries instantly', 'Accepts PTO requests and shift swap initiations', 'Shows open shifts filtered by eligibility', 'Works via SMS, app, or web — no training needed'],
    impact:     'Reduced coordination friction, empowered staff, improved transparency',
    Mockup:     StaffAssistMockup,
  },
  {
    name:       'Scheduler Assist',
    descriptor: 'Builds optimized schedules before you ask',
    icon:       Calendar,
    bullets:    ['Identifies coverage gaps proactively before shifts start', 'Auto-generates optimized schedules with zero conflicts', 'Recommends best-fit staff by skill, cert & availability', 'Simulates schedule impact before publishing'],
    impact:     'Faster cycles, reduced agency dependency, fewer unfilled shifts',
    Mockup:     SchedulerMockup,
  },
  {
    name:       'Visit Verification',
    descriptor: 'GPS-verified compliance on every visit',
    icon:       MapPin,
    bullets:    ['GPS & time-based EVV validation at every check-in', 'Captures images for additional verification', 'Flags missed or shortened visits before billing syncs', 'Verified data flows directly into billing pipeline'],
    impact:     'Reduced compliance risk, faster reimbursements, fraud prevention',
    Mockup:     VisitVerificationMockup,
  },
  {
    name:       'Auto Approval',
    descriptor: 'Routine approvals that run themselves',
    icon:       CheckSquare,
    bullets:    ['Auto-approves compliant shift interests instantly', 'Handles time-off requests against coverage rules', 'Checks license, overtime, and compliance before approval', 'Escalates only genuine exceptions — zero noise'],
    impact:     'Reduced admin burden, faster decision cycles, standardized governance',
    Mockup:     AutoApprovalMockup,
  },
  {
    name:       'AutoSwap',
    descriptor: 'Optimizes every internal swap intelligently',
    icon:       RefreshCw,
    bullets:    ['Suggests highest-match internal swaps automatically', 'Minimizes overtime across the whole schedule', 'Matches skills, certifications, and unit experience', 'Ensures compliance is verified before confirmation'],
    impact:     'Increased internal utilization, reduced agency cost',
    Mockup:     AutoSwapMockup,
  },
  {
    name:       'Physician Credentialing',
    descriptor: 'Never let a credential expire again',
    icon:       Shield,
    bullets:    ['Tracks license & certification expirations across all providers', 'Verifies credentials against regulatory databases', 'Automates renewal reminders before deadlines', 'Maintains audit-ready documentation at all times'],
    impact:     'Reduced compliance risk, faster onboarding, minimized legal exposure',
    Mockup:     CredentialingMockup,
  },
]

/* ──────────────────────────────────────
   Desktop sticky scroll section
────────────────────────────────────── */
function DesktopStickyScroll() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [prevIdx, setPrevIdx]     = useState(0)

  useEffect(() => {
    // Only run on desktop
    if (window.matchMedia('(max-width: 1023px)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let gsap: typeof import('gsap').default
    let ScrollTrigger: typeof import('gsap/ScrollTrigger').default

    import('gsap').then(g => {
      gsap = g.default
      return import('gsap/ScrollTrigger')
    }).then(st => {
      ScrollTrigger = st.default
      gsap.registerPlugin(ScrollTrigger)

      ScrollTrigger.create({
        trigger:    sectionRef.current,
        start:      'top top+=64', // offset by nav height so content clears the fixed nav
        end:        `+=${AGENTS.length * 100}%`,
        pin:        true,
        pinSpacing: true,
        onUpdate:   (self) => {
          const idx = Math.min(Math.floor(self.progress * AGENTS.length), AGENTS.length - 1)
          setActiveIdx(prev => {
            if (prev !== idx) setPrevIdx(prev)
            return idx
          })
        },
      })
    })

    return () => {
      import('gsap/ScrollTrigger').then(st => {
        st.default.getAll().forEach(t => t.kill())
      })
    }
  }, [])

  const { Mockup } = AGENTS[activeIdx]

  return (
    <div
      ref={sectionRef}
      style={{
        display:    'none',
        height:     '100vh',
        padding:    '0 40px',
        alignItems: 'center',
        maxWidth:   'var(--max-width)',
        margin:     '0 auto',
      }}
      className="workforce-desktop"
    >
      {/* Left — agent tab list */}
      <div style={{ width: '38%', paddingRight: 48, flexShrink: 0 }}>
        <div style={{ marginBottom: 40 }}>
          <div className="section-eyebrow">Workforce Agents</div>
          <h2 style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'clamp(32px, 3.2vw, 46px)',
            fontWeight:    400,
            letterSpacing: '-0.02em',
            lineHeight:    1.1,
            color:         'var(--color-ink)',
          }}>
            Seven agents.<br />
            One workforce that{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>runs itself.</em>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {AGENTS.map((agent, i) => {
            const Icon = agent.icon
            const isActive = i === activeIdx
            return (
              <div
                key={agent.name}
                style={{
                  padding:        '12px 14px',
                  borderRadius:   10,
                  borderLeft:     isActive ? '2px solid var(--color-brand)' : '2px solid transparent',
                  background:     isActive ? 'rgba(107,63,160,0.05)' : 'transparent',
                  opacity:        isActive ? 1 : 0.4,
                  cursor:         'default',
                  display:        'flex',
                  alignItems:     'center',
                  gap:            12,
                  transition:     'opacity 300ms ease, background 300ms ease, border-color 300ms ease',
                }}
              >
                <Icon
                  size={16}
                  color={isActive ? 'var(--color-brand)' : 'var(--color-ink-muted)'}
                  style={{ flexShrink: 0 }}
                />
                <div>
                  <div style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize:   13,
                    fontWeight: isActive ? 600 : 400,
                    color:      isActive ? 'var(--color-ink)' : 'var(--color-ink-muted)',
                    marginBottom: 2,
                  }}>
                    {agent.name}
                  </div>
                  {isActive && (
                    <div style={{ fontSize: 11, color: 'var(--color-ink-faint)' }}>
                      {agent.descriptor}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Right — mockup + info */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20, height: '80vh', maxHeight: 700 }}>
        {/* Mockup crossfade */}
        <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0,  y: -12 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Mockup />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Agent info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`info-${activeIdx}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{
              background:   'var(--color-surface)',
              border:       '1px solid var(--color-border)',
              borderRadius: 14,
              padding:      '20px 24px',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-ink)', marginBottom: 10 }}>
              {AGENTS[activeIdx].name}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {AGENTS[activeIdx].bullets.map(b => (
                <span key={b} style={{
                  fontSize: 11, color: 'var(--color-ink-muted)',
                  background: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 999, padding: '3px 10px',
                }}>
                  {b}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-brand)', fontWeight: 500 }}>
              💼 {AGENTS[activeIdx].impact}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .workforce-desktop { display: flex !important; }
        @media (max-width: 1023px) { .workforce-desktop { display: none !important; } }
      `}</style>
    </div>
  )
}

/* ──────────────────────────────────────
   Mobile swipeable carousel
────────────────────────────────────── */
function MobileCarousel() {
  const [activeIdx, setActiveIdx] = useState(0)
  const dragStart = useRef(0)

  const goTo = (idx: number) => setActiveIdx(Math.max(0, Math.min(AGENTS.length - 1, idx)))

  return (
    <div className="workforce-mobile" style={{ display: 'none', padding: '72px 0 48px' }}>
      <div style={{ textAlign: 'center', padding: '0 24px', marginBottom: 36 }}>
        <div className="section-eyebrow" style={{ marginBottom: 12 }}>Workforce Agents</div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 8vw, 38px)',
          fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.1,
          color: 'var(--color-ink)',
        }}>
          Seven agents.<br />
          <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>One workforce that runs itself.</em>
        </h2>
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragStart={(_, info) => { dragStart.current = info.point.x }}
          onDragEnd={(_, info) => {
            const diff = dragStart.current - info.point.x
            if (diff > 50) goTo(activeIdx + 1)
            else if (diff < -50) goTo(activeIdx - 1)
          }}
          style={{ padding: '0 24px', cursor: 'grab' }}
        >
          {/* Mockup */}
          <div style={{ height: 360, marginBottom: 16 }}>
            {(() => { const { Mockup } = AGENTS[activeIdx]; return <Mockup /> })()}
          </div>

          {/* Info */}
          <div style={{
            background: 'var(--color-surface)', border: '1px solid var(--color-border)',
            borderRadius: 14, padding: '18px 20px',
          }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-ink)', marginBottom: 6 }}>
              {AGENTS[activeIdx].name}
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-ink-muted)', marginBottom: 10 }}>
              {AGENTS[activeIdx].descriptor}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {AGENTS[activeIdx].bullets.map(b => (
                <div key={b} style={{ fontSize: 12, color: 'var(--color-ink-muted)', display: 'flex', gap: 8 }}>
                  <span style={{ color: 'var(--color-brand)', flexShrink: 0 }}>✓</span> {b}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 20 }}>
        {AGENTS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to agent ${i + 1}`}
            style={{
              width: i === activeIdx ? 20 : 6,
              height: 6, borderRadius: 99, border: 'none', cursor: 'pointer',
              background: i === activeIdx ? 'var(--color-brand)' : 'rgba(107,63,160,0.2)',
              transition: 'width 300ms ease, background 300ms ease', padding: 0,
            }}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 1023px) { .workforce-mobile { display: block !important; } }
      `}</style>
    </div>
  )
}

/* ──────────────────────────────────────
   Main export
────────────────────────────────────── */
export function WorkforceAgents() {
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5% 0px' })

  return (
    <motion.section
      ref={ref}
      id="workforce-agents"
      aria-labelledby="workforce-heading"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}
    >
      <DesktopStickyScroll />
      <MobileCarousel />
    </motion.section>
  )
}
