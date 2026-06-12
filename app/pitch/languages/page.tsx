'use client'

import { useEffect, useRef } from 'react'

const F   = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'
const FHI = '"Noto Sans Devanagari", "Instrument Sans", sans-serif'
const FTE = '"Noto Sans Telugu", "Instrument Sans", sans-serif'
const FAR = '"Noto Sans Arabic", "Instrument Sans", sans-serif'

// ─── Types ────────────────────────────────────────────────────────────────────

type Lang = 'en' | 'hi' | 'te' | 'ar'
type Role = 'AI' | 'LEAD'

interface Message { role: Role; text: string }
interface CardData {
  lang: Lang
  langLabel: string
  subtitle: string
  leadName: string
  messages: Message[]
}

// ─── Card data ────────────────────────────────────────────────────────────────

const CARDS: CardData[] = [
  {
    lang: 'en', langLabel: 'English',
    subtitle: 'Appointment Booking · English',
    leadName: 'Rahul',
    messages: [
      { role: 'AI',   text: 'Hi Rahul, you enquired about a 3BHK at Prestige Park Grove. Is this for end use or investment?' },
      { role: 'LEAD', text: 'End use — we\'re relocating from Pune.' },
    ],
  },
  {
    lang: 'hi', langLabel: 'Hindi',
    subtitle: 'Appointment Booking · Hindi / English',
    leadName: 'Rahul',
    messages: [
      { role: 'AI',   text: 'नमस्ते राहुल जी, आपने Prestige Park Grove में 2BHK के बारे में पूछा था — क्या आप 6 महीने में शिफ्ट होने की सोच रहे हैं?' },
      { role: 'LEAD', text: 'हाँ, हम जल्दी देख रहे हैं।' },
    ],
  },
  {
    lang: 'te', langLabel: 'Telugu',
    subtitle: 'Appointment Booking · Telugu / English',
    leadName: 'Suresh',
    messages: [
      { role: 'AI',   text: 'నమస్కారం సురేష్ గారు, మీరు 2BHK గురించి అడిగారు — మీ బడ్జెట్ ఎంత వరకు ఉంటుంది?' },
      { role: 'LEAD', text: '70 లక్షల వరకు చూస్తున్నాం.' },
    ],
  },
  {
    lang: 'ar', langLabel: 'Arabic',
    subtitle: 'Appointment Booking · Arabic / English',
    leadName: 'Ahmed',
    messages: [
      { role: 'AI',   text: 'مرحباً أحمد، لقد استفسرت عن شقة في داماك هيلز. هل هذا للسكن أم للاستثمار؟' },
      { role: 'LEAD', text: 'للاستثمار — أبحث عن عائد جيد.' },
    ],
  },
]

// ─── Font family per language ─────────────────────────────────────────────────

function fontFor(lang: Lang) {
  if (lang === 'hi') return FHI
  if (lang === 'te') return FTE
  if (lang === 'ar') return FAR
  return F
}

// ─── Phone icon ───────────────────────────────────────────────────────────────

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
    </svg>
  )
}

// ─── Mic icon ─────────────────────────────────────────────────────────────────

function MicIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="9" y="2" width="6" height="12" rx="3" fill="white"/>
      <path d="M5 11a7 7 0 0 0 14 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="12" y1="18" x2="12" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="9" y1="22" x2="15" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

// ─── Typing dots ──────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, paddingLeft: 2, paddingTop: 2 }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 7, height: 7, borderRadius: '50%',
          backgroundColor: '#BFC4D0',
          display: 'block',
        }} />
      ))}
    </div>
  )
}

// ─── Conversation card ────────────────────────────────────────────────────────

function ConversationCard({ card }: { card: CardData }) {
  const isRTL = card.lang === 'ar'
  const ff = fontFor(card.lang)
  const aiMsg  = card.messages.find(m => m.role === 'AI')
  const leadMsg = card.messages.find(m => m.role === 'LEAD')

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1.5px solid #E2E5EC',
      borderRadius: 16,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 2px 16px rgba(26,39,68,0.07)',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '13px 16px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #ECEEF3',
        gap: 11,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          backgroundColor: '#1A2744',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <PhoneIcon />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: F, fontSize: 13, fontWeight: 700,
            color: '#1A2744', lineHeight: 1.2,
          }}>
            RealCX Voice Agent
          </div>
          <div style={{
            fontFamily: F, fontSize: 11, fontWeight: 400,
            color: '#8A93A8', marginTop: 2,
          }}>
            {card.subtitle}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            backgroundColor: '#22C55E', display: 'block',
          }} />
          <span style={{
            fontFamily: F, fontSize: 12, fontWeight: 700,
            color: '#1A2744', letterSpacing: '0.02em',
          }}>
            LIVE
          </span>
        </div>
      </div>

      {/* Chat area */}
      <div style={{
        flex: 1,
        minHeight: 0,
        overflow: 'hidden',
        backgroundColor: '#F6F7FA',
        padding: '16px 14px 10px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}>
        {/* AI bubble — left */}
        {aiMsg && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{
              backgroundColor: '#E9EBEF',
              borderRadius: '14px 14px 14px 4px',
              padding: '10px 14px',
              maxWidth: '82%',
            }}>
              <p style={{
                fontFamily: ff, fontSize: 12.5, fontWeight: 400,
                color: '#1A2744', lineHeight: 1.55,
                margin: 0,
                direction: isRTL ? 'rtl' : 'ltr',
                unicodeBidi: 'embed',
                wordBreak: 'break-word',
              }}>
                {aiMsg.text}
              </p>
            </div>
            <span style={{
              fontFamily: F, fontSize: 10, fontWeight: 400,
              color: '#9AA2B4', marginTop: 4, marginLeft: 4,
            }}>
              Priya · AI Agent
            </span>
          </div>
        )}

        {/* Lead bubble — right */}
        {leadMsg && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <div style={{
              backgroundColor: '#E2E4EA',
              borderRadius: '14px 14px 4px 14px',
              padding: '10px 14px',
              maxWidth: '72%',
            }}>
              <p style={{
                fontFamily: ff, fontSize: 12.5, fontWeight: 400,
                color: '#1A2744', lineHeight: 1.55,
                margin: 0,
                direction: isRTL ? 'rtl' : 'ltr',
                unicodeBidi: 'embed',
                wordBreak: 'break-word',
              }}>
                {leadMsg.text}
              </p>
            </div>
            <span style={{
              fontFamily: F, fontSize: 10, fontWeight: 400,
              color: '#9AA2B4', marginTop: 4, marginRight: 4,
            }}>
              {card.leadName} · Lead
            </span>
          </div>
        )}

        <TypingDots />
      </div>

      {/* Speaking button */}
      <div style={{
        padding: '10px 14px 14px',
        backgroundColor: '#F6F7FA',
      }}>
        <div style={{
          backgroundColor: '#5D6B85',
          borderRadius: 999,
          padding: '11px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8,
        }}>
          <MicIcon />
          <span style={{
            fontFamily: F, fontSize: 13, fontWeight: 500,
            color: '#FFFFFF', letterSpacing: '0.01em',
          }}>
            Speaking...
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────

function LanguagesScreen() {
  return (
    <div style={{
      width: 1280, height: 720,
      backgroundColor: '#FFFFFF',
      fontFamily: F,
      padding: 40,
      display: 'flex',
      flexDirection: 'column',
      borderRadius: 8,
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 28, flexShrink: 0 }}>
        <p style={{
          fontFamily: F, fontSize: 11, fontWeight: 600,
          color: '#C9A86C', letterSpacing: '0.12em',
          textTransform: 'uppercase' as const,
          margin: '0 0 8px',
        }}>
          Multilingual Conversations
        </p>
        <h1 style={{
          fontFamily: F, fontSize: 32, fontWeight: 400,
          color: '#1A2744', letterSpacing: '-0.04em',
          lineHeight: 1.1, margin: 0,
        }}>
          One AI. Every language.
        </h1>
      </div>

      {/* 2×2 grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '1fr 1fr',
        gap: 20,
        flex: 1,
        minHeight: 0,
      }}>
        {CARDS.map(card => (
          <ConversationCard key={card.lang} card={card} />
        ))}
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LanguagesPage() {
  const screenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600&family=Noto+Sans+Telugu:wght@400;600&family=Noto+Sans+Arabic:wght@400;600&display=swap'
    document.head.appendChild(link)
    return () => { document.head.removeChild(link) }
  }, [])

  const handleDownload = async () => {
    if (!screenRef.current) return
    const html2canvas = (await import('html2canvas')).default
    const canvas = await html2canvas(screenRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    })
    const link = document.createElement('a')
    link.download = 'languages-screen.png'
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
        <LanguagesScreen />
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
