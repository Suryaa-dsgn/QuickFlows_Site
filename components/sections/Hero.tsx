'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ease, dur, stagger } from '@/lib/motion.config'
import { OperationsDashboard } from '@/components/ui/OperationsDashboard'
import { FlickeringGrid } from '@/components/ui/FlickeringGrid'

const CYCLING_WORDS = [
  'Cover open shifts',
  'Reconcile invoices',
  'Verify credentials',
  'Collect payments',
  'Screen REIT deals',
]

export function Hero() {
  const [cycleIdx, setCycleIdx] = useState(0)
  const [exiting,  setExiting]  = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setExiting(true)
      setTimeout(() => {
        setCycleIdx(i => (i + 1) % CYCLING_WORDS.length)
        setExiting(false)
      }, 280)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  const containerVariants = {
    hidden:  {},
    visible: { transition: { staggerChildren: stagger.normal } },
  }

  const itemVariants = {
    hidden:  { opacity: 0, filter: 'blur(14px)', y: 10 },
    visible: {
      opacity: 1,
      filter:  'blur(0px)',
      y:       0,
      transition: { duration: 0.85, ease: ease.primary },
    },
  }

  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{
        position:       'relative',
        minHeight:      '100vh',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'flex-start',
        padding:        '96px 40px 0',
        textAlign:      'center',
        overflow:       'hidden',
      }}
    >
      {/* ── Flickering grid background ── */}
      <div
        aria-hidden="true"
        style={{
          position:   'absolute',
          inset:      0,
          zIndex:     0,
          /* Radial gradient mask — bright centre, fades to transparent at edges */
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, white 10%, transparent 90%)',
          maskImage:       'radial-gradient(ellipse 80% 60% at 50% 40%, white 10%, transparent 90%)',
        }}
      >
        <FlickeringGrid
          color="#6B3FA0"
          maxOpacity={0.12}
          flickerChance={0.08}
          squareSize={4}
          gridGap={5}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* ── All hero content sits above the grid ── */}
      <motion.div
        style={{
          position:       'relative',
          zIndex:         1,
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          width:          '100%',
        }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow pill */}
        <motion.div variants={itemVariants} style={{ marginBottom: 20 }}>
          <div className="pill-brand">
            <span className="pill-dot" aria-hidden="true" />
            11 agents running across your operations now
          </div>
        </motion.div>

        {/* H1 */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'var(--text-hero)',
            fontWeight:    400,
            letterSpacing: '-0.025em',
            lineHeight:    1.06,
            color:         'var(--color-ink)',
            maxWidth:      900,
            marginBottom:  18,
          }}
        >
          When operations break,<br />
          they&rsquo;re already{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>handled.</em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          style={{
            fontFamily:   'var(--font-ui)',
            fontSize:     17,
            fontWeight:   400,
            lineHeight:   1.7,
            color:        '#6B7280',
            maxWidth:     520,
            marginBottom: 16,
          }}
        >
          Quickflows agents run across your workforce and your finances —
          catching missed shifts, flagging credential expirations, reconciling
          invoices, resolving disputes. Before anyone picks up a phone.
        </motion.p>

        {/* Cycling label */}
        <motion.div
          variants={itemVariants}
          style={{
            height:         34,
            marginBottom:   24,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            overflow:       'hidden',
          }}
        >
          <div
            className="hero-cycling-pill"
            style={{
              display:      'inline-flex',
              alignItems:   'center',
              gap:          8,
              fontFamily:   'var(--font-ui)',
              fontSize:     13,
              fontWeight:   500,
              color:        'var(--color-ink-muted)',
              background:   'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(8px)',
              border:       '1px solid var(--color-border-mid)',
              borderRadius: 999,
              padding:      '6px 16px',
              opacity:      exiting ? 0 : 1,
              transform:    exiting ? 'translateY(-10px)' : 'translateY(0)',
              transition:   'opacity 0.25s ease, transform 0.25s cubic-bezier(0.4,0,0.2,1)',
            }}
            aria-live="polite"
            aria-atomic="true"
          >
            <span style={{ color: 'var(--color-ink-faint)' }}>↳</span>
            <span className="hero-cycling-label">Agents working right now:</span>
            <strong style={{ color: 'var(--color-ink)' }}>{CYCLING_WORDS[cycleIdx]}</strong>
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          style={{
            display:        'flex',
            alignItems:     'center',
            gap:            12,
            justifyContent: 'center',
            marginBottom:   40,
            flexWrap:       'wrap',
          }}
        >
          <a href="#demo" className="btn btn-primary" id="hero-cta-primary">
            Book a 20-min demo
          </a>
          <a href="#video" className="btn btn-ghost" id="hero-cta-secondary">
            <span aria-hidden="true">▷</span> See it in action
          </a>
        </motion.div>

        {/* Dashboard panel */}
        <motion.div
          variants={{
            hidden:  { opacity: 0, y: 32, scale: 0.97 },
            visible: { opacity: 1, y: 0,  scale: 1,
              transition: { duration: dur.xslow, ease: ease.primary } },
          }}
          style={{ width: '100%', maxWidth: 1000 }}
          id="hero-visual"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
          >
            <div className="hero-dash-scale">
              <OperationsDashboard />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Mobile & tablet overrides */}
      <style>{`
        /* ── Tablet ── */
        @media (max-width: 1023px) {
          #hero { padding: 96px 32px 0 !important; }
        }

        /* ── Mobile ── */
        @media (max-width: 767px) {
          #hero { padding: 96px 20px 48px !important; }

          /* Headline */
          #hero h1 {
            font-size: clamp(34px, 9vw, 46px) !important;
            line-height: 1.08 !important;
            margin-bottom: 14px !important;
          }

          /* Subtext */
          #hero p {
            font-size: 15px !important;
            line-height: 1.65 !important;
            max-width: 100% !important;
            margin-bottom: 14px !important;
          }

          /* Cycling pill — shrink text slightly */
          .hero-cycling-pill {
            font-size: 12px !important;
            padding: 5px 12px !important;
            gap: 6px !important;
          }

          /* CTAs — full width, stacked */
          #hero-cta-primary,
          #hero-cta-secondary {
            width: 100% !important;
            justify-content: center !important;
          }
        }

        /* ── Very small phones (< 380px) ── */
        @media (max-width: 380px) {
          #hero h1 { font-size: clamp(30px, 8vw, 34px) !important; }
          /* Hide the static label text, keep only the cycling word */
          .hero-cycling-label { display: none !important; }
        }
      `}</style>
    </section>
  )
}
