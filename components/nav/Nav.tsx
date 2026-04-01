'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { OfferingsDropdown, OfferingsMobileAccordion } from '@/components/nav/NavDropdown'
import { TOP_NAV_LINKS } from '@/lib/nav.config'

export function Nav() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const pathname                  = usePathname()

  // On non-homepage routes nav is always opaque (no transparent phase)
  const alwaysOpaque = pathname !== '/'
  const isGlass      = scrolled || alwaysOpaque

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <>
      <nav
        className="nav-root"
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
          background: isGlass ? 'rgba(249,248,255,0.88)' : 'transparent',
          backdropFilter: isGlass ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isGlass ? 'blur(20px)' : 'none',
          borderBottom: isGlass ? '1px solid var(--color-border)' : '1px solid transparent',
          transition: 'background 300ms ease, border-color 300ms ease',
        }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Qf logo_black.svg"
            alt=""
            aria-hidden="true"
            style={{ height: 28, width: 'auto', display: 'block' }}
          />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--color-ink)' }}>
            Quickflows.ai
          </span>
        </Link>

        {/* Desktop links */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: 32, listStyle: 'none' }} className="nav-desktop-links">
          {/* Offerings dropdown */}
          <li>
            <OfferingsDropdown />
          </li>

          {/* Top-level links */}
          {TOP_NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                style={{
                  fontFamily:     'var(--font-ui)',
                  fontSize:       14,
                  fontWeight:     400,
                  color:          '#6B7280',
                  textDecoration: 'none',
                  transition:     'color 200ms ease',
                  position:       'relative',
                }}
                className="nav-link-item"
              >
                {label}
              </Link>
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
          <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px 24px', gap: 0, overflowY: 'auto' }}>
            {/* Offerings accordion */}
            <OfferingsMobileAccordion onNavigate={() => setMenuOpen(false)} />

            {/* Top-level links */}
            {TOP_NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily:     'var(--font-ui)',
                  fontSize:       20,
                  fontWeight:     500,
                  color:          'var(--color-ink)',
                  textDecoration: 'none',
                  padding:        '12px 0',
                  borderBottom:   '1px solid var(--color-border)',
                  display:        'block',
                }}
              >
                {label}
              </Link>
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
