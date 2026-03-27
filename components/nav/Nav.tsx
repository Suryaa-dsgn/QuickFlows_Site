'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Products',   href: '#products'   },
  { label: 'Workforce',  href: '#workforce'  },
  { label: 'Financial',  href: '#financial'  },
  { label: 'Industries', href: '#industries' },
  { label: 'Pricing',    href: '#pricing'    },
]

export function Nav() {
  const [scrolled,     setScrolled]     = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        style={{
          position:   'fixed',
          top:        0,
          left:       0,
          right:      0,
          zIndex:     100,
          height:     'var(--nav-h)',
          padding:    '0 48px',
          display:    'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(249,248,255,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
          transition: 'background 300ms ease, border-color 300ms ease',
        }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{
            width: 30, height: 30,
            background: 'var(--color-ink)',
            borderRadius: 7,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
              <path d="M10 3C10 3 16 7.5 16 12C16 15.3 13.3 18 10 18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="10" cy="10" r="2.5" fill="white"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--color-ink)' }}>
            Quickflows.ai
          </span>
        </Link>

        {/* Desktop links */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: 32, listStyle: 'none' }} className="nav-desktop-links">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 14, fontWeight: 400,
                  color: '#6B7280',
                  textDecoration: 'none',
                  transition: 'color 200ms ease',
                  position: 'relative',
                }}
                className="nav-link-item"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} className="nav-desktop-actions">
          <button className="btn btn-nav-ghost">Sign in</button>
          <button className="btn btn-nav-cta">Book a demo</button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
        >
          {menuOpen ? <X size={22} color="var(--color-ink)" /> : <Menu size={22} color="var(--color-ink)" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 99,
          background: 'rgba(249,248,255,0.98)',
          backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column',
          paddingTop: 'var(--nav-h)', paddingBottom: 32,
        }}>
          <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px 24px', gap: 4 }}>
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 20, fontWeight: 500,
                  color: 'var(--color-ink)',
                  textDecoration: 'none',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--color-border)',
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button className="btn btn-ghost" style={{ width: '100%' }}>Sign in</button>
            <button className="btn btn-primary" style={{ width: '100%' }}>Book a demo</button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1023px) {
          .nav-desktop-links, .nav-desktop-actions { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
        .nav-link-item:hover { color: var(--color-ink) !important; }
      `}</style>
    </>
  )
}
