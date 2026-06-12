'use client'

import { useRef } from 'react'

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'

// ─── Shared ───────────────────────────────────────────────────────────────────

function Divider({ color = 'rgba(26,39,68,0.12)', my = 16 }: { color?: string; my?: number }) {
  return <div style={{ height: 1, backgroundColor: color, margin: `${my}px 0` }} />
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontFamily: F, fontSize: 10, fontWeight: 600,
      color: '#7A8AA6', letterSpacing: '0.09em',
      textTransform: 'uppercase' as const,
      display: 'block', marginBottom: 4,
    }}>
      {children}
    </span>
  )
}

// ─── Left column ──────────────────────────────────────────────────────────────

const TILES = [
  { label: 'Project Interest',  value: 'Prestige Park Grove, Phase 3' },
  { label: 'Configuration',     value: '2BHK · East facing'           },
  { label: 'Budget',            value: '₹75L – ₹90L'                 },
  { label: 'Timeline',          value: 'Under 4 months'               },
  { label: 'Purpose',           value: 'End use — relocating'         },
  { label: 'Decision Maker',    value: 'Self + Spouse'                },
]

const TAGS = [
  'Hot Lead', 'Site Visit Confirmed', 'Budget Qualified',
  'Vastu Preference', 'Referral Signal',
]

const ACTIONS = [
  { label: 'Assign Agent',       primary: true  },
  { label: 'View Transcript',    primary: false },
  { label: 'Schedule Follow-up', primary: false },
]

function LeftColumn() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>

      {/* ── Lead identity card ── */}
      <div style={{
        backgroundColor: '#F4F0E8',
        border: '1px solid rgba(26,39,68,0.12)',
        borderRadius: 8,
        padding: '20px 22px',
        flex: 1,
      }}>
        {/* Avatar + name + score */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Avatar */}
          <div style={{
            width: 44, height: 44, borderRadius: 4, flexShrink: 0,
            backgroundColor: '#1A2744',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: F, fontSize: 18, fontWeight: 600, color: '#C9A86C' }}>
              AK
            </span>
          </div>

          {/* Name stack */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{
              fontFamily: F, fontSize: 18, fontWeight: 600,
              color: '#1A2744', letterSpacing: '-0.02em', margin: '0 0 3px',
            }}>
              Arjun Kapoor
            </p>
            <p style={{ fontFamily: F, fontSize: 12, color: '#7A8AA6', margin: 0 }}>
              +91 98XXX XXXXX · 99acres · Inbound
            </p>
          </div>

          {/* Score badge */}
          <div style={{
            flexShrink: 0,
            display: 'inline-flex', alignItems: 'center',
            backgroundColor: '#E8F5EE',
            border: '1px solid #2D5A3D',
            borderRadius: 4, padding: '5px 12px',
          }}>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#2D5A3D' }}>
              91 · Hot
            </span>
          </div>
        </div>

        <Divider />

        {/* Data fields — 2-col grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {TILES.map(({ label, value }) => (
            <div key={label} style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(26,39,68,0.10)',
              borderRadius: 6,
              padding: '10px 12px',
            }}>
              <Label>{label}</Label>
              <span style={{ fontFamily: F, fontSize: 13, color: '#1A2744' }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tags row ── */}
      <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {TAGS.map(tag => (
          <span key={tag} style={{
            fontFamily: F, fontSize: 11, fontWeight: 600, color: '#374766',
            backgroundColor: '#E8DFCA',
            border: '1px solid rgba(26,39,68,0.15)',
            borderRadius: 4, padding: '4px 10px',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* ── Action buttons ── */}
      <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
        {ACTIONS.map(({ label, primary }) => (
          <button key={label} style={{
            fontFamily: F, fontSize: 13, fontWeight: 600,
            padding: '10px 20px', borderRadius: 4,
            cursor: 'pointer',
            border: primary ? 'none' : '1px solid rgba(26,39,68,0.25)',
            backgroundColor: primary ? '#1A2744' : 'transparent',
            color: primary ? '#FFFFFF' : '#374766',
          }}>
            {label}
          </button>
        ))}
      </div>

    </div>
  )
}

// ─── Right column ─────────────────────────────────────────────────────────────

const SCORE_ROWS = [
  { label: 'Intent',               pct: 95 },
  { label: 'Budget fit',           pct: 88 },
  { label: 'Timeline',             pct: 85 },
  { label: 'Decision authority',   pct: 72 },
]

const CRM_PILLS = ['Sell.do', 'LeadSquared', 'Salesforce', 'WhatsApp']

function ScoreBar({ label, pct }: { label: string; pct: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{
        fontFamily: F, fontSize: 12, color: '#374766',
        width: 130, flexShrink: 0,
      }}>
        {label}
      </span>
      <div style={{
        flex: 1, height: 4,
        backgroundColor: 'rgba(26,39,68,0.10)',
        borderRadius: 2, overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct}%`, height: '100%',
          backgroundColor: '#1A2744', borderRadius: 2,
        }} />
      </div>
      <span style={{
        fontFamily: F, fontSize: 12, fontWeight: 600,
        color: '#1A2744', width: 28, textAlign: 'right' as const, flexShrink: 0,
      }}>
        {pct}
      </span>
    </div>
  )
}

function RightColumn() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>

      {/* ── AI Call Summary ── */}
      <div style={{
        backgroundColor: '#1A2744',
        borderRadius: 8,
        padding: '22px 24px',
      }}>
        <p style={{
          fontFamily: F, fontSize: 10, fontWeight: 600,
          color: '#C9A86C', letterSpacing: '0.12em',
          textTransform: 'uppercase' as const, margin: '0 0 14px',
        }}>
          AI Call Summary
        </p>

        <p style={{
          fontFamily: F, fontSize: 13, fontWeight: 400,
          color: '#E8DFCA', lineHeight: 1.7, margin: 0,
        }}>
          Arjun is relocating from Hyderabad with his spouse within 4 months.
          Strong preference for east-facing units due to Vastu. Budget confirmed
          at ₹75–90L. Mentioned a friend who recently bought in this project.
          High urgency. Recommend assigning senior advisor and scheduling a site
          visit this weekend.
        </p>

        <Divider color="rgba(255,255,255,0.10)" my={16} />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: F, fontSize: 12, color: '#7A8AA6' }}>
            Duration: <span style={{ color: 'rgba(255,255,255,0.55)' }}>3m 12s</span>
          </span>
          <span style={{ fontFamily: F, fontSize: 12, color: '#7A8AA6' }}>
            Language: <span style={{ color: 'rgba(255,255,255,0.55)' }}>English</span>
          </span>
        </div>
      </div>

      {/* ── CRM Sync strip ── */}
      <div style={{ marginTop: 16 }}>
        <p style={{
          fontFamily: F, fontSize: 10, fontWeight: 600,
          color: '#7A8AA6', letterSpacing: '0.10em',
          textTransform: 'uppercase' as const, margin: '0 0 8px',
        }}>
          Synced To
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CRM_PILLS.map(name => (
            <span key={name} style={{
              fontFamily: F, fontSize: 11, fontWeight: 600, color: '#1A2744',
              backgroundColor: '#E8DFCA',
              border: '1px solid rgba(26,39,68,0.15)',
              borderRadius: 4, padding: '5px 12px',
            }}>
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* ── Score breakdown ── */}
      <div style={{
        marginTop: 16,
        backgroundColor: '#F4F0E8',
        border: '1px solid rgba(26,39,68,0.12)',
        borderRadius: 8,
        padding: '16px 18px',
        flex: 1,
      }}>
        <p style={{
          fontFamily: F, fontSize: 10, fontWeight: 600,
          color: '#7A8AA6', letterSpacing: '0.10em',
          textTransform: 'uppercase' as const, margin: '0 0 14px',
        }}>
          Score Breakdown
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {SCORE_ROWS.map(row => (
            <ScoreBar key={row.label} {...row} />
          ))}
        </div>
      </div>

    </div>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────

function LeadRecordScreen() {
  return (
    <div style={{
      width: 1280, height: 720,
      backgroundColor: '#FFFFFF',
      fontFamily: F,
      display: 'flex',
      flexDirection: 'column',
      borderRadius: 8,
      overflow: 'hidden',
    }}>
      {/* ── Top bar ── */}
      <div style={{
        height: 52,
        backgroundColor: '#1A2744',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        flexShrink: 0,
      }}>
        <span style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
          realcx.ai
        </span>
        <span style={{ fontFamily: F, fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.40)' }}>
          Lead Intelligence Record
        </span>
        <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: '#C9A86C' }}>
          Auto-synced · 2 minutes ago
        </span>
      </div>

      {/* ── Main layout ── */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '58fr 42fr',
        gap: 24,
        padding: 28,
        overflow: 'hidden',
        minHeight: 0,
      }}>
        <LeftColumn />
        <RightColumn />
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LeadRecordPage() {
  const screenRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!screenRef.current) return
    const html2canvas = (await import('html2canvas')).default
    const canvas = await html2canvas(screenRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    })
    const link = document.createElement('a')
    link.download = 'lead-record-screen.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#080d14',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2rem',
      padding: '2rem',
    }}>
      <div ref={screenRef} style={{ borderRadius: 8, overflow: 'hidden' }}>
        <LeadRecordScreen />
      </div>
      <button
        onClick={handleDownload}
        style={{
          fontFamily: F, fontSize: 13, fontWeight: 600,
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: '#1A2744', backgroundColor: '#C9A86C',
          border: 'none', borderRadius: 10,
          padding: '0.75rem 1.75rem', cursor: 'pointer',
        }}
      >
        Download PNG
      </button>
    </div>
  )
}
