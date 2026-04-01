'use client'

import { motion } from 'framer-motion'
import { ease, stagger } from '@/lib/motion.config'
import { FlickeringGrid } from '@/components/ui/FlickeringGrid'

export interface PageHeroProps {
  eyebrow:          string
  headingLine1:     string
  headingEmphasis:  string   // italic purple word / phrase
  subheading:       string
  primaryCTA?:      { label: string; href: string }
  secondaryCTA?:    { label: string; href: string }
}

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

export function PageHero({
  eyebrow,
  headingLine1,
  headingEmphasis,
  subheading,
  primaryCTA,
  secondaryCTA,
}: PageHeroProps) {
  return (
    <section
      style={{
        position:       'relative',
        minHeight:       480,
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        paddingTop:     'calc(var(--nav-h) + 72px)',
        paddingBottom:  72,
        paddingLeft:    40,
        paddingRight:   40,
        textAlign:      'center',
        overflow:       'hidden',
      }}
    >
      {/* Flickering grid background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset:    0,
          zIndex:   0,
          WebkitMaskImage: 'radial-gradient(ellipse 70% 50% at 50% 40%, white 10%, transparent 90%)',
          maskImage:       'radial-gradient(ellipse 70% 50% at 50% 40%, white 10%, transparent 90%)',
        }}
      >
        <FlickeringGrid
          color="#6B3FA0"
          maxOpacity={0.08}
          flickerChance={0.08}
          squareSize={4}
          gridGap={5}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow pill */}
        <motion.div variants={itemVariants} style={{ marginBottom: 20 }}>
          <div className="pill-brand">
            <span className="pill-dot" aria-hidden="true" />
            {eyebrow}
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'clamp(36px, 4.5vw, 62px)',
            fontWeight:    400,
            letterSpacing: '-0.025em',
            lineHeight:    1.08,
            color:         'var(--color-ink)',
            maxWidth:      820,
            marginBottom:  18,
          }}
        >
          {headingLine1}{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--color-brand)' }}>{headingEmphasis}</em>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          style={{
            fontFamily:   'var(--font-ui)',
            fontSize:     17,
            fontWeight:   400,
            lineHeight:   1.7,
            color:        '#6B7280',
            maxWidth:     540,
            marginBottom: primaryCTA || secondaryCTA ? 28 : 0,
          }}
        >
          {subheading}
        </motion.p>

        {/* CTAs */}
        {(primaryCTA || secondaryCTA) && (
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            {primaryCTA && (
              <a href={primaryCTA.href} className="btn btn-primary">
                {primaryCTA.label}
              </a>
            )}
            {secondaryCTA && (
              <a href={secondaryCTA.href} className="btn btn-ghost">
                {secondaryCTA.label}
              </a>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Mobile overrides */}
      <style>{`
        @media (max-width: 767px) {
          section[style*="minHeight: 480"] {
            padding-top: calc(var(--nav-h) + 48px) !important;
            padding-left: 20px !important;
            padding-right: 20px !important;
            padding-bottom: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}
