'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { FlickeringGridText } from '@/components/ui/FlickeringGridText'

/* ── Navigation columns ── */
const NAV_COLS = [
  {
    title: 'Platform',
    links: [
      { label: 'How It Works',     href: '#how-it-works' },
      { label: 'Workforce Agents', href: '#workforce-agents' },
      { label: 'Financial Agents', href: '#financial-agents' },
      { label: 'Industries',       href: '#industries' },
      { label: 'Pricing',          href: '#pricing' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Healthcare',            href: '/industries/healthcare' },
      { label: 'Finance & Real Estate', href: '/industries/finance' },
      { label: 'Logistics & Ops',       href: '/industries/operations' },
      { label: 'Staffing Agencies',     href: '/industries/operations' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About',            href: '/about' },
      { label: 'Blog',             href: '/blog' },
      { label: 'Contact',          href: '/contact' },
      { label: 'Book a Demo',      href: '/contact' },
      { label: 'Privacy Policy',   href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
]

/* ── Trust badge (inline SVG ring with text) ── */
function TrustBadge({ label }: { label: string }) {
  return (
    <div style={{
      display:        'inline-flex',
      flexDirection:  'column',
      alignItems:     'center',
      justifyContent: 'center',
      width:          60,
      height:         60,
      borderRadius:   '50%',
      background:     'linear-gradient(145deg, #f9f8ff, #ede9fa)',
      border:         '1px solid rgba(107,63,160,0.15)',
      boxShadow:      '0 2px 8px rgba(107,63,160,0.08)',
      fontSize:       8,
      fontWeight:     700,
      textTransform:  'uppercase',
      letterSpacing:  '0.04em',
      color:          '#6B3FA0',
      textAlign:      'center',
      lineHeight:     1.3,
      padding:        '4px',
    }}>
      {label}
    </div>
  )
}

export function Footer() {
  return (
    <footer id="footer" style={{ width: '100%', paddingBottom: 0, background: 'var(--color-bg)' }}>

      {/* ── Upper content ── */}
      <div style={{
        display:         'flex',
        flexDirection:   'row',
        alignItems:      'flex-start',
        justifyContent:  'space-between',
        padding:         '56px 40px 40px',
        gap:             40,
        borderTop:       '1px solid var(--color-border)',
      }}
        className="footer-upper"
      >

        {/* Brand column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 260, flex: '0 0 auto' }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Qf logo_black.svg"
              alt=""
              aria-hidden="true"
              style={{ height: 26, width: 'auto', display: 'block' }}
            />
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--color-ink)' }}>
              Quickflows.ai
            </span>
          </Link>

          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: 1.7, color: 'var(--color-ink-muted)', margin: 0 }}>
            AI-powered operations automation for workforce and financial teams.
          </p>

          {/* Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <a href="tel:6782670106" style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
              678-267-0106
            </a>
            <a href="mailto:info@quickflows.ai" style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
              info@quickflows.ai
            </a>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
            <TrustBadge label={"HIPAA\nCompliant"} />
            <TrustBadge label={"SOC 2\nReady"} />
            <TrustBadge label={"GDPR\nAware"} />
          </div>
        </div>

        {/* Nav columns */}
        <div style={{
          display:         'flex',
          flexDirection:   'row',
          gap:             48,
          flex:            1,
          justifyContent:  'flex-end',
        }}
          className="footer-nav"
        >
          {NAV_COLS.map((col) => (
            <ul key={col.title} style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li style={{ fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-ink-faint)', marginBottom: 8 }}>
                {col.title}
              </li>
              {col.links.map((link) => (
                <li key={link.label} className="footer-link-item">
                  <Link
                    href={link.href}
                    style={{
                      fontFamily:     'var(--font-ui)',
                      fontSize:       14,
                      color:          'var(--color-ink-muted)',
                      textDecoration: 'none',
                      display:        'inline-flex',
                      alignItems:     'center',
                      gap:            4,
                    }}
                    className="footer-link-row"
                  >
                    {link.label}
                    <span className="footer-chevron">
                      <ChevronRight size={12} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ── Bottom: Flickering text grid ── */}
      <div
        aria-hidden="true"
        style={{
          width:      '100%',
          height:     220,
          position:   'relative',
          marginTop:  16,
          overflow:   'hidden',
        }}
      >
        {/* Top gradient fade — blends into the page background */}
        <div style={{
          position:   'absolute',
          inset:      0,
          background: 'linear-gradient(to bottom, var(--color-bg) 0%, transparent 50%)',
          zIndex:     1,
          pointerEvents: 'none',
        }} />

        {/* Flickering text */}
        <div style={{ position: 'absolute', inset: '0 24px', zIndex: 0 }}>
          <FlickeringGridText
            text="Quickflows.ai"
            fontSize={100}
            fontWeight={600}
            color="#6B3FA0"
            maxOpacity={0.25}
            flickerChance={0.1}
            squareSize={2}
            gridGap={3}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{
        borderTop:  '1px solid var(--color-border)',
        padding:    '16px 40px',
        display:    'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--color-bg)',
      }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--color-ink-faint)' }}>
          © 2026 Quickflows AI Solutions. All rights reserved.
        </span>
        <div style={{ display: 'flex', gap: 14 }}>
          {[
            { label: 'LinkedIn', href: '#', icon: 'in' },
            { label: 'X',        href: '#', icon: '𝕏' },
          ].map(s => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="social-link"
              style={{
                width: 30, height: 30, borderRadius: '50%',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 700,
                color: 'var(--color-ink-muted)', textDecoration: 'none',
                transition: 'border-color 150ms ease, color 150ms ease',
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .footer-link-row { transition: color 150ms ease; }
        .footer-link-row:hover { color: var(--color-ink) !important; }
        .footer-chevron {
          display: inline-flex; align-items: center; justify-content: center;
          width: 16px; height: 16px; border: 1px solid var(--color-border);
          border-radius: 4px; opacity: 0; transform: translateX(0);
          transition: all 300ms ease;
        }
        .footer-link-row:hover .footer-chevron {
          opacity: 1; transform: translateX(4px);
        }
        .social-link:hover { border-color: var(--color-brand) !important; color: var(--color-brand) !important; }

        @media (max-width: 900px) {
          .footer-upper { flex-direction: column !important; }
          .footer-nav { flex-wrap: wrap !important; gap: 32px !important; justify-content: flex-start !important; }
        }
        @media (max-width: 480px) {
          #footer [style*="padding: 56px 40px"] { padding: 48px 24px 32px !important; }
          #footer [style*="padding: 16px 40px"] { padding: 14px 24px !important; }
        }
      `}</style>
    </footer>
  )
}
