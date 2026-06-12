'use client'

import { useRef } from 'react'

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'

// ─── Chat messages ────────────────────────────────────────────────────────────

const MESSAGES: { role: 'AI' | 'LEAD'; text: string }[] = [
  { role: 'AI',   text: 'Hi Arjun, you enquired about a 2BHK at Prestige Park Grove — is now a good time?' },
  { role: 'LEAD', text: 'Yes, go ahead.' },
  { role: 'AI',   text: 'Are you looking to move in within 6 months, or is this more of an investment decision?' },
  { role: 'LEAD', text: "We're planning to move in — within 4 months ideally." },
]

// ─── Icons ────────────────────────────────────────────────────────────────────

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
    </svg>
  )
}

function MicIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <rect x="9" y="2" width="6" height="12" rx="3" fill="white"/>
      <path d="M5 11a7 7 0 0 0 14 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="12" y1="18" x2="12" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="9" y1="22" x2="15" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

// ─── Pulsing dots ─────────────────────────────────────────────────────────────

function PulsingDots() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
      {[0, 1, 2].map(i => (
        <span
          key={i}
          style={{
            width: 5, height: 5, borderRadius: '50%',
            backgroundColor: '#C9A86C',
            display: 'block',
            animation: `pulse-dot 1.2s ease-in-out ${i * 0.22}s infinite`,
          }}
        />
      ))}
    </span>
  )
}

// ─── Extracted data rows ──────────────────────────────────────────────────────

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
      <circle cx={8} cy={8} r={7} fill={`${color}18`} stroke={color} strokeWidth={1.5} />
      <path d="M5 8l2 2 4-4" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function EmptyCircle() {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
      <circle cx={8} cy={8} r={7} stroke="#7A8AA6" strokeWidth={1.5} strokeDasharray="3 2" />
    </svg>
  )
}

type DataRowState = 'confirmed' | 'extracting' | 'pending'

function DataRow({
  label, value, state, last,
}: {
  label: string; value: string; state: DataRowState; last: boolean
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: last ? 'none' : '1px solid rgba(26,39,68,0.06)',
    }}>
      <div style={{ flex: 1 }}>
        <p style={{
          fontFamily: F, fontSize: 12, fontWeight: 600,
          color: '#7A8AA6', letterSpacing: '0.06em',
          textTransform: 'uppercase' as const, margin: '0 0 3px',
        }}>
          {label}
        </p>
        <p style={{
          fontFamily: F, fontSize: 13,
          fontWeight: state === 'confirmed' ? 600 : 400,
          fontStyle: state === 'extracting' ? 'italic' : 'normal',
          color: state === 'confirmed' ? '#1A2744' : '#7A8AA6',
          margin: 0,
        }}>
          {value}
        </p>
      </div>
      <div style={{ marginLeft: 12, flexShrink: 0 }}>
        {state === 'confirmed'  && <CheckIcon color="#2D5A3D" />}
        {state === 'extracting' && <PulsingDots />}
        {state === 'pending'    && <EmptyCircle />}
      </div>
    </div>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────

function LiveCallScreen() {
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

      {/* ── Nav bar ── */}
      <div style={{
        height: 56, backgroundColor: '#1A2744',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        flexShrink: 0,
      }}>
        <span style={{
          fontFamily: F, fontSize: 16, fontWeight: 600,
          color: '#FFFFFF', letterSpacing: '-0.04em',
        }}>
          realcx.ai
        </span>

        {/* Center pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Active calls */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            backgroundColor: 'rgba(255,255,255,0.10)',
            padding: '6px 14px', borderRadius: 4,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#4ADE80', flexShrink: 0, display: 'block' }} />
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>
              3 Active Calls
            </span>
          </div>

          {/* Calls today */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            backgroundColor: 'rgba(255,255,255,0.08)',
            padding: '6px 14px', borderRadius: 4,
          }}>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#C9A86C' }}>
              ↑ 12 Calls Today
            </span>
          </div>

          {/* Avg response */}
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.06)',
            padding: '6px 14px', borderRadius: 4,
          }}>
            <span style={{ fontFamily: F, fontSize: 13, fontWeight: 400, color: 'rgba(255,255,255,0.50)' }}>
              Avg Response: <span style={{ color: '#C9A86C', fontWeight: 600 }}>48s</span>
            </span>
          </div>
        </div>

        <span style={{ fontFamily: F, fontSize: 13, fontWeight: 400, color: 'rgba(255,255,255,0.38)' }}>
          Live Dashboard
        </span>
      </div>

      {/* ── Main content ── */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '55fr 45fr',
        gap: 24,
        padding: 28,
        overflow: 'hidden',
      }}>

        {/* ── LEFT PANEL — Active call ── */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1.5px solid #E2E5EC',
          borderRadius: 16,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 2px 16px rgba(26,39,68,0.07)',
        }}>
          {/* Card header */}
          <div style={{
            display: 'flex', alignItems: 'center',
            padding: '14px 18px',
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid #ECEEF3',
            gap: 12, flexShrink: 0,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              backgroundColor: '#1A2744',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <PhoneIcon />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: F, fontSize: 14, fontWeight: 700, color: '#1A2744', lineHeight: 1.2 }}>
                RealCX Voice Agent
              </div>
              <div style={{ fontFamily: F, fontSize: 12, color: '#8A93A8', marginTop: 2 }}>
                Appointment Booking · English / Hindi
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E', display: 'block' }} />
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#1A2744' }}>LIVE</span>
            </div>
          </div>

          {/* Chat area */}
          <div style={{
            flex: 1,
            backgroundColor: '#F6F7FA',
            padding: '18px 16px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            overflow: 'hidden',
          }}>
            {MESSAGES.map((msg, i) => {
              const isAI = msg.role === 'AI'
              return (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: isAI ? 'flex-start' : 'flex-end' }}>
                  <div style={{
                    backgroundColor: isAI ? '#E9EBEF' : '#E2E4EA',
                    borderRadius: isAI ? '14px 14px 14px 4px' : '14px 14px 4px 14px',
                    padding: '10px 14px',
                    maxWidth: '80%',
                  }}>
                    <p style={{
                      fontFamily: F, fontSize: 13, fontWeight: 400,
                      color: '#1A2744', lineHeight: 1.55,
                      margin: 0, wordBreak: 'break-word',
                    }}>
                      {msg.text}
                    </p>
                  </div>
                  <span style={{
                    fontFamily: F, fontSize: 10, color: '#9AA2B4',
                    marginTop: 4,
                    marginLeft: isAI ? 4 : 0,
                    marginRight: isAI ? 0 : 4,
                  }}>
                    {isAI ? 'Priya · AI Agent' : 'Arjun · Lead'}
                  </span>
                </div>
              )
            })}

            {/* Typing dots */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, paddingLeft: 2 }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#BFC4D0', display: 'block' }} />
              ))}
            </div>
          </div>

          {/* Speaking button */}
          <div style={{ padding: '10px 16px 16px', backgroundColor: '#F6F7FA', flexShrink: 0 }}>
            <div style={{
              backgroundColor: '#5D6B85',
              borderRadius: 999,
              padding: '12px 20px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 8,
            }}>
              <MicIcon />
              <span style={{ fontFamily: F, fontSize: 14, fontWeight: 500, color: '#FFFFFF' }}>Speaking...</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL — Live extraction ── */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(26,39,68,0.12)',
          borderRadius: 8,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          {/* Panel header */}
          <p style={{
            fontFamily: F, fontSize: 10, fontWeight: 600,
            color: '#7A8AA6', letterSpacing: '0.10em',
            textTransform: 'uppercase' as const, margin: '0 0 4px',
          }}>
            Data Extracted Live
          </p>
          <p style={{
            fontFamily: F, fontSize: 12, color: '#7A8AA6',
            margin: '0 0 20px',
          }}>
            Updating as conversation progresses
          </p>

          {/* Data rows */}
          <div style={{ flex: 1 }}>
            <DataRow label="Intent"           value="End use — relocating"    state="confirmed"  last={false} />
            <DataRow label="Timeline"         value="Under 4 months"          state="confirmed"  last={false} />
            <DataRow label="Budget"           value="Extracting…"             state="extracting" last={false} />
            <DataRow label="Configuration"    value="Extracting…"             state="extracting" last={false} />
            <DataRow label="Decision Maker"   value="Not yet asked"           state="pending"    last={true}  />
          </div>

          {/* Divider */}
          <div style={{ height: 1, backgroundColor: 'rgba(26,39,68,0.08)', margin: '16px 0', flexShrink: 0 }} />

          {/* Language indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <span style={{
              fontFamily: F, fontSize: 11, fontWeight: 600,
              color: '#1A2744',
              backgroundColor: '#E8DFCA',
              borderRadius: 4, padding: '4px 8px',
            }}>
              EN
            </span>
            <span style={{ fontFamily: F, fontSize: 12, color: '#7A8AA6' }}>
              English · Hindi ready
            </span>
          </div>

          {/* Lead score preview */}
          <div style={{
            marginTop: 16,
            backgroundColor: 'rgba(26,39,68,0.03)',
            border: '1px solid rgba(26,39,68,0.08)',
            borderRadius: 6,
            padding: '12px 16px',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#7A8AA6', letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>
                Lead Score
              </span>
              <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#C9A86C', letterSpacing: '0.04em' }}>
                Updating live
              </span>
            </div>
            <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                flex: 1, height: 6, backgroundColor: 'rgba(26,39,68,0.08)',
                borderRadius: 3, overflow: 'hidden',
              }}>
                <div style={{
                  width: '62%', height: '100%',
                  backgroundColor: '#C9A86C', borderRadius: 3,
                }} />
              </div>
              <span style={{ fontFamily: F, fontSize: 18, fontWeight: 600, color: '#1A2744', letterSpacing: '-0.03em' }}>
                62
              </span>
            </div>
            <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '6px 0 0' }}>
              Partial · 2 fields still extracting
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LiveCallPage() {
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
    link.download = 'live-call-screen.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <>
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.3; transform: scale(0.7); }
        }
      `}</style>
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
          <LiveCallScreen />
        </div>
        <button
          onClick={handleDownload}
          style={{
            fontFamily: F,
            fontSize: 13, fontWeight: 600,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            color: '#1A2744', backgroundColor: '#C9A86C',
            border: 'none', borderRadius: 10,
            padding: '0.75rem 1.75rem',
            cursor: 'pointer',
          }}
        >
          Download PNG
        </button>
      </div>
    </>
  )
}
