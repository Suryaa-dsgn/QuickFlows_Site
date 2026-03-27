'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp } from '@/lib/motion.config'

const LOGOS = [
  { name: 'HealthStream', style: 'sans'  },
  { name: 'MAXIMUS',      style: 'mono'  },
  { name: 'Kindred',      style: 'serif' },
  { name: 'Amedisys',     style: 'sans'  },
  { name: 'BrightSpring', style: 'sans'  },
  { name: 'CBRE',         style: 'mono'  },
  { name: 'Encompass',    style: 'serif' },
  { name: 'LHC Group',    style: 'sans'  },
]

const FONT_MAP = {
  sans:  { fontFamily: "'Geist', sans-serif",           fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em'  },
  mono:  { fontFamily: "'Courier New', monospace",       fontSize: 13, fontWeight: 700, letterSpacing: '0.02em'   },
  serif: { fontFamily: "'Instrument Serif', serif",     fontSize: 17, fontWeight: 400, letterSpacing: '-0.025em' },
}

// Duplicate for seamless infinite loop
const ALL_LOGOS = [...LOGOS, ...LOGOS]

export function LogoMarquee() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  return (
    <motion.section
      ref={ref}
      id="trust-bar"
      aria-label="Trusted by"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        padding:      '56px 0 64px',
        overflow:     'hidden',
        borderTop:    '1px solid var(--color-border)',
        background:   'var(--color-surface)',
      }}
    >
      {/* Label */}
      <p style={{
        textAlign:      'center',
        fontFamily:     'var(--font-ui)',
        fontSize:       11,
        fontWeight:     500,
        letterSpacing:  '0.07em',
        textTransform:  'uppercase',
        color:          '#C4B5FD',
        marginBottom:   28,
      }}>
        Trusted by operations teams at
      </p>

      {/* Track with edge fade masks */}
      <div
        style={{
          position: 'relative',
          width:    '100%',
          overflow: 'hidden',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
          maskImage:       'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
        className="marquee-track"
      >
        <div className="marquee-inner">
          {ALL_LOGOS.map((logo, i) => (
            <div key={`${logo.name}-${i}`} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              <div
                className="marquee-logo"
                style={{
                  padding:    '0 48px',
                  opacity:    0.38,
                  filter:     'grayscale(1)',
                  userSelect: 'none',
                  cursor:     'default',
                  transition: 'opacity 200ms ease',
                }}
              >
                <span style={{
                  ...FONT_MAP[logo.style as keyof typeof FONT_MAP],
                  color: 'var(--color-ink)',
                  whiteSpace: 'nowrap',
                }}>
                  {logo.name}
                </span>
              </div>
              {/* Divider */}
              <div style={{ width: 1, height: 22, background: 'var(--color-border-mid)', flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0);    }
          to   { transform: translateX(-50%); }
        }
        .marquee-inner {
          display: flex;
          width: max-content;
          animation: marquee-scroll 30s linear infinite;
        }
        .marquee-track:hover .marquee-inner {
          animation-play-state: paused;
        }
        .marquee-track:hover .marquee-logo {
          opacity: 0.55 !important;
        }
      `}</style>
    </motion.section>
  )
}
