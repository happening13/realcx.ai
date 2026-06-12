'use client'

import { useRef } from 'react'
import {
  LineChart, Line, XAxis, CartesianGrid, ResponsiveContainer, Tooltip,
} from 'recharts'

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'

// ─── Chart data ───────────────────────────────────────────────────────────────

const CHART_DATA = [
  { week: 'Week 1', received: 180, qualified: 60,  visits: 20  },
  { week: 'Week 2', received: 210, qualified: 95,  visits: 38  },
  { week: 'Week 3', received: 195, qualified: 110, visits: 45  },
  { week: 'Week 4', received: 240, qualified: 145, visits: 62  },
  { week: 'Week 5', received: 265, qualified: 175, visits: 78  },
  { week: 'Week 6', received: 290, qualified: 200, visits: 96  },
  { week: 'Week 7', received: 310, qualified: 228, visits: 112 },
  { week: 'Week 8', received: 340, qualified: 260, visits: 140 },
]

// ─── Campaign data ────────────────────────────────────────────────────────────

const CAMPAIGNS = [
  { name: 'Prestige Park Grove Launch', detail: '847 leads called · 71% qualified', rate: '71%' },
  { name: 'Lodha Palava Phase 4',        detail: '623 leads called · 66% qualified', rate: '66%' },
  { name: 'Investor Re-engagement Q3',  detail: '377 leads called · 58% qualified', rate: '58%' },
]

// ─── KPI tile ─────────────────────────────────────────────────────────────────

function KpiTile({
  label, value, unit, change,
}: {
  label: string
  value: string
  unit?: string
  change: string
}) {
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#FFFFFF',
      border: '1px solid rgba(26,39,68,0.10)',
      borderRadius: 12,
      padding: '20px 22px',
    }}>
      <p style={{
        fontFamily: F, fontSize: 10, fontWeight: 600,
        color: '#7A8AA6', letterSpacing: '0.10em',
        textTransform: 'uppercase' as const,
        margin: '0 0 10px',
      }}>
        {label}
      </p>
      <div style={{ display: 'flex', alignItems: 'flex-start', lineHeight: 1 }}>
        <span style={{
          fontFamily: F, fontSize: 36, fontWeight: 400,
          color: '#1A2744', lineHeight: 1,
        }}>
          {value}
        </span>
        {unit && (
          <span style={{
            fontFamily: F, fontSize: 20, fontWeight: 400,
            color: '#1A2744', lineHeight: 1,
            marginTop: 3,
          }}>
            {unit}
          </span>
        )}
      </div>
      <p style={{
        fontFamily: F, fontSize: 12, fontWeight: 600,
        color: '#2D5A3D', margin: '6px 0 0',
      }}>
        {change}
      </p>
    </div>
  )
}

// ─── Legend item ──────────────────────────────────────────────────────────────

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
      <div style={{ width: 16, height: 2, backgroundColor: color, borderRadius: 2, flexShrink: 0 }} />
      <span style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6' }}>{label}</span>
    </div>
  )
}

// ─── Campaign row ─────────────────────────────────────────────────────────────

function CampaignRow({ name, detail, rate, last }: {
  name: string; detail: string; rate: string; last: boolean
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '13px 0',
      borderBottom: last ? 'none' : '1px solid rgba(26,39,68,0.08)',
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontFamily: F, fontSize: 13, fontWeight: 600,
          color: '#1A2744', margin: '0 0 3px',
        }}>
          {name}
        </p>
        <p style={{ fontFamily: F, fontSize: 12, color: '#7A8AA6', margin: 0 }}>
          {detail}
        </p>
      </div>
      <div style={{
        marginLeft: 16, flexShrink: 0,
        backgroundColor: '#E8DFCA',
        border: '1px solid rgba(26,39,68,0.12)',
        borderRadius: 8,
        padding: '6px 14px',
        minWidth: 60,
        textAlign: 'center' as const,
      }}>
        <span style={{
          fontFamily: F, fontSize: 18, fontWeight: 600,
          color: '#1A2744',
        }}>
          {rate}
        </span>
      </div>
    </div>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────

function CampaignScreen() {
  return (
    <div style={{
      width: 1280, height: 720,
      backgroundColor: '#FFFFFF',
      fontFamily: F,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      borderRadius: 8,
    }}>
      {/* Nav bar */}
      <div style={{
        height: 52, backgroundColor: '#1A2744',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        flexShrink: 0,
      }}>
        <span style={{
          fontFamily: F, fontSize: 11, fontWeight: 600,
          color: 'rgba(255,255,255,0.55)',
          letterSpacing: '0.10em',
          textTransform: 'uppercase' as const,
        }}>
          RealCX.ai · Campaign Performance
        </span>
        <span style={{
          fontFamily: F, fontSize: 11, fontWeight: 600,
          color: '#C9A86C',
          letterSpacing: '0.10em',
          textTransform: 'uppercase' as const,
        }}>
          Last 8 Weeks · Updated Live
        </span>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: 28, display: 'flex', flexDirection: 'column', overflow: 'hidden', gap: 16 }}>

        {/* Row 1 — KPI tiles */}
        <div style={{ display: 'flex', gap: 14, flexShrink: 0 }}>
          <KpiTile label="Leads Called"       value="1,847" change="↑ 34% this month" />
          <KpiTile label="Qualification Rate" value="68%"   change="↑ 12% vs last month" />
          <KpiTile label="Site Visits Booked" value="312"   change="↑ 28% vs last month" />
          <KpiTile label="Avg Response Time"  value="47" unit="s" change="↓ from 9h 12m previously" />
        </div>

        {/* Row 2 — Chart + Campaigns */}
        <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>

          {/* Left: Line chart */}
          <div style={{
            flex: '0 0 60%',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(26,39,68,0.10)',
            borderRadius: 12,
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}>
            <p style={{
              fontFamily: F, fontSize: 10, fontWeight: 600,
              color: '#7A8AA6', letterSpacing: '0.10em',
              textTransform: 'uppercase' as const,
              margin: '0 0 18px', flexShrink: 0,
            }}>
              Lead Pipeline — 8 Week Trend
            </p>

            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CHART_DATA} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="rgba(26,39,68,0.06)" strokeWidth={1} />
                  <XAxis
                    dataKey="week"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontFamily: F, fontSize: 12, fill: '#7A8AA6' }}
                    dy={8}
                  />
                  <Tooltip
                    contentStyle={{
                      fontFamily: F, fontSize: 12,
                      border: '1px solid rgba(26,39,68,0.10)',
                      borderRadius: 8,
                      backgroundColor: '#FFFFFF',
                      color: '#1A2744',
                    }}
                    itemStyle={{ color: '#1A2744' }}
                    cursor={{ stroke: 'rgba(26,39,68,0.06)', strokeWidth: 1 }}
                  />
                  <Line type="monotone" dataKey="received"  name="Leads Received"
                    stroke="rgba(26,39,68,0.22)" strokeWidth={1.5}
                    dot={{ r: 4, fill: 'rgba(26,39,68,0.22)', strokeWidth: 0 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="qualified" name="Leads Qualified"
                    stroke="#1A2744" strokeWidth={2}
                    dot={{ r: 5, fill: '#1A2744', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="visits"    name="Site Visits Booked"
                    stroke="#C9A86C" strokeWidth={2}
                    dot={{ r: 5, fill: '#C9A86C', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'flex', gap: 16, marginTop: 14, flexShrink: 0 }}>
              <LegendItem color="rgba(26,39,68,0.22)" label="Leads Received" />
              <LegendItem color="#1A2744"              label="Leads Qualified" />
              <LegendItem color="#C9A86C"              label="Site Visits Booked" />
            </div>
          </div>

          {/* Right: Active campaigns */}
          <div style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(26,39,68,0.10)',
            borderRadius: 12,
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}>
            <p style={{
              fontFamily: F, fontSize: 10, fontWeight: 600,
              color: '#C9A86C', letterSpacing: '0.10em',
              textTransform: 'uppercase' as const,
              margin: '0 0 4px', flexShrink: 0,
            }}>
              Active Campaigns
            </p>
            <p style={{
              fontFamily: F, fontSize: 12, color: '#7A8AA6',
              margin: '0 0 12px', flexShrink: 0,
            }}>
              Qualification rate by project
            </p>
            <div style={{ flex: 1 }}>
              {CAMPAIGNS.map((c, i) => (
                <CampaignRow
                  key={c.name}
                  name={c.name}
                  detail={c.detail}
                  rate={c.rate}
                  last={i === CAMPAIGNS.length - 1}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CampaignPage() {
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
    link.download = 'campaign-screen.png'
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
        <CampaignScreen />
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
