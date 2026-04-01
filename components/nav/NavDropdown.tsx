'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Users, DollarSign, Heart, TrendingUp, Zap } from 'lucide-react'
import { OFFERINGS_DROPDOWN } from '@/lib/nav.config'
import { dur, ease } from '@/lib/motion.config'

/* ── Icon map for dropdown items ── */
const ITEM_ICONS: Record<string, React.ElementType> = {
  'Workforce Agents':            Users,
  'Financial Agents':            DollarSign,
  'Healthcare':                  Heart,
  'Finance & Real Estate':       TrendingUp,
  'Operations & Logistics':      Zap,
}

/* ══════════════════════════════════════════
   Desktop dropdown
══════════════════════════════════════════ */
export function OfferingsDropdown() {
  const [open, setOpen]       = useState(false)
  const closeTimer            = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname              = usePathname()

  const openMenu  = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(true)  }
  const closeMenu = () => { closeTimer.current = setTimeout(() => setOpen(false), 180) }

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      {/* Trigger button */}
      <button
        aria-haspopup="true"
        aria-expanded={open}
        style={{
          display:    'flex',
          alignItems: 'center',
          gap:        4,
          fontFamily: 'var(--font-ui)',
          fontSize:   14,
          fontWeight: 400,
          color:      open ? 'var(--color-ink)' : '#6B7280',
          background: 'none',
          border:     'none',
          cursor:     'pointer',
          padding:    '4px 0',
          transition: 'color 200ms ease',
        }}
      >
        Offerings
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: dur.fast, ease: ease.snappy }}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <ChevronDown size={14} />
        </motion.span>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: dur.fast, ease: ease.snappy }}
            style={{
              position:        'fixed',
              top:             60,
              left:            'auto',
              background:      '#F9F8FF',
              border:          '1px solid var(--color-border-mid)',
              borderRadius:    16,
              boxShadow:       'var(--shadow-3)',
              padding:         '20px 24px',
              display:         'grid',
              gridTemplateColumns: '1fr 1fr',
              gap:             24,
              minWidth:        480,
              zIndex:          200,
            }}
          >
            {OFFERINGS_DROPDOWN.map((group) => (
              <div key={group.groupLabel}>
                {/* Group label */}
                <div style={{
                  fontFamily:    'var(--font-ui)',
                  fontSize:      10,
                  fontWeight:    600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color:         'var(--color-brand)',
                  marginBottom:  10,
                }}>
                  {group.groupLabel}
                </div>

                {/* Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {group.items.map((item) => {
                    const Icon     = ITEM_ICONS[item.label] ?? Zap
                    const isActive = pathname.startsWith(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        style={{
                          display:      'flex',
                          alignItems:   'center',
                          gap:          10,
                          padding:      '9px 10px',
                          borderRadius: 10,
                          borderLeft:   isActive ? '2px solid var(--color-brand)' : '2px solid transparent',
                          background:   isActive ? 'rgba(107,63,160,0.05)' : 'transparent',
                          textDecoration: 'none',
                          transition:   'background 150ms ease, border-color 150ms ease',
                        }}
                        className="offerings-dropdown-item"
                      >
                        {/* Icon circle */}
                        <div style={{
                          width:          28,
                          height:         28,
                          borderRadius:   '50%',
                          background:     isActive ? 'rgba(107,63,160,0.12)' : 'rgba(107,63,160,0.07)',
                          display:        'flex',
                          alignItems:     'center',
                          justifyContent: 'center',
                          flexShrink:     0,
                          transition:     'background 150ms ease',
                        }}>
                          <Icon size={13} color={isActive ? 'var(--color-brand)' : 'var(--color-ink-muted)'} />
                        </div>

                        {/* Text */}
                        <div>
                          <div style={{
                            fontFamily: 'var(--font-ui)',
                            fontSize:   13,
                            fontWeight: isActive ? 600 : 500,
                            color:      isActive ? 'var(--color-ink)' : 'var(--color-ink)',
                            lineHeight: 1.3,
                          }}>
                            {item.label}
                          </div>
                          {item.desc && (
                            <div style={{
                              fontFamily: 'var(--font-ui)',
                              fontSize:   11,
                              color:      'var(--color-ink-muted)',
                              marginTop:  2,
                              lineHeight: 1.4,
                            }}>
                              {item.desc}
                            </div>
                          )}
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .offerings-dropdown-item:hover {
          background: rgba(107,63,160,0.04) !important;
          border-left-color: var(--color-brand) !important;
        }
      `}</style>
    </div>
  )
}

/* ══════════════════════════════════════════
   Mobile accordion (used inside mobile drawer)
══════════════════════════════════════════ */
export function OfferingsMobileAccordion({ onNavigate }: { onNavigate: () => void }) {
  const [open]   = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div>
      {/* Accordion trigger */}
      <button
        onClick={() => setIsOpen(v => !v)}
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          width:          '100%',
          fontFamily:     'var(--font-ui)',
          fontSize:       20,
          fontWeight:     500,
          color:          'var(--color-ink)',
          background:     'none',
          border:         'none',
          borderBottom:   '1px solid var(--color-border)',
          padding:        '12px 0',
          cursor:         'pointer',
          textAlign:      'left',
        }}
      >
        Offerings
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: dur.fast, ease: ease.snappy }}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <ChevronDown size={18} color="var(--color-ink-muted)" />
        </motion.span>
      </button>

      {/* Accordion content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="mobile-offerings"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: ease.snappy }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ paddingLeft: 16, paddingBottom: 8 }}>
              {OFFERINGS_DROPDOWN.map((group) => (
                <div key={group.groupLabel} style={{ marginTop: 12 }}>
                  <div style={{
                    fontFamily:    'var(--font-ui)',
                    fontSize:      10,
                    fontWeight:    600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color:         'var(--color-brand)',
                    marginBottom:  6,
                  }}>
                    {group.groupLabel}
                  </div>
                  {group.items.map((item) => {
                    const isActive = pathname.startsWith(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        style={{
                          display:        'block',
                          fontFamily:     'var(--font-ui)',
                          fontSize:       16,
                          fontWeight:     isActive ? 600 : 400,
                          color:          isActive ? 'var(--color-brand)' : 'var(--color-ink-muted)',
                          textDecoration: 'none',
                          padding:        '9px 0 9px 12px',
                          borderLeft:     `2px solid ${isActive ? 'var(--color-brand)' : 'var(--color-border-mid)'}`,
                          marginBottom:   2,
                        }}
                      >
                        {item.label}
                      </Link>
                    )
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
