// lib/industries.config.ts
// Data for industry pages — drives both /industries/[slug] and IndustriesSection tabs

export type IndustrySlug = 'healthcare' | 'finance' | 'operations'

export interface IndustrySector {
  name: string
  desc: string
  href: string
}

export interface IndustryData {
  slug:             IndustrySlug
  tabLabel:         string          // label used in IndustriesSection tabs
  eyebrow:          string
  headingLine1:     string
  headingEmphasis:  string          // italic purple word
  subheading:       string
  relatedSuite: {
    label: string
    href:  string
    desc:  string
  }
  sectors: IndustrySector[]
}

export const INDUSTRY_DATA: Record<IndustrySlug, IndustryData> = {
  healthcare: {
    slug:            'healthcare',
    tabLabel:        'Healthcare',
    eyebrow:         'Healthcare',
    headingLine1:    'Operations that never',
    headingEmphasis: 'stop — covered.',
    subheading:      'From hospital scheduling to home health EVV compliance — Quickflows agents handle every shift, credential, and visit verification before anyone notices a gap.',
    relatedSuite: {
      label: 'Explore Workforce Agents',
      href:  '/solutions/workforce',
      desc:  '7 agents built for healthcare staffing, credentialing, and compliance.',
    },
    sectors: [
      { name: 'Hospitals & Health Systems',         desc: 'Workforce scheduling, credentialing, and shift compliance at scale.',         href: '/industries/healthcare' },
      { name: 'Home Health & Home Care Agencies',   desc: 'EVV compliance, visit verification, and caregiver scheduling automation.',    href: '/industries/healthcare' },
      { name: 'Long-Term Care & Skilled Nursing',   desc: 'Shift coverage, credential tracking, and regulatory compliance.',            href: '/industries/healthcare' },
      { name: 'Behavioral Health & Rehabilitation', desc: 'Staff scheduling and compliance for complex care environments.',             href: '/industries/healthcare' },
    ],
  },

  finance: {
    slug:            'finance',
    tabLabel:        'Finance & Real Estate',
    eyebrow:         'Finance & Real Estate',
    headingLine1:    'Every invoice. Every deal.',
    headingEmphasis: 'Handled.',
    subheading:      'From AP/AR reconciliation to REIT deal screening — Quickflows financial agents close the books before your team opens them.',
    relatedSuite: {
      label: 'Explore Financial Agents',
      href:  '/solutions/financial',
      desc:  '4 agents built for invoice matching, collections, contract compliance, and deal screening.',
    },
    sectors: [
      { name: 'Revenue Cycle Management Firms',  desc: 'Invoice reconciliation, collections, and contract compliance automated.',     href: '/industries/finance' },
      { name: 'SaaS Companies & Services',       desc: 'AP/AR matching and subscription billing dispute resolution.',                 href: '/industries/finance' },
      { name: 'B2B Manufacturing Enterprises',   desc: 'Contract validation and payment collection at scale.',                       href: '/industries/finance' },
      { name: 'REITs',                           desc: 'AI-powered deal screening, underwriting, and portfolio compliance.',         href: '/industries/finance' },
    ],
  },

  operations: {
    slug:            'operations',
    tabLabel:        'Operations & Logistics',
    eyebrow:         'Operations & Logistics',
    headingLine1:    '24/7 operations that',
    headingEmphasis: 'run themselves.',
    subheading:      'Quickflows workforce agents automate shift coverage, compliance, and credentialing across staffing agencies, airports, manufacturing plants, and security firms.',
    relatedSuite: {
      label: 'Explore Workforce Agents',
      href:  '/solutions/workforce',
      desc:  '7 agents built for around-the-clock operations staffing and compliance.',
    },
    sectors: [
      { name: 'Large Healthcare Staffing Agencies', desc: 'Automated candidate matching, compliance, and shift fulfillment.',              href: '/industries/operations' },
      { name: 'Airports & Aviation Ground Ops',     desc: 'Shift coverage automation for 24/7 ground operations teams.',                  href: '/industries/operations' },
      { name: 'Manufacturing Plants',               desc: 'Workforce scheduling and shift compliance across multiple facilities.',         href: '/industries/operations' },
      { name: 'Private Security Services',          desc: 'Guard scheduling, credential verification, and shift coverage.',               href: '/industries/operations' },
    ],
  },
}

export const INDUSTRY_SLUGS = Object.keys(INDUSTRY_DATA) as IndustrySlug[]
