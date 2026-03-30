'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ease, dur } from '@/lib/motion.config'

const TESTIMONIALS = [
  {
    quote: '"We used to spend 45 minutes every morning scrambling for shift coverage. Quickflows catches the gap at 5:47am and has it filled before I\'m at my desk."',
    name:  'Sarah M.',
    role:  'Director of Operations, Regional Home Health Agency',
    initials: 'SM',
    color: '#6B3FA0',
  },
  {
    quote: '"The contract compliance agent found $84,000 in billing discrepancies in the first month. That\'s not a feature — that\'s a full-time hire."',
    name:  'James R.',
    role:  'CFO, B2B Logistics Company',
    initials: 'JR',
    color: '#3B82F6',
  },
  {
    quote: '"Credentialing used to be a full-time job for someone on my team. Now they get a weekly digest and approve renewals in five minutes."',
    name:  'Dr. Priya K.',
    role:  'Medical Director, Health System Group',
    initials: 'PK',
    color: '#10B981',
  },
]

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [direction, setDirection] = useState(1)
  const headRef    = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-8% 0px' })
  const dragStart  = useRef(0)

  const go = (newIdx: number) => {
    const bounded = Math.max(0, Math.min(TESTIMONIALS.length - 1, newIdx))
    setDirection(newIdx > activeIdx ? 1 : -1)
    setActiveIdx(bounded)
  }

  const variants = {
    enter:   (dir: number) => ({ opacity: 0, x: dir * 60, scale: 0.96 }),
    center:  { opacity: 1, x: 0, scale: 1 },
    exit:    (dir: number) => ({ opacity: 0, x: -dir * 40, scale: 0.97 }),
  }

  const t = TESTIMONIALS[activeIdx]

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      style={{
        padding:    '96px 40px',
        background: 'var(--color-bg)',
        borderTop:  '1px solid var(--color-border)',
        overflow:   'hidden',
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
          <div className="section-eyebrow" style={{ marginBottom: 14 }}>Social Proof</div>
          <h2
            id="testimonials-heading"
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--text-section)',
              fontWeight:    400,
              letterSpacing: '-0.02em',
              lineHeight:    1.1,
              color:         'var(--color-ink)',
            }}
          >
            What operators say when the phone{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>stops ringing.</em>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div style={{ position: 'relative' }}>

          {/* Edge fades */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, background: 'linear-gradient(90deg, var(--color-bg), transparent)', zIndex: 2, pointerEvents: 'none' }} className="edge-fade-l" />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, background: 'linear-gradient(-90deg, var(--color-bg), transparent)', zIndex: 2, pointerEvents: 'none' }} className="edge-fade-r" />

          {/* Card */}
          <div style={{ padding: '0 80px', overflow: 'hidden' }} className="testimonial-track">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={activeIdx}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: ease.primary }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragStart={(_: unknown, info: { point: { x: number } }) => { dragStart.current = info.point.x }}
                onDragEnd={(_: unknown, info: { point: { x: number } }) => {
                  const diff = dragStart.current - info.point.x
                  if (diff > 50) go(activeIdx + 1)
                  else if (diff < -50) go(activeIdx - 1)
                }}
                className="testimonial-card"
                style={{
                  background:   'var(--color-surface)',
                  border:       '1px solid var(--color-border)',
                  borderRadius: 16,
                  padding:      '40px 48px',
                  cursor:       'grab',
                  maxWidth:     720,
                  margin:       '0 auto',
                  boxShadow:    'var(--shadow-2)',
                }}
                whileTap={{ cursor: 'grabbing' }}
              >
                {/* Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: ease.primary }}
                  style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      'clamp(16px, 2vw, 20px)',
                    fontWeight:    400,
                    lineHeight:    1.65,
                    color:         'var(--color-ink)',
                    marginBottom:  32,
                    fontStyle:     'normal',
                  }}
                >
                  {t.quote}
                </motion.blockquote>

                {/* Attribution */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15, ease: ease.primary }}
                  style={{ display: 'flex', alignItems: 'center', gap: 14 }}
                >
                  {/* Avatar */}
                  <div style={{
                    width:          44,
                    height:         44,
                    borderRadius:   '50%',
                    background:     t.color,
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    fontSize:       13,
                    fontWeight:     700,
                    color:          '#fff',
                    flexShrink:     0,
                    letterSpacing:  '0.02em',
                  }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--color-ink)' }}>{t.name}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--color-ink-muted)', marginTop: 2 }}>{t.role}</div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / Next arrows */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 28 }}>
            <motion.button
              onClick={() => go(activeIdx - 1)}
              whileHover={{ x: -4 }}
              transition={{ duration: 0.15 }}
              disabled={activeIdx === 0}
              aria-label="Previous testimonial"
              style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: activeIdx === 0 ? 'not-allowed' : 'pointer',
                opacity: activeIdx === 0 ? 0.3 : 1,
              }}
            >
              <ChevronLeft size={16} color="var(--color-ink-muted)" />
            </motion.button>

            {/* Dots */}
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                style={{
                  width: i === activeIdx ? 20 : 6,
                  height: 6, borderRadius: 99, border: 'none',
                  cursor: 'pointer', padding: 0,
                  background: i === activeIdx ? 'var(--color-brand)' : 'rgba(107,63,160,0.2)',
                  transition: 'width 300ms ease, background 300ms ease',
                }}
              />
            ))}

            <motion.button
              onClick={() => go(activeIdx + 1)}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.15 }}
              disabled={activeIdx === TESTIMONIALS.length - 1}
              aria-label="Next testimonial"
              style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: activeIdx === TESTIMONIALS.length - 1 ? 'not-allowed' : 'pointer',
                opacity: activeIdx === TESTIMONIALS.length - 1 ? 0.3 : 1,
              }}
            >
              <ChevronRight size={16} color="var(--color-ink-muted)" />
            </motion.button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          #testimonials { padding: 72px 24px !important; }
          .testimonial-track { padding: 0 !important; }
          .edge-fade-l, .edge-fade-r { display: none !important; }
          #testimonials blockquote { font-size: 16px !important; padding: 28px !important; }
        }
      `}</style>
    </section>
  )
}
