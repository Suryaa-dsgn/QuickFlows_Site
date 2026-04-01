import type { Metadata } from 'next'
import { notFound }       from 'next/navigation'
import Link               from 'next/link'
import { ArrowRight }     from 'lucide-react'
import { PageHero }       from '@/components/sections/PageHero'
import { CTABanner }      from '@/components/sections/CTABanner'
import { Footer }         from '@/components/sections/Footer'
import { INDUSTRY_DATA, INDUSTRY_SLUGS, type IndustrySlug } from '@/lib/industries.config'

export function generateStaticParams() {
  return INDUSTRY_SLUGS.map(slug => ({ slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const data = INDUSTRY_DATA[slug as IndustrySlug]
  if (!data) return {}
  return {
    title:       `${data.tabLabel} — Quickflows.ai`,
    description: data.subheading,
  }
}

export default async function IndustryPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const data = INDUSTRY_DATA[slug as IndustrySlug]
  if (!data) notFound()

  return (
    <main>
      <PageHero
        eyebrow={data.eyebrow}
        headingLine1={data.headingLine1}
        headingEmphasis={data.headingEmphasis}
        subheading={data.subheading}
        primaryCTA={{ label: 'Book a demo', href: '/contact' }}
      />

      {/* ── Industry sectors grid ── */}
      <section
        style={{
          padding:    '80px 40px',
          background: 'var(--color-bg)',
          borderTop:  '1px solid var(--color-border)',
        }}
      >
        <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
          <div
            style={{
              display:             'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap:                 16,
            }}
            className="industry-sectors-grid"
          >
            {data.sectors.map((sector) => (
              <div
                key={sector.name}
                style={{
                  background:    'var(--color-surface)',
                  border:        '1px solid var(--color-border)',
                  borderRadius:  16,
                  padding:       '24px 28px',
                  display:       'flex',
                  flexDirection: 'column',
                  gap:           12,
                  boxShadow:     'var(--shadow-1)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 600, color: 'var(--color-ink)' }}>
                  {sector.name}
                </div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, lineHeight: 1.6, color: 'var(--color-ink-muted)', flex: 1 }}>
                  {sector.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related agent suite callout ── */}
      <section
        style={{
          padding:    '64px 40px',
          background: 'var(--color-surface)',
          borderTop:  '1px solid var(--color-border)',
        }}
      >
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <div className="section-eyebrow" style={{ marginBottom: 16 }}>Recommended Agent Suite</div>
          <h2 style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'clamp(26px, 3vw, 40px)',
            fontWeight:    400,
            letterSpacing: '-0.02em',
            lineHeight:    1.1,
            color:         'var(--color-ink)',
            marginBottom:  16,
          }}>
            {data.relatedSuite.desc}
          </h2>
          <Link
            href={data.relatedSuite.href}
            className="btn btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, padding: '13px 28px' }}
          >
            {data.relatedSuite.label}
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <CTABanner />
      <Footer />

      <style>{`
        @media (max-width: 767px) {
          .industry-sectors-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
