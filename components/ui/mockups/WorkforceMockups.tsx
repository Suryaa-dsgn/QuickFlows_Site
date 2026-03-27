// components/ui/mockups/WorkforceMockups.tsx
// Inline product UI mockups for all 7 workforce agents (M03–M09)

/* ──────────────────────────────────────
   Shared mini-components
────────────────────────────────────── */
function MockupCard({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: '#FFFFFF', border: '1px solid #EDE9FA',
      borderRadius: 14, overflow: 'hidden',
      boxShadow: '0 4px 24px rgba(107,63,160,0.07)',
      height: '100%',
      ...style,
    }}>
      {children}
    </div>
  )
}

function MockupHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ padding: '14px 18px', borderBottom: '1px solid #F0EBF8', background: '#FDFCFF' }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: '#0A0A0A', letterSpacing: '-0.01em' }}>{title}</div>
      {sub && <div style={{ fontSize: 10, color: '#A0A0A0', marginTop: 2 }}>{sub}</div>}
    </div>
  )
}

function Tag({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span style={{
      fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em',
      color, background: bg, borderRadius: 20, padding: '2px 7px',
      display: 'inline-flex', alignItems: 'center', gap: 4,
    }}>
      {label}
    </span>
  )
}

/* ──────────────────────────────────────
   M03 — Staff Burnout Prevention
────────────────────────────────────── */
const STAFF = [
  { name: 'Maria T.',  role: 'RN',  hrs: 52, risk: 'critical' },
  { name: 'James R.',  role: 'LPN', hrs: 44, risk: 'high'     },
  { name: 'Sara K.',   role: 'CNA', hrs: 38, risk: 'moderate' },
  { name: 'David C.',  role: 'RN',  hrs: 34, risk: 'low'      },
  { name: 'Priya M.',  role: 'CNA', hrs: 30, risk: 'low'      },
]
const RISK_COLOR: Record<string, { bg: string; label: string; bar: string }> = {
  critical: { bg: '#FEF2F2', label: '#B91C1C', bar: '#EF4444' },
  high:     { bg: '#FFF7ED', label: '#C2410C', bar: '#F97316' },
  moderate: { bg: '#FEFCE8', label: '#92400E', bar: '#F59E0B' },
  low:      { bg: '#F0FDF4', label: '#065F46', bar: '#10B981' },
}

export function BurnoutMockup() {
  return (
    <MockupCard>
      <MockupHeader title="Staff Burnout Risk Dashboard" sub="Real-time · Philadelphia Region" />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Alert card */}
        <div style={{
          background: '#FEF2F2', border: '1px solid rgba(239,68,68,0.2)',
          borderRadius: 10, padding: '12px 14px',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#B91C1C', marginBottom: 3 }}>
              🚨 High Risk — Maria T.
            </div>
            <div style={{ fontSize: 11, color: '#6B6B6B' }}>52 hrs this week · 3rd consecutive over-threshold week</div>
            <div style={{ fontSize: 11, color: '#B91C1C', marginTop: 4, fontWeight: 500 }}>
              Recommended: Approved PTO — shift reassignment suggested
            </div>
          </div>
          <Tag label="Act Now" color="#B91C1C" bg="#FEE2E2" />
        </div>

        {/* Staff list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {STAFF.map(s => {
            const r = RISK_COLOR[s.risk]
            const pct = Math.round((s.hrs / 55) * 100)
            return (
              <div key={s.name} style={{
                background: r.bg, borderRadius: 8, padding: '9px 12px',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#374151', flexShrink: 0 }}>
                  {s.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#0A0A0A' }}>{s.name} <span style={{ fontWeight: 400, color: '#6B6B6B' }}>· {s.role}</span></span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: r.label }}>{s.hrs}h</span>
                  </div>
                  <div style={{ height: 4, background: '#E5E7EB', borderRadius: 99 }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: r.bar, borderRadius: 99, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
                <Tag label={s.risk} color={r.label} bg="transparent" />
              </div>
            )
          })}
        </div>
      </div>
    </MockupCard>
  )
}

/* ──────────────────────────────────────
   M04 — StaffAssist Chat
────────────────────────────────────── */
export function StaffAssistMockup() {
  return (
    <MockupCard>
      <MockupHeader title="StaffAssist" sub="Shift scheduling assistant" />
      <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 49px)' }}>
        <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'hidden' }}>
          {/* User message */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ background: '#6B3FA0', color: '#fff', borderRadius: '14px 14px 2px 14px', padding: '9px 14px', fontSize: 12, maxWidth: '80%' }}>
              Can I swap my Thursday PM shift?
            </div>
          </div>

          {/* Agent reply */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: '90%' }}>
            <div style={{ background: '#F3EEF9', borderRadius: '2px 14px 14px 14px', padding: '9px 14px', fontSize: 12, color: '#0A0A0A' }}>
              Sure — I found 2 staff available for a swap on Thu 3–11pm. Both meet your cert requirements and have no overtime risk.
            </div>

            {/* Swap options */}
            {[
              { name: 'David Chen',  role: 'RN · Cardio cert', match: '97%', ot: false },
              { name: 'Priya Mehta', role: 'RN · ICU cert',    match: '91%', ot: false },
            ].map(opt => (
              <div key={opt.name} style={{
                background: '#FFFFFF', border: '1px solid #EDE9FA',
                borderRadius: 10, padding: '10px 14px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#0A0A0A', marginBottom: 2 }}>{opt.name}</div>
                  <div style={{ fontSize: 10, color: '#6B6B6B' }}>{opt.role} · No OT risk</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
                  <Tag label={`${opt.match} match`} color="#065F46" bg="#D1FAE5" />
                  <button style={{ fontSize: 10, fontWeight: 600, color: '#FFFFFF', background: '#6B3FA0', border: 'none', borderRadius: 6, padding: '3px 10px', cursor: 'default' }}>
                    Request Swap
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input bar */}
        <div style={{ padding: '10px 14px', borderTop: '1px solid #F0EBF8', display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ flex: 1, background: '#F3EEF9', borderRadius: 20, padding: '7px 14px', fontSize: 11, color: '#A0A0A0' }}>
            Ask anything about your schedule…
          </div>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#6B3FA0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M7 3l3 3-3 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </div>
    </MockupCard>
  )
}

/* ──────────────────────────────────────
   M05 — Scheduler Assist
────────────────────────────────────── */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const SHIFTS: Array<{ label: string; color: string }[]> = [
  [{ label: 'J. Kim',   color: '#3B82F6' }, { label: 'M. Tran', color: '#8B5CF6' }],
  [{ label: '⚠️ GAP',   color: '#EF4444' }], // Tuesday — gap
  [{ label: 'S. Patel', color: '#10B981' }, { label: 'J. Kim',  color: '#3B82F6' }],
  [{ label: 'D. Chen',  color: '#F59E0B' }],
  [{ label: 'P. Mehta', color: '#10B981' }, { label: 'M. Tran', color: '#8B5CF6' }],
  [{ label: 'J. Kim',   color: '#3B82F6' }],
  [{ label: 'S. Patel', color: '#10B981' }],
]

export function SchedulerMockup() {
  return (
    <MockupCard>
      <MockupHeader title="Scheduler Assist" sub="Week of Mar 24 — ICU-South Unit" />
      <div style={{ padding: 14, display: 'flex', gap: 12, height: 'calc(100% - 49px)' }}>
        {/* Weekly grid */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 5, marginBottom: 5 }}>
            {DAYS.map(d => (
              <div key={d} style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#A0A0A0', textAlign: 'center' }}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 5 }}>
            {SHIFTS.map((day, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {day.map((s, j) => (
                  <div key={j} style={{
                    background: s.label.includes('GAP') ? '#FEF2F2' : `${s.color}18`,
                    border: s.label.includes('GAP') ? '1px solid #FECACA' : `1px solid ${s.color}30`,
                    borderRadius: 6, padding: '5px 4px', fontSize: 8, fontWeight: 600,
                    color: s.label.includes('GAP') ? '#B91C1C' : s.color,
                    textAlign: 'center', minHeight: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {s.label}
                  </div>
                ))}
              </div>
            ))}
          </div>
          {/* Gap alert */}
          <div style={{ marginTop: 10, background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '8px 12px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#B91C1C' }}>⚠ Coverage gap detected — Tue 7:00 am</div>
            <div style={{ fontSize: 10, color: '#6B6B6B', marginTop: 2 }}>No RN assigned · 3 eligible staff available</div>
          </div>
        </div>

        {/* Recommendations sidebar */}
        <div style={{ width: 120, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B3FA0' }}>Recommended</div>
          {[
            { name: 'D. Chen',  avail: '97%', cert: '✓' },
            { name: 'J. Kim',   avail: '84%', cert: '✓' },
            { name: 'P. Mehta', avail: '71%', cert: '✓' },
          ].map(r => (
            <div key={r.name} style={{ background: '#F9F8FF', border: '1px solid #EDE9FA', borderRadius: 8, padding: '8px 10px' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#0A0A0A', marginBottom: 3 }}>{r.name}</div>
              <div style={{ fontSize: 9, color: '#6B6B6B' }}>Avail: {r.avail}</div>
              <div style={{ fontSize: 9, color: '#059669', marginTop: 2 }}>Cert {r.cert}</div>
            </div>
          ))}
        </div>
      </div>
    </MockupCard>
  )
}

/* ──────────────────────────────────────
   M06 — Visit Verification (EVV)
────────────────────────────────────── */
const EVV_ROWS = [
  { caregiver: 'Maria T.',  patient: 'R. Johnson', in: '8:02am', gps: true,  dur: '3h 58m', bill: 'Ready',    flag: false },
  { caregiver: 'Sara K.',   patient: 'D. Williams',in: '9:15am', gps: true,  dur: '⚠ 1h 22m',bill: 'Flagged', flag: true  },
  { caregiver: 'James R.',  patient: 'L. Brown',   in: '10:30am',gps: true,  dur: '4h 00m', bill: 'Ready',    flag: false },
  { caregiver: 'Priya M.',  patient: 'M. Garcia',  in: '11:00am',gps: true,  dur: '3h 45m', bill: 'Ready',    flag: false },
]

export function VisitVerificationMockup() {
  return (
    <MockupCard>
      <MockupHeader title="Visit Verification — EVV Log" sub="Today · Philadelphia Region · 4 visits" />
      <div style={{ padding: '0 0 14px' }}>
        {/* Col headers */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 60px 48px 64px 64px', gap: 8, padding: '8px 16px', borderBottom: '1px solid #F0EBF8' }}>
          {['Caregiver','Patient','Check-in','GPS','Duration','Billing'].map(h => (
            <div key={h} style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#A0A0A0' }}>{h}</div>
          ))}
        </div>
        {EVV_ROWS.map((row, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr 60px 48px 64px 64px',
            gap: 8, padding: '10px 16px',
            borderBottom: '1px solid rgba(107,63,160,0.04)',
            background: row.flag ? '#FFFBEB' : 'transparent',
          }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: '#0A0A0A' }}>{row.caregiver}</div>
            <div style={{ fontSize: 11, color: '#6B6B6B' }}>{row.patient}</div>
            <div style={{ fontSize: 11, color: '#6B6B6B' }}>{row.in}</div>
            <div style={{ fontSize: 11, color: row.gps ? '#059669' : '#B91C1C' }}>{row.gps ? '✓' : '✗'}</div>
            <div style={{ fontSize: 11, color: row.flag ? '#B45309' : '#6B6B6B', fontWeight: row.flag ? 600 : 400 }}>{row.dur}</div>
            <div>
              <Tag label={row.bill} color={row.bill === 'Ready' ? '#065F46' : '#92400E'} bg={row.bill === 'Ready' ? '#D1FAE5' : '#FEF3C7'} />
            </div>
          </div>
        ))}
        {/* Flag alert */}
        <div style={{ margin: '10px 16px 0', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '8px 12px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#92400E' }}>⚠ Shortened Visit Detected — Sara K.</div>
          <div style={{ fontSize: 10, color: '#6B6B6B', marginTop: 2 }}>Visit duration 1h 22m vs authorized 4h. Auto-flagged for review before billing sync.</div>
        </div>
      </div>
    </MockupCard>
  )
}

/* ──────────────────────────────────────
   M07 — Auto Approval Agent
────────────────────────────────────── */
const APPROVAL_ROWS = [
  { name: 'D. Chen',  type: 'Shift Interest',  rule: 'No OT · Cert valid',      status: 'approved' },
  { name: 'M. Tran',  type: 'Shift Interest',  rule: 'No OT · Cert valid',      status: 'approved' },
  { name: 'J. Kim',   type: 'PTO Request',     rule: 'Coverage confirmed',      status: 'approved' },
  { name: 'S. Patel', type: 'Shift Interest',  rule: 'No OT · Cert valid',      status: 'approved' },
  { name: 'P. Mehta', type: 'Swap Request',    rule: 'Cert mismatch — ICU req', status: 'escalated'},
  { name: 'R. Ortiz', type: 'OT Request',      rule: 'Exceeds 50h threshold',   status: 'escalated'},
]

export function AutoApprovalMockup() {
  return (
    <MockupCard>
      <MockupHeader title="Auto Approval Queue" sub="Today · 12 approved · 2 escalated" />
      {/* Stats bar */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #F0EBF8' }}>
        <div style={{ flex: 1, padding: '10px 16px', textAlign: 'center', borderRight: '1px solid #F0EBF8' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#059669' }}>12</div>
          <div style={{ fontSize: 9, color: '#6B6B6B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Auto-approved</div>
        </div>
        <div style={{ flex: 1, padding: '10px 16px', textAlign: 'center', borderRight: '1px solid #F0EBF8' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#D97706' }}>2</div>
          <div style={{ fontSize: 9, color: '#6B6B6B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Escalated</div>
        </div>
        <div style={{ flex: 1, padding: '10px 16px', textAlign: 'center' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#6B3FA0' }}>0</div>
          <div style={{ fontSize: 9, color: '#6B6B6B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Manual</div>
        </div>
      </div>
      {/* Rows */}
      <div>
        {APPROVAL_ROWS.map((r, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '9px 16px', borderBottom: '1px solid rgba(107,63,160,0.04)',
            background: r.status === 'escalated' ? '#FFFBEB' : 'transparent',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: r.status === 'approved' ? '#D1FAE5' : '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                {r.status === 'approved' ? '✓' : '!'}
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: '#0A0A0A' }}>{r.name} <span style={{ color: '#6B6B6B', fontWeight: 400 }}>· {r.type}</span></div>
                <div style={{ fontSize: 9, color: '#A0A0A0', marginTop: 1 }}>{r.rule}</div>
              </div>
            </div>
            <Tag
              label={r.status === 'approved' ? 'Approved' : 'Escalated'}
              color={r.status === 'approved' ? '#065F46' : '#92400E'}
              bg={r.status === 'approved' ? '#D1FAE5' : '#FEF3C7'}
            />
          </div>
        ))}
      </div>
    </MockupCard>
  )
}

/* ──────────────────────────────────────
   M08 — AutoSwap Agent
────────────────────────────────────── */
export function AutoSwapMockup() {
  return (
    <MockupCard>
      <MockupHeader title="AutoSwap — Shift Coverage" sub="Triggered · Mar 27 · 5:47 am" />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Trigger card */}
        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, padding: '12px 14px' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#B91C1C', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Coverage Needed</div>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#0A0A0A' }}>Marcus W. called out — Thu AM 6:00–2:00pm</div>
          <div style={{ fontSize: 11, color: '#6B6B6B', marginTop: 2 }}>RN · Unit 3B · Cardiac cert required</div>
        </div>

        <div style={{ fontSize: 10, fontWeight: 600, color: '#6B6B6B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Best Match Found</div>

        {/* Best match */}
        <div style={{
          background: '#F0FDF4', border: '1px solid #A7F3D0', borderRadius: 12, padding: '14px 16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0A' }}>David Chen</div>
              <div style={{ fontSize: 11, color: '#6B6B6B' }}>RN · Cardiac cert · Float pool</div>
            </div>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#059669' }}>97%</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 12 }}>
            {['No overtime risk', 'Cardiac certification confirmed', 'Same unit experience (Unit 3B)', 'Available 6:00am–2:00pm'].map(b => (
              <div key={b} style={{ fontSize: 11, color: '#065F46', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>✓</span> {b}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ flex: 1, background: '#6B3FA0', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 0', fontSize: 12, fontWeight: 600, cursor: 'default' }}>
              Approve Swap
            </button>
            <button style={{ flex: 1, background: '#fff', color: '#6B6B6B', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px 0', fontSize: 12, fontWeight: 500, cursor: 'default' }}>
              Decline
            </button>
          </div>
        </div>

        <div style={{ fontSize: 10, color: '#A0A0A0', textAlign: 'center' }}>
          2 other candidates available if declined
        </div>
      </div>
    </MockupCard>
  )
}

/* ──────────────────────────────────────
   M09 — Physician Credentialing
────────────────────────────────────── */
const CRED_ROWS = [
  { name: 'Dr. Priya K.',  license: 'MD-PA-3821', state: 'PA', expiry: 'Dec 2026',  status: 'valid'   },
  { name: 'Dr. James H.',  license: 'MD-PA-1194', state: 'PA', expiry: 'Apr 14 2025', status: 'expiring'},
  { name: 'Dr. Sarah M.',  license: 'MD-PA-5530', state: 'PA', expiry: 'Sep 2026',  status: 'valid'   },
  { name: 'Dr. Omar R.',   license: 'MD-NJ-0872', state: 'NJ', expiry: 'Jan 2027',  status: 'valid'   },
]

export function CredentialingMockup() {
  return (
    <MockupCard>
      <MockupHeader title="Physician Credentialing" sub="4 providers · 1 action required" />
      {/* Alert */}
      <div style={{ margin: '0 14px 4px', marginTop: 10, background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '9px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#B91C1C' }}>⚠ Expiring in 14 days — Dr. James H.</div>
          <div style={{ fontSize: 10, color: '#6B6B6B', marginTop: 1 }}>Auto-reminder sent · Renewal in progress</div>
        </div>
        <Tag label="Urgent" color="#B91C1C" bg="#FEE2E2" />
      </div>
      {/* Col headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 48px 88px 80px', gap: 8, padding: '10px 14px 6px', borderBottom: '1px solid #F0EBF8' }}>
        {['Provider','License','State','Expiry','Status'].map(h => (
          <div key={h} style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#A0A0A0' }}>{h}</div>
        ))}
      </div>
      {CRED_ROWS.map((r, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '1fr 100px 48px 88px 80px',
          gap: 8, padding: '10px 14px',
          borderBottom: '1px solid rgba(107,63,160,0.04)',
          background: r.status === 'expiring' ? '#FEF2F2' : 'transparent',
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#0A0A0A' }}>{r.name}</div>
          <div style={{ fontSize: 10, color: '#6B6B6B', fontFamily: 'monospace' }}>{r.license}</div>
          <div style={{ fontSize: 11, color: '#6B6B6B' }}>{r.state}</div>
          <div style={{ fontSize: 11, color: r.status === 'expiring' ? '#B91C1C' : '#6B6B6B', fontWeight: r.status === 'expiring' ? 600 : 400 }}>{r.expiry}</div>
          <div>
            <Tag
              label={r.status === 'expiring' ? 'Expiring' : 'Valid'}
              color={r.status === 'expiring' ? '#B91C1C' : '#065F46'}
              bg={r.status === 'expiring' ? '#FEE2E2' : '#D1FAE5'}
            />
          </div>
        </div>
      ))}
    </MockupCard>
  )
}
