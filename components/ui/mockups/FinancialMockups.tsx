// components/ui/mockups/FinancialMockups.tsx
// M10–M13: Financial agent UI mockups

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: '#FFFFFF', border: '1px solid #EDE9FA',
      borderRadius: 14, overflow: 'hidden',
      boxShadow: '0 8px 40px rgba(107,63,160,0.08), 0 2px 8px rgba(107,63,160,0.04)',
      height: '100%',
    }}>
      {children}
    </div>
  )
}

function MHead({ title, sub, badge }: { title: string; sub?: string; badge?: { label: string; color: string; bg: string } }) {
  return (
    <div style={{ padding: '13px 18px', borderBottom: '1px solid #F0EBF8', background: '#FDFCFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#0A0A0A', letterSpacing: '-0.01em' }}>{title}</div>
        {sub && <div style={{ fontSize: 10, color: '#A0A0A0', marginTop: 1 }}>{sub}</div>}
      </div>
      {badge && <MTag label={badge.label} color={badge.color} bg={badge.bg} />}
    </div>
  )
}

function MTag({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color, background: bg, borderRadius: 20, padding: '2px 8px', whiteSpace: 'nowrap' }}>
      {label}
    </span>
  )
}

function ColHead({ cols }: { cols: string[] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: cols.map(() => '1fr').join(' '), gap: 8, padding: '8px 16px', borderBottom: '1px solid #F0EBF8' }}>
      {cols.map(c => <div key={c} style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#A0A0A0' }}>{c}</div>)}
    </div>
  )
}

/* ───────────────────────────────────────
   M10 — AP/AR Matching
─────────────────────────────────────── */
const TRANSACTIONS = [
  { ref: 'TXN-4821', vendor: 'PhilaCare Inc.',   amount: '$12,400', invoice: 'INV-0094', status: 'matched',   flag: false },
  { ref: 'TXN-4822', vendor: 'MedSupply Co.',    amount: '$3,200',  invoice: 'INV-0095', status: 'short-pay', flag: true  },
  { ref: 'TXN-4823', vendor: 'CareStaff LLC.',   amount: '$8,750',  invoice: 'INV-0091', status: 'matched',   flag: false },
  { ref: 'TXN-4824', vendor: 'BioSource Ltd.',   amount: '$1,890',  invoice: 'INV-0098', status: 'matched',   flag: false },
]

export function APARMockup() {
  return (
    <MCard>
      <MHead title="AP/AR Reconciliation" sub="Today · 4 transactions · 1 exception" badge={{ label: '1 Review', color: '#92400E', bg: '#FEF3C7' }} />
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderBottom: '1px solid #F0EBF8' }}>
        {[{ label: 'Matched', value: '3', color: '#059669' }, { label: 'Short-pay', value: '1', color: '#D97706' }, { label: 'Pending', value: '0', color: '#6B6B6B' }].map(s => (
          <div key={s.label} style={{ padding: '10px 0', textAlign: 'center', borderRight: '1px solid #F0EBF8' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: s.color, letterSpacing: '-0.03em' }}>{s.value}</div>
            <div style={{ fontSize: 9, color: '#6B6B6B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
          </div>
        ))}
      </div>
      <ColHead cols={['Ref', 'Vendor', 'Amount', 'Invoice', 'Status']} />
      {TRANSACTIONS.map((t, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 8, padding: '9px 16px', borderBottom: '1px solid rgba(107,63,160,0.04)',
          background: t.flag ? '#FFFBEB' : 'transparent', alignItems: 'center',
        }}>
          <div style={{ fontSize: 10, color: '#6B6B6B', fontFamily: 'monospace' }}>{t.ref}</div>
          <div style={{ fontSize: 11, fontWeight: 500, color: '#0A0A0A' }}>{t.vendor}</div>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#0A0A0A' }}>{t.amount}</div>
          <div style={{ fontSize: 10, color: '#6B6B6B', fontFamily: 'monospace' }}>{t.invoice}</div>
          <MTag
            label={t.status === 'matched' ? 'Matched' : 'Short-pay'}
            color={t.status === 'matched' ? '#065F46' : '#92400E'}
            bg={t.status === 'matched' ? '#D1FAE5' : '#FEF3C7'}
          />
        </div>
      ))}
      <div style={{ margin: '10px 16px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '9px 12px' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: '#92400E' }}>Short-pay detected — MedSupply Co.</div>
        <div style={{ fontSize: 10, color: '#6B6B6B', marginTop: 2 }}>Invoice $3,400 · Payment received $3,200 · Δ $200 — auto-flagged for deduction review</div>
      </div>
    </MCard>
  )
}

/* ───────────────────────────────────────
   M11 — Payment Collection
─────────────────────────────────────── */
const OVERDUE = [
  { name: 'PhilaCare Inc.',  days: 48, amount: '$22,400', risk: 'high',   rate: 78 },
  { name: 'CareFirst Group', days: 31, amount: '$8,900',  risk: 'medium', rate: 55 },
  { name: 'MedBridge LLC.',  days: 22, amount: '$4,200',  risk: 'medium', rate: 60 },
  { name: 'SunCare Systems', days: 12, amount: '$1,600',  risk: 'low',    rate: 90 },
]
const RISK_C: Record<string, { c: string; bg: string }> = {
  high:   { c: '#B91C1C', bg: '#FEE2E2' },
  medium: { c: '#92400E', bg: '#FEF3C7' },
  low:    { c: '#065F46', bg: '#D1FAE5' },
}

export function PaymentCollectionMockup() {
  return (
    <MCard>
      <MHead title="Payment Collection Dashboard" sub="Overdue accounts · Automated workflows active" />
      {/* Recovery bar chart */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #F0EBF8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B6B6B' }}>Recovery Rate — This Month</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#059669' }}>73%</div>
        </div>
        <div style={{ height: 6, background: '#F3F4F6', borderRadius: 99 }}>
          <div style={{ width: '73%', height: '100%', background: 'linear-gradient(90deg, #6B3FA0, #10B981)', borderRadius: 99 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
          <div style={{ fontSize: 9, color: '#A0A0A0' }}>Last month: 61%</div>
          <div style={{ fontSize: 9, color: '#059669', fontWeight: 600 }}>↑ +12 pts</div>
        </div>
      </div>
      {/* Overdue list */}
      <ColHead cols={['Account', 'Overdue', 'Amount', 'Recovery%', 'Risk']} />
      {OVERDUE.map((r, i) => {
        const rc = RISK_C[r.risk]
        return (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 8, padding: '9px 16px', borderBottom: '1px solid rgba(107,63,160,0.04)',
            alignItems: 'center',
          }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: '#0A0A0A' }}>{r.name}</div>
            <div style={{ fontSize: 11, color: r.days > 40 ? '#B91C1C' : '#D97706', fontWeight: 600 }}>{r.days}d</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#0A0A0A' }}>{r.amount}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ flex: 1, height: 4, background: '#E5E7EB', borderRadius: 99 }}>
                <div style={{ width: `${r.rate}%`, height: '100%', background: '#6B3FA0', borderRadius: 99 }} />
              </div>
              <span style={{ fontSize: 10, color: '#6B6B6B', minWidth: 26 }}>{r.rate}%</span>
            </div>
            <MTag label={r.risk} color={rc.c} bg={rc.bg} />
          </div>
        )
      })}
    </MCard>
  )
}

/* ───────────────────────────────────────
   M12 — Contract Compliance
─────────────────────────────────────── */
const CLAUSES = [
  { clause: 'Net-30 payment terms',       invoice: 'Net-30', status: 'pass',    delta: null      },
  { clause: 'Volume discount ≥$10k → 5%', invoice: '0%',     status: 'fail',    delta: '$840'    },
  { clause: 'Late fee 1.5% after 30d',    invoice: 'N/A',    status: 'pass',    delta: null      },
  { clause: 'Service level add-back',     invoice: 'Present',status: 'pass',    delta: null      },
]

export function ContractComplianceMockup() {
  return (
    <MCard>
      <MHead title="Contract Compliance Check" sub="INV-0094 · PhilaCare Inc. · $12,400" badge={{ label: '1 Violation', color: '#B91C1C', bg: '#FEE2E2' }} />
      {/* Invoice vs rule header */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 80px 72px', gap: 8, padding: '8px 16px', borderBottom: '1px solid #F0EBF8' }}>
        {['Contract Clause', 'Invoice', 'Status', 'Impact'].map(h => (
          <div key={h} style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#A0A0A0' }}>{h}</div>
        ))}
      </div>
      {CLAUSES.map((c, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '1fr 100px 80px 72px',
          gap: 8, padding: '10px 16px', borderBottom: '1px solid rgba(107,63,160,0.04)',
          background: c.status === 'fail' ? '#FEF2F2' : 'transparent', alignItems: 'center',
        }}>
          <div style={{ fontSize: 11, color: c.status === 'fail' ? '#B91C1C' : '#0A0A0A', fontWeight: c.status === 'fail' ? 600 : 400 }}>{c.clause}</div>
          <div style={{ fontSize: 10, color: '#6B6B6B' }}>{c.invoice}</div>
          <div>
            <MTag
              label={c.status === 'pass' ? '✓ Pass' : '✗ Fail'}
              color={c.status === 'pass' ? '#065F46' : '#B91C1C'}
              bg={c.status === 'pass' ? '#D1FAE5' : '#FEE2E2'}
            />
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, color: c.delta ? '#B91C1C' : '#A0A0A0' }}>
            {c.delta ?? '—'}
          </div>
        </div>
      ))}
      <div style={{ margin: '10px 16px 14px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '9px 12px' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: '#B91C1C' }}>Violation — Volume discount not applied</div>
        <div style={{ fontSize: 10, color: '#6B6B6B', marginTop: 2 }}>Invoice exceeds $10,000 threshold. 5% discount ($840) not credited. Agent flagged for credit note issuance.</div>
      </div>
    </MCard>
  )
}

/* ───────────────────────────────────────
   M13 — REIT Deal Qualifier
─────────────────────────────────────── */
export function REITDealMockup() {
  return (
    <MCard>
      <MHead title="REIT Deal Qualifier" sub="Deal #4821 · Elmwood Healthcare REIT" badge={{ label: 'Qualified', color: '#065F46', bg: '#D1FAE5' }} />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Score card */}
        <div style={{ background: '#F9F8FF', border: '1px solid #EDE9FA', borderRadius: 12, padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B3FA0', marginBottom: 4 }}>Overall Score</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#0A0A0A', letterSpacing: '-0.04em', lineHeight: 1 }}>87<span style={{ fontSize: 16, fontWeight: 400, color: '#A0A0A0' }}>/100</span></div>
            <div style={{ fontSize: 11, color: '#059669', fontWeight: 500, marginTop: 4 }}>Meets investment criteria</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            {[
              { label: 'IRR',   value: '14.2%', good: true  },
              { label: 'DSCR',  value: '1.38x', good: true  },
              { label: 'Cap R', value: '6.8%',  good: true  },
              { label: 'LTV',   value: '72%',   good: false },
            ].map(m => (
              <div key={m.label} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: '#6B6B6B', width: 36, textAlign: 'right' }}>{m.label}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: m.good ? '#059669' : '#D97706' }}>{m.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Criteria checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { text: 'IRR ≥ 12% threshold',            pass: true  },
            { text: 'DSCR ≥ 1.25x minimum',           pass: true  },
            { text: 'Cap rate within target range',    pass: true  },
            { text: 'LTV below 70% preferred ceiling', pass: false },
            { text: 'Market vacancy rate acceptable',  pass: true  },
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: c.pass ? '#0A0A0A' : '#D97706' }}>
              <span style={{ flexShrink: 0, fontWeight: 700, color: c.pass ? '#059669' : '#D97706' }}>{c.pass ? '✓' : '⚠'}</span>
              {c.text}
              {!c.pass && <MTag label="Amber" color="#92400E" bg="#FEF3C7" />}
            </div>
          ))}
        </div>

        {/* Scenario note */}
        <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '8px 12px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#92400E' }}>⚠ LTV above preferred 70% ceiling at 72%</div>
          <div style={{ fontSize: 10, color: '#6B6B6B', marginTop: 2 }}>Scenario modeled: refinancing at 68% LTV maintains IRR ≥ 13.1%. Recommend IC review with lender options.</div>
        </div>
      </div>
    </MCard>
  )
}
