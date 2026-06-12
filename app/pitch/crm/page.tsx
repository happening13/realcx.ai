'use client'

import { useRef } from 'react'

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'

// ─── Data ─────────────────────────────────────────────────────────────────────

type StatusType = 'amber' | 'navy' | 'green' | 'gray'

const ROWS: {
  name: string; location: string
  source: string; crm: string
  date: string
  status: string; statusType: StatusType
  siteVisit: string | null
  language: string
  agent: string
}[] = [
  { name: 'Rahul Mehta',       location: 'Mumbai',    source: 'MagicBricks', crm: 'Zoho CRM',    date: '5 days ago', status: 'Pending',             statusType: 'amber', siteVisit: null,             language: 'HI', agent: 'Priya'  },
  { name: 'Sunita Rao',        location: 'Bangalore', source: '99acres',      crm: 'Salesforce',  date: '5 days ago', status: 'No Answer',           statusType: 'amber', siteVisit: null,             language: 'EN', agent: 'Arjun'  },
  { name: 'Vikram Joshi',      location: 'Delhi',     source: 'Website',      crm: 'HubSpot',     date: '4 days ago', status: 'Pending',             statusType: 'amber', siteVisit: null,             language: 'EN', agent: 'Priya'  },
  { name: 'Anjali Nair',       location: 'Pune',      source: 'Housing.com',  crm: 'Zoho CRM',    date: '4 days ago', status: 'Site Visit Booked',   statusType: 'green', siteVisit: 'Sat · 10:30 AM', language: 'EN', agent: 'Meera'  },
  { name: 'Mohammed Al Farsi', location: 'Dubai',     source: 'Facebook Ad',  crm: 'Salesforce',  date: '3 days ago', status: 'Pending',             statusType: 'amber', siteVisit: null,             language: 'AR', agent: 'Priya'  },
  { name: 'Deepa Krishnan',    location: 'Hyderabad', source: '99acres',      crm: 'Zoho CRM',    date: '3 days ago', status: 'No Answer',           statusType: 'amber', siteVisit: null,             language: 'TE', agent: 'Arjun'  },
  { name: 'Arun Patel',        location: 'Ahmedabad', source: 'MagicBricks',  crm: 'HubSpot',     date: '2 days ago', status: 'Site Visit Booked',   statusType: 'green', siteVisit: 'Sun · 11:00 AM', language: 'HI', agent: 'Meera'  },
  { name: 'Fatima Sheikh',     location: 'Chennai',   source: 'Website',      crm: 'Salesforce',  date: '2 days ago', status: 'Callback Scheduled',  statusType: 'gray',  siteVisit: null,             language: 'EN', agent: 'Priya'  },
  { name: 'Sanjay Verma',      location: 'Mumbai',    source: 'Housing.com',  crm: 'Zoho CRM',    date: 'Today',      status: 'New',                 statusType: 'navy',  siteVisit: null,             language: 'HI', agent: 'Priya'  },
  { name: 'Kavitha Reddy',     location: 'Hyderabad', source: '99acres',      crm: 'Salesforce',  date: 'Today',      status: 'New',                 statusType: 'navy',  siteVisit: null,             language: 'TE', agent: 'Arjun'  },
  { name: 'Imran Khan',        location: 'Bangalore', source: 'Facebook Ad',  crm: 'HubSpot',     date: 'Today',      status: 'New',                 statusType: 'navy',  siteVisit: null,             language: 'EN', agent: 'Meera'  },
  { name: 'Lakshmi Iyer',      location: 'Delhi',     source: 'MagicBricks',  crm: 'Zoho CRM',    date: 'Today',      status: 'New',                 statusType: 'navy',  siteVisit: null,             language: 'HI', agent: 'Priya'  },
]

const COLS = ['Lead · Location', 'Source', 'CRM Sync', 'Status', 'Language', 'AI Agent', 'Date Added', '']
const GRID = '1.7fr 0.9fr 0.9fr 1.4fr 0.55fr 0.75fr 0.75fr 0.6fr'

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ label, type }: { label: string; type: StatusType }) {
  const styles: Record<StatusType, { bg: string; border: string; color: string }> = {
    amber: { bg: '#FFF3E0', border: '#E8A040', color: '#B85C00' },
    navy:  { bg: '#EEF2FF', border: 'rgba(26,39,68,0.20)', color: '#374766' },
    green: { bg: '#EDFAF3', border: '#2D5A3D', color: '#2D5A3D' },
    gray:  { bg: '#F4F5F7', border: 'rgba(26,39,68,0.15)', color: '#5A6A80' },
  }
  const s = styles[type]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '3px 8px', borderRadius: 4,
      border: `1px solid ${s.border}`,
      backgroundColor: s.bg,
      fontFamily: F, fontSize: 11, fontWeight: 600,
      color: s.color, whiteSpace: 'nowrap' as const,
      letterSpacing: '0.01em',
    }}>
      {label}
    </span>
  )
}

// ─── Language badge ───────────────────────────────────────────────────────────

const LANG_COLORS: Record<string, { bg: string; color: string }> = {
  EN: { bg: '#EEF2FF', color: '#374766' },
  HI: { bg: '#E8DFCA', color: '#7A5A2A' },
  TE: { bg: '#F0F4F0', color: '#2D5A3D' },
  AR: { bg: '#F4EFF8', color: '#5A3A7A' },
}

function LangBadge({ lang }: { lang: string }) {
  const c = LANG_COLORS[lang] ?? { bg: '#F4F5F7', color: '#5A6A80' }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      padding: '3px 8px', borderRadius: 4,
      backgroundColor: c.bg,
      fontFamily: F, fontSize: 11, fontWeight: 700,
      color: c.color, letterSpacing: '0.05em',
    }}>
      {lang}
    </span>
  )
}

// ─── CRM sync chip ────────────────────────────────────────────────────────────

const CRM_COLORS: Record<string, string> = {
  'Zoho CRM':   '#E04B1A',
  'Salesforce': '#0070D2',
  'HubSpot':    '#FF7A59',
}

function CrmChip({ crm }: { crm: string }) {
  const color = CRM_COLORS[crm] ?? '#7A8AA6'
  return (
    <span style={{
      fontFamily: F, fontSize: 10, fontWeight: 600,
      color, letterSpacing: '0.02em',
    }}>
      {crm}
    </span>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────

function CRMScreen() {
  return (
    <div style={{
      width: 1280, height: 720,
      backgroundColor: '#FFFFFF',
      fontFamily: F,
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden', borderRadius: 8,
    }}>

      {/* Nav bar */}
      <div style={{
        height: 52, backgroundColor: '#1A2744',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px', flexShrink: 0,
      }}>
        <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.10em', textTransform: 'uppercase' as const }}>
          RealCX.ai · Lead CRM
        </span>
        <span style={{ fontFamily: F, fontSize: 14, fontWeight: 400, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
          All Leads
        </span>
        <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>
          847 leads · Synced Live
        </span>
      </div>

      {/* Column headers */}
      <div style={{
        display: 'grid', gridTemplateColumns: GRID,
        padding: '0 24px', height: 38,
        alignItems: 'center',
        borderBottom: '1px solid rgba(26,39,68,0.12)',
        backgroundColor: '#FAFAF9', flexShrink: 0,
      }}>
        {COLS.map(col => (
          <span key={col} style={{
            fontFamily: F, fontSize: 10, fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase' as const,
            color: '#7A8AA6',
          }}>
            {col}
          </span>
        ))}
      </div>

      {/* Rows */}
      <div style={{ flex: 1, overflowY: 'hidden' }}>
        {ROWS.map((row, i) => (
          <div key={row.name} style={{
            display: 'grid', gridTemplateColumns: GRID,
            padding: '0 24px', height: 52,
            alignItems: 'center',
            backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8F6F2',
            borderBottom: '1px solid rgba(26,39,68,0.07)',
          }}>

            {/* Lead name + location */}
            <div>
              <p style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#1A2744', margin: 0, letterSpacing: '-0.01em' }}>
                {row.name}
              </p>
              <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '2px 0 0' }}>
                {row.location}
              </p>
            </div>

            {/* Source */}
            <span style={{ fontFamily: F, fontSize: 13, color: '#374766' }}>
              {row.source}
            </span>

            {/* CRM Sync */}
            <CrmChip crm={row.crm} />

            {/* Status */}
            <div>
              <StatusBadge label={row.status} type={row.statusType} />
            </div>

            {/* Language */}
            <div>
              <LangBadge lang={row.language} />
            </div>

            {/* AI Agent */}
            <span style={{ fontFamily: F, fontSize: 13, color: '#374766' }}>
              {row.agent}
            </span>

            {/* Date */}
            <span style={{
              fontFamily: F, fontSize: 12,
              color: row.date === 'Today' ? '#374766' : '#7A8AA6',
              fontWeight: row.date === 'Today' ? 600 : 400,
            }}>
              {row.date}
            </span>

            {/* View details */}
            <span style={{
              fontFamily: F, fontSize: 11, fontWeight: 600,
              color: '#1A2744', letterSpacing: '0.03em',
              border: '1px solid rgba(26,39,68,0.18)',
              borderRadius: 5, padding: '4px 10px',
              cursor: 'pointer', whiteSpace: 'nowrap' as const,
            }}>
              View Details
            </span>

          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{
        height: 38,
        backgroundColor: '#E8DFCA',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        borderTop: '1px solid rgba(26,39,68,0.10)',
        flexShrink: 0,
      }}>
        <span style={{ fontFamily: F, fontSize: 12, color: '#374766' }}>
          <span style={{ fontWeight: 600, color: '#1A2744' }}>847 leads</span>
          {' · '}
          <span style={{ fontWeight: 600, color: '#B85C00' }}>623 not contacted</span>
          {' · '}
          <span style={{ color: '#2D5A3D', fontWeight: 600 }}>18 site visits booked</span>
          {' · Avg lead age: '}
          <span style={{ fontWeight: 600, color: '#B85C00' }}>3.2 days</span>
        </span>
        <span style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', letterSpacing: '0.02em' }}>
          Synced to Zoho · Salesforce · HubSpot · Last updated 4 mins ago
        </span>
      </div>

    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CRMPitchPage() {
  const screenRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!screenRef.current) return
    const html2canvas = (await import('html2canvas')).default
    const canvas = await html2canvas(screenRef.current, {
      scale: 2, useCORS: true, backgroundColor: null,
    })
    const link = document.createElement('a')
    link.download = 'crm-lead-list-screen.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#080d14',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: '2rem', padding: '2rem',
    }}>
      <div ref={screenRef} style={{ borderRadius: 8, overflow: 'hidden' }}>
        <CRMScreen />
      </div>
      <button onClick={handleDownload} style={{
        fontFamily: F, fontSize: 13, fontWeight: 600,
        letterSpacing: '0.06em', textTransform: 'uppercase',
        color: '#1A2744', backgroundColor: '#C9A86C',
        border: 'none', borderRadius: 10,
        padding: '0.75rem 1.75rem', cursor: 'pointer',
      }}>
        Download PNG
      </button>
    </div>
  )
}
