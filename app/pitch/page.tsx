'use client'

import { useRef } from 'react'

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'

// ─── Indicators ───────────────────────────────────────────────────────────────

function RedDot() {
  return (
    <span style={{
      width: 8, height: 8, borderRadius: '50%',
      backgroundColor: '#E84040',
      display: 'block', flexShrink: 0,
    }} />
  )
}

function Badge({ label, bg }: { label: string; bg: string }) {
  return (
    <span style={{
      minWidth: 20, height: 20, borderRadius: 10,
      backgroundColor: bg,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: F, fontSize: 11, fontWeight: 700, color: '#FFFFFF',
      padding: '0 6px', flexShrink: 0,
    }}>
      {label}
    </span>
  )
}

function AmberWarning() {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
      <path d="M10 2.5L18 17H2L10 2.5Z"
        stroke="#C9A86C" strokeWidth={1.5} strokeLinejoin="round"
        fill="rgba(201,168,108,0.14)" />
      <path d="M10 8v4" stroke="#C9A86C" strokeWidth={1.5} strokeLinecap="round" />
      <circle cx={10} cy={14} r={0.9} fill="#C9A86C" />
    </svg>
  )
}

// ─── Notification card ────────────────────────────────────────────────────────

function NotificationCard({
  app, appColor, title, subtitle, bg, zIndex,
  indicator, borderLeft, overlap,
}: {
  app: string; appColor: string; title: string; subtitle: string
  bg: string; zIndex: number; indicator: React.ReactNode
  borderLeft: boolean; overlap: boolean
}) {
  return (
    <div style={{
      backgroundColor: bg,
      borderRadius: 16,
      padding: '12px 14px 14px',
      position: 'relative',
      zIndex,
      marginTop: overlap ? 8 : 0,
      borderLeft: borderLeft ? '3px solid #C9A86C' : undefined,
    }}>
      {/* App label row */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 6,
      }}>
        <span style={{
          fontFamily: F, fontSize: 11, fontWeight: 600,
          letterSpacing: '0.04em', textTransform: 'uppercase' as const,
          color: appColor,
        }}>
          {app}
        </span>
        {indicator}
      </div>

      {/* Title */}
      <p style={{
        fontFamily: F, fontSize: 14, fontWeight: 600,
        color: '#1A2744', lineHeight: 1.35,
        margin: '0 0 4px',
      }}>
        {title}
      </p>

      {/* Subtitle */}
      <p style={{
        fontFamily: F, fontSize: 12, fontWeight: 400,
        color: '#7A8AA6', lineHeight: 1.4,
        margin: 0,
      }}>
        {subtitle}
      </p>
    </div>
  )
}

// ─── Cards data ───────────────────────────────────────────────────────────────

const CARDS = [
  {
    app: 'RealCX.ai',    appColor: '#C9A86C',
    title: 'New lead assigned — Rahul Mehta',
    subtitle: 'Source: MagicBricks · 2h ago',
    bg: 'rgba(255,255,255,0.95)', zIndex: 4,
    indicator: <RedDot />, borderLeft: false,
  },
  {
    app: 'Phone',        appColor: '#7A8AA6',
    title: 'Missed call — +91 97XXX XXXXX',
    subtitle: '1h 44m ago · no callback',
    bg: 'rgba(255,255,255,0.88)', zIndex: 3,
    indicator: <Badge label="1" bg="#E84040" />, borderLeft: false,
  },
  {
    app: 'WhatsApp',     appColor: '#7A8AA6',
    title: 'Hello, I had enquired about your 3BHK…',
    subtitle: '58 min ago · unread',
    bg: 'rgba(255,255,255,0.80)', zIndex: 2,
    indicator: <Badge label="2" bg="#25C940" />, borderLeft: false,
  },
  {
    app: 'CRM Alert',    appColor: '#7A8AA6',
    title: 'Lead ageing: 2h 12m — No action taken',
    subtitle: 'Assign or respond now',
    bg: 'rgba(255,255,255,0.70)', zIndex: 1,
    indicator: <AmberWarning />, borderLeft: true,
  },
]

// ─── Screen ───────────────────────────────────────────────────────────────────

function MissedLeadScreen() {
  return (
    <div style={{
      width: 390, height: 844,
      backgroundColor: '#1A2744',
      borderRadius: 52,
      overflow: 'hidden',
      position: 'relative',
      border: '1px solid rgba(255,255,255,0.08)',
      fontFamily: F,
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* ── Status bar ── */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 28px 0',
        flexShrink: 0,
      }}>
        <span style={{
          fontFamily: F, fontSize: 16, fontWeight: 600,
          color: '#FFFFFF', letterSpacing: '-0.03em',
        }}>
          9:41
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {/* Signal */}
          <svg width={18} height={13} viewBox="0 0 18 13" fill="none">
            {[2, 5, 8, 11].map((x, i) => (
              <rect key={x} x={x} y={13 - (i + 1) * 3} width={3} height={(i + 1) * 3}
                rx={1.5} fill={i < 3 ? '#FFFFFF' : 'rgba(255,255,255,0.32)'} />
            ))}
          </svg>
          {/* WiFi */}
          <svg width={16} height={13} viewBox="0 0 16 13" fill="none">
            <circle cx={8} cy={11.5} r={1.25} fill="#FFFFFF" />
            <path d="M5.2 8.8C6.1 7.9 6.9 7.5 8 7.5s1.9.4 2.8 1.3"
              stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" fill="none" />
            <path d="M2.8 6.3C4.3 4.8 6 4 8 4s3.7.8 5.2 2.3"
              stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" fill="none" />
          </svg>
          {/* Battery */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <div style={{
              width: 24, height: 12, borderRadius: 3.5,
              border: '1.5px solid rgba(255,255,255,0.55)',
              padding: 2,
              display: 'flex', alignItems: 'center',
            }}>
              <div style={{
                width: '75%', height: '100%',
                borderRadius: 1.5, backgroundColor: '#FFFFFF',
              }} />
            </div>
            <div style={{
              width: 2, height: 5, borderRadius: '0 2px 2px 0',
              backgroundColor: 'rgba(255,255,255,0.45)',
            }} />
          </div>
        </div>
      </div>

      {/* ── Date ── */}
      <div style={{ textAlign: 'center', padding: '18px 0 0', flexShrink: 0 }}>
        <p style={{
          fontFamily: F, fontSize: 14, fontWeight: 400,
          color: 'rgba(255,255,255,0.45)', letterSpacing: '0.01em',
          margin: 0,
        }}>
          Thursday, 14 March
        </p>
      </div>

      {/* ── Notification count label ── */}
      <div style={{ padding: '20px 20px 10px', flexShrink: 0 }}>
        <p style={{
          fontFamily: F, fontSize: 11, fontWeight: 600,
          letterSpacing: '0.10em', textTransform: 'uppercase' as const,
          color: 'rgba(255,255,255,0.32)', margin: 0,
        }}>
          4 Notifications
        </p>
      </div>

      {/* ── Notification stack ── */}
      <div style={{ padding: '0 14px', flexShrink: 0 }}>
        {CARDS.map((card, i) => (
          <NotificationCard key={card.app} {...card} overlap={i > 0} />
        ))}
      </div>

      {/* ── Bottom copy ── */}
      <div style={{
        marginTop: 44,
        textAlign: 'center',
        padding: '0 40px',
        flexShrink: 0,
      }}>
        <p style={{
          fontFamily: F, fontSize: 30, fontWeight: 400,
          color: '#FFFFFF', lineHeight: 1.2,
          letterSpacing: '-0.04em', margin: '0 0 4px',
        }}>
          A buyer waited.
        </p>
        <p style={{
          fontFamily: F, fontSize: 30, fontWeight: 400,
          color: '#C9A86C', lineHeight: 1.2,
          letterSpacing: '-0.04em', margin: 0,
        }}>
          Your team didn&apos;t.
        </p>
      </div>

      {/* ── Home indicator ── */}
      <div style={{
        position: 'absolute', bottom: 10, left: '50%',
        transform: 'translateX(-50%)',
        width: 120, height: 5, borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.20)',
      }} />

    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PitchPage() {
  const screenRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!screenRef.current) return
    const html2canvas = (await import('html2canvas')).default
    const canvas = await html2canvas(screenRef.current, {
      scale: 3,
      useCORS: true,
      backgroundColor: null,
    })
    const link = document.createElement('a')
    link.download = 'missed-lead-screen.png'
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
      <div ref={screenRef}>
        <MissedLeadScreen />
      </div>
      <button
        onClick={handleDownload}
        style={{
          fontFamily: F,
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: '#1A2744',
          backgroundColor: '#C9A86C',
          border: 'none',
          borderRadius: '10px',
          padding: '0.75rem 1.75rem',
          cursor: 'pointer',
        }}
      >
        Download PNG
      </button>
    </div>
  )
}
