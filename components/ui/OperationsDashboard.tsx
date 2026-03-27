// components/ui/OperationsDashboard.tsx
// Hero product mockup — M01 from spec

const SHIFT_ROWS = [
  { agent: 'SA', color: '#3B82F6', name: 'AM Caregiver — 6:00 am', meta: 'Maria T. · RN · 8h',    staff: 'David Chen', location: 'Unit 3B',   time: '6:00 am',  status: 'resolved' as const },
  { agent: 'AS', color: '#F59E0B', name: 'PM Float — 3:00 pm',     meta: 'CNA · 8h · Float pool', staff: 'Matching…', location: 'ICU South', time: '3:00 pm',  status: 'filling'  as const },
  { agent: 'AA', color: '#10B981', name: 'Overnight — 11:00 pm',   meta: 'LPN · 10h · James R.',  staff: 'James R.',  location: 'Wing B',   time: '11:00 pm', status: 'resolved' as const },
  { agent: 'SC', color: '#8B5CF6', name: 'Evening — 7:00 pm',      meta: 'RN · 8h · Cardiology',  staff: 'Pending',   location: 'Cardio',   time: '7:00 pm',  status: 'open'     as const },
]

const STATUS_STYLES = {
  resolved: { color: '#065F46', bg: '#D1FAE5', label: 'Resolved' },
  filling:  { color: '#1D4ED8', bg: '#DBEAFE', label: 'Filling'  },
  open:     { color: '#92400E', bg: '#FEF3C7', label: 'Open'     },
}

export function OperationsDashboard() {
  return (
    <div style={{
      background:   '#FFFFFF',
      border:       '1px solid #E9E3FA',
      borderRadius: '20px 20px 0 0',
      boxShadow:    '0 0 0 1px rgba(107,63,160,0.05), 0 8px 40px rgba(107,63,160,0.08), 0 32px 80px rgba(107,63,160,0.10)',
      overflow:     'hidden',
    }}>
      {/* Browser chrome */}
      <div style={{
        background: '#FAFAFA', borderBottom: '1px solid #F0EBF8',
        padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['#FF5F57','#FFBD2E','#28CA41'].map(c => (
            <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
          ))}
        </div>
        <div style={{
          flex: 1, background: '#F3EEF9',
          border: '1px solid rgba(107,63,160,0.10)',
          borderRadius: 6, padding: '5px 12px',
          fontSize: 12, color: 'var(--color-ink-muted)',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          🔒&nbsp; app.quickflows.ai / operations
        </div>
      </div>

      {/* Dashboard = sidebar + main */}
      <div style={{ display: 'flex', height: 520 }}>

        {/* Sidebar */}
        <aside style={{
          width: 196, flexShrink: 0,
          borderRight: '1px solid #F0EBF8',
          background: '#FDFCFF',
          display: 'flex', flexDirection: 'column',
        }}>
          {/* Sidebar logo */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '18px 16px', borderBottom: '1px solid #F0EBF8',
          }}>
            <div style={{
              width: 22, height: 22, background: '#0A0A0A',
              borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="10" height="10" viewBox="0 0 20 20" fill="none">
                <path d="M10 3C10 3 16 7.5 16 12C16 15.3 13.3 18 10 18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="10" cy="10" r="2.5" fill="white"/>
              </svg>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '-0.02em' }}>Quickflows</span>
          </div>

          <SidebarSection label="Operations" />
          <SidebarItem label="Shift Operations" active badge="3" />
          <SidebarItem label="Scheduling" />
          <SidebarItem label="Workforce" />
          <SidebarItem label="Credentials" />
          <SidebarSection label="Finance" />
          <SidebarItem label="Reconciliation" />
          <SidebarItem label="Contracts" />
        </aside>

        {/* Main */}
        <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <div style={{
            padding: '18px 22px 14px', borderBottom: '1px solid #F0EBF8',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          }}>
            <div>
              <h2 style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 4 }}>
                Shift Operations
              </h2>
              <div style={{ fontSize: 11, color: 'var(--color-ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>Philadelphia</span>
                <span style={{ color: 'var(--color-ink-faint)' }}>·</span>
                <span>Today, Mar 27</span>
                <span style={{ color: 'var(--color-ink-faint)' }}>·</span>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  fontSize: 10, fontWeight: 500, color: '#065F46', background: '#D1FAE5',
                  borderRadius: 20, padding: '2px 8px',
                }}>
                  <span style={{
                    width: 5, height: 5, borderRadius: '50%', background: '#10B981',
                    animation: 'pulse 2s ease-in-out infinite',
                  }} />
                  Real-time
                </span>
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 10, padding: '14px 22px', borderBottom: '1px solid #F0EBF8',
          }}>
            <StatCard label="Open Shifts"   value="0"   valueColor="#059669" sub="✓ All covered" />
            <StatCard label="Gaps Closed"   value="34"  valueColor="var(--color-brand)" sub="Agents resolved" />
            <StatCard label="Agents Active" value="3"   valueColor="var(--color-ink)" sub="Running now" />
            <StatCard label="Avg Fill Time" value="28s" valueColor="var(--color-ink)" sub="↓ 62% vs manual" />
          </div>

          {/* Table header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 22px 7px' }}>
            <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Recent Activity</span>
            <span style={{
              fontSize: 10, color: 'var(--color-ink-faint)',
              background: '#F3EEF9', border: '1px solid rgba(107,63,160,0.10)',
              borderRadius: 5, padding: '2px 8px',
            }}>All statuses ↓</span>
          </div>

          {/* Col headers */}
          <div style={{ display: 'grid', gridTemplateColumns: '26px 1fr 96px 88px 74px 80px', gap: 10, padding: '0 22px 6px' }}>
            {['', 'Shift', 'Staff', 'Location', 'Time', 'Status'].map(h => (
              <span key={h} style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-ink-faint)' }}>
                {h}
              </span>
            ))}
          </div>

          {/* Shift rows */}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            {SHIFT_ROWS.map((row) => {
              const s = STATUS_STYLES[row.status]
              return (
                <div
                  key={row.name}
                  style={{
                    display: 'grid', gridTemplateColumns: '26px 1fr 96px 88px 74px 80px',
                    alignItems: 'center', gap: 10, padding: '8px 22px',
                    borderBottom: '1px solid rgba(107,63,160,0.04)',
                  }}
                >
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: row.color, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 7, fontWeight: 800, flexShrink: 0,
                  }}>
                    {row.agent}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-ink)', marginBottom: 1 }}>{row.name}</div>
                    <div style={{ fontSize: 9, color: 'var(--color-ink-faint)' }}>{row.meta}</div>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--color-ink-muted)' }}>{row.staff}</div>
                  <div style={{ fontSize: 10, color: 'var(--color-ink-muted)' }}>{row.location}</div>
                  <div style={{ fontSize: 10, color: 'var(--color-ink-muted)' }}>{row.time}</div>
                  <div>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em',
                      padding: '2px 7px', borderRadius: 20,
                      color: s.color, background: s.bg,
                    }}>
                      <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'currentColor' }} />
                      {s.label}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </main>
      </div>
    </div>
  )
}

function SidebarSection({ label }: { label: string }) {
  return (
    <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-ink-faint)', padding: '14px 16px 5px' }}>
      {label}
    </div>
  )
}

function SidebarItem({ label, active, badge }: { label: string; active?: boolean; badge?: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '7px 16px', fontSize: 12, cursor: 'default',
      color: active ? 'var(--color-brand)' : 'var(--color-ink-muted)',
      fontWeight: active ? 500 : 400,
      background: active ? 'rgba(107,63,160,0.05)' : 'transparent',
      borderLeft: active ? '2px solid var(--color-brand)' : '2px solid transparent',
    }}>
      <span style={{ width: 14, height: 14, opacity: active ? 1 : 0.5 }}>
        <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <rect x="1" y="1" width="4" height="4" rx="0.75"/><rect x="9" y="1" width="4" height="4" rx="0.75"/>
          <rect x="1" y="9" width="4" height="4" rx="0.75"/><rect x="9" y="9" width="4" height="4" rx="0.75"/>
        </svg>
      </span>
      {label}
      {badge && (
        <span style={{ marginLeft: 'auto', background: 'rgba(107,63,160,0.10)', color: 'var(--color-brand)', fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 8 }}>
          {badge}
        </span>
      )}
    </div>
  )
}

function StatCard({ label, value, valueColor, sub }: { label: string; value: string; valueColor: string; sub: string }) {
  return (
    <div style={{
      background: '#FDFCFF', border: '1px solid rgba(107,63,160,0.08)',
      borderRadius: 10, padding: '11px 13px',
    }}>
      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-ink-faint)', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 4, color: valueColor }}>
        {value}
      </div>
      <div style={{ fontSize: 9, color: 'var(--color-ink-muted)' }}>{sub}</div>
    </div>
  )
}
