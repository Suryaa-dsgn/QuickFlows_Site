// lib/nav.config.ts
// Single source of truth for all navigation data

export interface NavItem {
  label: string
  href:  string
  desc?: string
}

export interface NavGroup {
  groupLabel: string
  items:      NavItem[]
}

export const OFFERINGS_DROPDOWN: NavGroup[] = [
  {
    groupLabel: 'Agent Suites',
    items: [
      { label: 'Workforce Agents', href: '/solutions/workforce', desc: '7 agents. Shifts, credentials, scheduling.' },
      { label: 'Financial Agents', href: '/solutions/financial', desc: '4 agents. AR, collections, compliance.'    },
    ],
  },
  {
    groupLabel: 'Industries',
    items: [
      { label: 'Healthcare',              href: '/industries/healthcare',  desc: 'Hospitals, home health, SNF.'          },
      { label: 'Finance & Real Estate',   href: '/industries/finance',     desc: 'RCM, SaaS, REITs, manufacturing.'      },
      { label: 'Operations & Logistics',  href: '/industries/operations',  desc: 'Staffing agencies, airports, plants.'  },
    ],
  },
]

export const TOP_NAV_LINKS: NavItem[] = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Pricing',      href: '/#pricing'       },
]
