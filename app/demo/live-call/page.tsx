'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Zap, HelpCircle, X, Check, ArrowRight, ArrowLeft,
  Mic, MicOff, Pause, Play, PhoneOff, RotateCcw,
  Brain, Database, Calendar, Sparkles, Activity,
  TrendingUp, MessageSquare, BarChart2,
} from 'lucide-react'

// ─── Design tokens ─────────────────────────────────────────────────────────────

const GEIST: React.CSSProperties = { fontFamily: 'var(--font-geist), sans-serif' }

const LABEL: React.CSSProperties = {
  ...GEIST,
  fontSize: '0.6875rem',
  fontWeight: 500,
  letterSpacing: '0.1em',
  textTransform: 'uppercase' as const,
}

const AI = {
  blue:        'oklch(0.54 0.19 264)',
  purple:      'oklch(0.49 0.21 290)',
  cyan:        'oklch(0.62 0.16 200)',
  gradient:    'linear-gradient(135deg, oklch(0.54 0.19 264) 0%, oklch(0.49 0.21 290) 100%)',
  dimBg:       'oklch(0.54 0.19 264 / 0.10)',
  dimBorder:   'oklch(0.54 0.19 264 / 0.25)',
  dimText:     'oklch(0.54 0.19 264)',
  softBg:      'oklch(0.975 0.018 264)',
  glow:        '0 0 28px oklch(0.54 0.19 264 / 0.28)',
  glowStrong:  '0 0 56px oklch(0.54 0.19 264 / 0.52)',
  greenBg:     'oklch(0.65 0.20 145 / 0.10)',
  greenBorder: 'oklch(0.65 0.20 145 / 0.25)',
  greenText:   'oklch(0.42 0.14 145)',
}

// ─── Types ─────────────────────────────────────────────────────────────────────

type SpeakState = 'idle' | 'buyer' | 'thinking' | 'ai'
type Role = 'buyer' | 'ai'

interface ConvMsg {
  role: Role
  text: string
}

interface CRMItem {
  text: string
  color: string
  bg: string
  border: string
  icon: 'check' | 'brain' | 'calendar' | 'database' | 'sparkle'
}

// ─── Conversation script ────────────────────────────────────────────────────────

const SCRIPT: Array<{ delay: number; msg: ConvMsg }> = [
  { delay: 1400,  msg: { role: 'buyer', text: "Hi, I'm looking for a 3BHK apartment in Whitefield under ₹2 Cr." } },
  { delay: 5200,  msg: { role: 'ai',    text: "Absolutely. We currently have 3 matching units available with pre-launch pricing in Prestige Heights, Whitefield." } },
  { delay: 8000,  msg: { role: 'ai',    text: "Would you prefer ready-to-move apartments or pre-launch inventory?" } },
  { delay: 11500, msg: { role: 'buyer', text: "Do you have any pre-launch offers?" } },
  { delay: 14800, msg: { role: 'ai',    text: "Yes. Flexible payment plans and early booking pricing are currently available for selected units." } },
  { delay: 17400, msg: { role: 'ai',    text: "Would you like me to schedule a site visit this weekend?" } },
  { delay: 21000, msg: { role: 'buyer', text: "Yes, Saturday afternoon works." } },
  { delay: 24400, msg: { role: 'ai',    text: "Perfect. I've reserved a tentative site visit slot for Saturday at 3 PM." } },
]

// State transitions timed around SCRIPT
const SPEAK_TRANSITIONS: Array<{ at: number; state: SpeakState }> = [
  { at: 900,   state: 'buyer'    },
  { at: 3400,  state: 'thinking' },
  { at: 5200,  state: 'ai'       },
  { at: 9800,  state: 'idle'     },
  { at: 10800, state: 'buyer'    },
  { at: 13200, state: 'thinking' },
  { at: 14800, state: 'ai'       },
  { at: 19200, state: 'idle'     },
  { at: 20200, state: 'buyer'    },
  { at: 22800, state: 'thinking' },
  { at: 24400, state: 'ai'       },
  { at: 27200, state: 'idle'     },
]

// Waveform bar heights (symmetric mountain shape)
const WAVE_HEIGHTS = [
  5, 8, 13, 19, 26, 33, 38, 34, 28, 22, 18, 14, 11, 14, 18, 22, 28, 34, 38, 33, 26, 19, 13, 8, 5,
]

// ─── Steps ─────────────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Introduction'          },
  { id: 2, label: 'Upload Knowledge Base' },
  { id: 3, label: 'AI Processing'         },
  { id: 4, label: 'AI Review'             },
  { id: 5, label: 'AI Agent Ready'        },
  { id: 6, label: 'Live Demo'             },
]

// ─── Nav ───────────────────────────────────────────────────────────────────────

function NavBtn({
  icon, label, href = '#', bordered = false,
}: {
  icon: React.ReactNode; label: string; href?: string; bordered?: boolean
}) {
  return (
    <a
      href={href}
      style={{
        ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
        color: 'oklch(0.55 0 0)', fontSize: '0.8125rem',
        padding: '0.5rem 0.875rem', borderRadius: '999px',
        border: bordered ? '1px solid oklch(0.28 0 0)' : 'none',
        transition: 'color 0.15s, border-color 0.15s',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.color = 'oklch(0.97 0 0)'
        if (bordered) el.style.borderColor = 'oklch(0.42 0 0)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.color = 'oklch(0.55 0 0)'
        if (bordered) el.style.borderColor = 'oklch(0.28 0 0)'
      }}
    >
      {icon}{label}
    </a>
  )
}

function DemoNav() {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'oklch(0.07 0 0 / 0.92)',
      borderBottom: '1px solid oklch(0.22 0 0 / 0.70)',
      backdropFilter: 'blur(20px) saturate(1.5)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
    }}>
      <div style={{
        maxWidth: '80rem', marginInline: 'auto',
        paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
        height: '3.75rem', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
        position: 'relative',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            background: AI.gradient, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, boxShadow: AI.glow,
          }}>
            <Zap size={13} style={{ color: '#fff' }} />
          </div>
          <span style={{
            ...GEIST, fontWeight: 700, color: 'oklch(0.97 0 0)',
            fontSize: '1.0625rem', letterSpacing: '-0.02em', textTransform: 'uppercase',
          }}>
            ReachReply AI
          </span>
        </div>

        {/* Center title */}
        <span style={{
          ...GEIST, color: 'oklch(0.55 0 0)', fontSize: '0.875rem', fontWeight: 500,
          position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          letterSpacing: '-0.01em',
        }}>
          Live AI Voice Demo
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <NavBtn icon={<HelpCircle size={14} />} label="Help" />
          <NavBtn icon={<X size={13} />} label="Exit Demo" href="/" bordered />
        </div>
      </div>
    </nav>
  )
}

// ─── Progress bar ───────────────────────────────────────────────────────────────

function ProgressBar() {
  return (
    <div style={{
      backgroundColor: 'var(--c-white)',
      borderBottom: '1px solid var(--c-border)',
      padding: '0 clamp(1.25rem, 4vw, 3rem)',
    }}>
      <div style={{
        maxWidth: '80rem', marginInline: 'auto',
        height: '3.5rem', display: 'flex', alignItems: 'center',
      }}>
        {STEPS.map((step, i) => (
          <div key={step.id} style={{
            display: 'flex', alignItems: 'center',
            flex: i < STEPS.length - 1 ? '1' : 'none', minWidth: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
              <div style={{
                width: '22px', height: '22px', borderRadius: '50%',
                background: step.id === 6 ? AI.gradient : AI.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: step.id === 6 ? AI.glowStrong : 'none',
                animation: step.id === 6 ? 'rr-step-pulse 2.5s ease-in-out infinite' : 'none',
              }}>
                {step.id < 6
                  ? <Check size={11} style={{ color: '#fff' }} />
                  : <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#fff', display: 'block' }} />
                }
              </div>
              <span className="step-label" style={{
                ...GEIST, fontSize: '0.75rem',
                fontWeight: step.id === 6 ? 700 : 400,
                color: step.id === 6 ? AI.blue : AI.dimText,
                whiteSpace: 'nowrap',
              }}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: '1px',
                background: i < 5 ? AI.gradient : `linear-gradient(90deg, ${AI.blue}, oklch(0.54 0.19 264 / 0.3))`,
                marginInline: '0.625rem',
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Call Header ───────────────────────────────────────────────────────────────

function formatTime(s: number): string {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
}

function CallHeader({ timerSeconds }: { timerSeconds: number }) {
  return (
    <div style={{
      padding: '1.125rem 1.5rem',
      borderBottom: '1px solid oklch(1 0 0 / 0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexShrink: 0,
    }}>
      {/* Agent identity */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: AI.gradient,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: AI.glowStrong, flexShrink: 0,
        }}>
          <Zap size={15} style={{ color: '#fff' }} />
        </div>
        <div>
          <p style={{ ...GEIST, fontWeight: 600, color: 'oklch(0.97 0 0)', fontSize: '0.9375rem', letterSpacing: '-0.01em' }}>
            ReachReply Sales AI
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '2px' }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: 'oklch(0.65 0.20 145)',
              boxShadow: '0 0 6px oklch(0.65 0.20 145 / 0.65)',
              animation: 'pulse 1.8s ease-in-out infinite',
              display: 'block',
            }} />
            <span style={{ ...LABEL, fontSize: '0.5rem', color: 'oklch(0.52 0.12 145)' }}>
              Live Call in Progress
            </span>
          </div>
        </div>
      </div>

      {/* Timer + call type */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
        <span style={{
          ...GEIST, fontWeight: 700, color: 'oklch(0.97 0 0)',
          fontSize: '1.125rem', letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums',
        }}>
          {formatTime(timerSeconds)}
        </span>
        <span style={{
          ...LABEL, fontSize: '0.475rem',
          color: AI.dimText, background: AI.dimBg,
          border: `1px solid ${AI.dimBorder}`,
          borderRadius: '999px', padding: '0.2rem 0.5rem',
        }}>
          Inbound Buyer Inquiry
        </span>
      </div>
    </div>
  )
}

// ─── Voice Orb ──────────────────────────────────────────────────────────────────

const SPEAK_LABELS: Record<SpeakState, string> = {
  idle:     'Ready',
  buyer:    'Listening…',
  thinking: 'Processing…',
  ai:       'Speaking',
}

function VoiceOrb({ state }: { state: SpeakState }) {
  const isAI = state === 'ai'
  const isThinking = state === 'thinking'
  const isBuyer = state === 'buyer'

  const orbGlow = isAI
    ? '0 0 64px oklch(0.54 0.19 264 / 0.85), 0 0 120px oklch(0.49 0.21 290 / 0.45)'
    : isThinking
      ? '0 0 36px oklch(0.54 0.19 264 / 0.45)'
      : isBuyer
        ? '0 0 24px oklch(0.62 0.16 200 / 0.35)'
        : '0 0 16px oklch(0.54 0.19 264 / 0.22)'

  const waveAmp = isAI ? 1 : isThinking ? 0.58 : isBuyer ? 0.42 : 0.18

  const PARTICLES = [
    { top: '12%', left: '8%',  size: 3, d: '0s',   dur: '5.5s', c: AI.cyan   },
    { top: '72%', left: '6%',  size: 2, d: '1.4s', dur: '7s',   c: AI.blue   },
    { top: '20%', left: '88%', size: 4, d: '0.8s', dur: '6s',   c: AI.purple },
    { top: '66%', left: '87%', size: 2, d: '2.2s', dur: '8s',   c: AI.cyan   },
    { top: '45%', left: '50%', size: 2, d: '1.9s', dur: '6.5s', c: AI.blue   },
    { top: '82%', left: '30%', size: 3, d: '0.3s', dur: '7.5s', c: AI.purple },
    { top: '8%',  left: '62%', size: 2, d: '2.7s', dur: '5s',   c: AI.blue   },
    { top: '54%', left: '14%', size: 4, d: '3.0s', dur: '6.8s', c: AI.cyan   },
  ]

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', gap: '1.5rem',
      padding: '2rem 1.5rem', flexShrink: 0,
      position: 'relative',
    }}>
      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', top: p.top, left: p.left,
          width: `${p.size}px`, height: `${p.size}px`, borderRadius: '50%',
          background: p.c, opacity: isAI ? 0.7 : 0.3,
          animation: `lc-particle ${p.dur} ease-in-out infinite ${p.d}`,
          pointerEvents: 'none', transition: 'opacity 0.8s ease',
        }} />
      ))}

      {/* Orb container */}
      <div style={{ position: 'relative', width: '168px', height: '168px' }}>

        {/* Expanding halo rings */}
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            position: 'absolute',
            inset: `${-16 - i * 14}px`,
            borderRadius: '50%',
            border: `1px solid oklch(0.54 0.19 264 / ${isAI ? 0.30 - i * 0.08 : 0.12 - i * 0.03})`,
            animation: isAI
              ? `lc-ring-halo ${2.8 + i * 0.9}s ease-out infinite ${i * 0.8}s`
              : `lc-ring-halo ${5 + i * 1.5}s ease-out infinite ${i * 1.2}s`,
            transition: 'border-color 0.8s ease',
          }} />
        ))}

        {/* SVG spinning rings */}
        <svg width="168" height="168" viewBox="0 0 168 168" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="lc-orb-g1" x1="0" y1="0" x2="168" y2="168" gradientUnits="userSpaceOnUse">
              <stop stopColor="oklch(0.54 0.19 264)" />
              <stop offset="1" stopColor="oklch(0.62 0.16 200)" />
            </linearGradient>
            <linearGradient id="lc-orb-g2" x1="168" y1="0" x2="0" y2="168" gradientUnits="userSpaceOnUse">
              <stop stopColor="oklch(0.49 0.21 290)" />
              <stop offset="1" stopColor="oklch(0.54 0.19 264)" />
            </linearGradient>
          </defs>
          <circle cx="84" cy="84" r="79" stroke="url(#lc-orb-g1)" strokeWidth={isAI ? 2 : 1}
            strokeDasharray="20 10" fill="none" className="ai-ring-outer"
            style={{ opacity: isAI ? 0.75 : 0.35, transition: 'opacity 0.8s, stroke-width 0.6s' }} />
          <circle cx="84" cy="84" r="67" stroke="url(#lc-orb-g2)" strokeWidth="1"
            strokeDasharray="10 14" fill="none" className="ai-ring-mid"
            style={{ opacity: isAI ? 0.65 : 0.28, transition: 'opacity 0.8s' }} />
          <circle cx="84" cy="84" r="53" stroke="url(#lc-orb-g1)" strokeWidth="0.75"
            strokeDasharray="6 9" fill="none" className="ai-ring-inner"
            style={{ opacity: isAI ? 0.55 : 0.20, transition: 'opacity 0.8s' }} />
          {isAI && (
            <>
              <line x1="84" y1="84" x2="84" y2="14" stroke="url(#lc-orb-g1)"
                strokeWidth="2" strokeOpacity="0.6" className="ai-scan-beam" />
              <line x1="84" y1="84" x2="143" y2="84" stroke="url(#lc-orb-g2)"
                strokeWidth="1.5" strokeOpacity="0.4" className="ai-scan-beam-2" />
            </>
          )}
        </svg>

        {/* Core orb */}
        <div className="ai-orb-glow" style={{
          position: 'absolute', inset: '22px', borderRadius: '50%',
          background: isAI
            ? 'radial-gradient(circle at 38% 32%, oklch(0.76 0.22 264) 0%, oklch(0.54 0.19 264) 42%, oklch(0.49 0.21 290) 100%)'
            : isThinking
              ? 'radial-gradient(circle at 38% 32%, oklch(0.60 0.16 264) 0%, oklch(0.44 0.16 264) 55%, oklch(0.40 0.18 290) 100%)'
              : isBuyer
                ? 'radial-gradient(circle at 38% 32%, oklch(0.55 0.14 200) 0%, oklch(0.44 0.14 200) 55%, oklch(0.40 0.16 264) 100%)'
                : 'oklch(0.18 0.04 264)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: orbGlow,
          transition: 'background 0.9s cubic-bezier(0.4,0,0.2,1), box-shadow 0.9s ease',
        }}>
          <Zap size={32} style={{ color: '#fff', filter: isAI ? 'drop-shadow(0 0 8px rgba(255,255,255,0.6))' : 'none', transition: 'filter 0.6s' }} />
        </div>
      </div>

      {/* Waveform bars */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '42px' }}>
        {WAVE_HEIGHTS.map((h, i) => (
          <div key={i} style={{
            width: '3px',
            height: `${Math.max(4, Math.round(h * waveAmp))}px`,
            borderRadius: '2px',
            background: isBuyer
              ? `linear-gradient(to top, ${AI.cyan}, oklch(0.62 0.16 200 / 0.5))`
              : AI.gradient,
            opacity: isAI ? 0.88 : isThinking ? 0.58 : isBuyer ? 0.55 : 0.28,
            animation: `lc-bar ${1.1 + (i % 6) * 0.14}s ease-in-out infinite ${(i * 0.065) % 0.9}s`,
            transition: 'height 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.55s ease',
            transformOrigin: 'bottom',
          }} />
        ))}
      </div>

      {/* State label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        {state !== 'idle' && (
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
            background: isBuyer ? AI.cyan : isThinking ? AI.purple : AI.blue,
            animation: 'pulse 1.5s ease-in-out infinite',
          }} />
        )}
        <span style={{
          ...LABEL, fontSize: '0.5375rem',
          color: isAI ? AI.dimText : isBuyer ? AI.cyan : isThinking ? AI.purple : 'oklch(0.38 0 0)',
          transition: 'color 0.4s',
        }}>
          {SPEAK_LABELS[state]}
        </span>
      </div>
    </div>
  )
}

// ─── Transcript ─────────────────────────────────────────────────────────────────

function Transcript({
  messages, typing,
}: {
  messages: ConvMsg[]
  typing: boolean
}) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing])

  return (
    <div style={{
      flex: 1, minHeight: 0,
      overflowY: 'auto',
      padding: '1rem 1.25rem',
      display: 'flex', flexDirection: 'column', gap: '0.75rem',
      scrollbarWidth: 'thin',
      scrollbarColor: 'oklch(1 0 0 / 0.12) transparent',
    }} ref={scrollRef}>
      {/* Section label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingBottom: '0.25rem', flexShrink: 0 }}>
        <MessageSquare size={11} style={{ color: 'oklch(0.38 0 0)' }} />
        <span style={{ ...LABEL, fontSize: '0.475rem', color: 'oklch(0.38 0 0)' }}>
          Live Transcript
        </span>
        <span style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: 'oklch(0.65 0.20 145)',
          animation: 'pulse 2s ease-in-out infinite', marginLeft: 'auto',
        }} />
        <span style={{ ...LABEL, fontSize: '0.475rem', color: 'oklch(0.52 0.12 145)' }}>Live</span>
      </div>

      {messages.length === 0 && !typing && (
        <p style={{
          ...GEIST, color: 'oklch(0.32 0 0)', fontSize: '0.8125rem',
          textAlign: 'center', margin: 'auto',
        }}>
          Waiting for buyer…
        </p>
      )}

      {messages.map((m, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            justifyContent: m.role === 'buyer' ? 'flex-end' : 'flex-start',
            animation: 'lc-msg-in 0.35s cubic-bezier(0.4,0,0.2,1)',
            gap: '0.5rem',
          }}
        >
          {/* AI avatar */}
          {m.role === 'ai' && (
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%',
              background: AI.gradient, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              alignSelf: 'flex-end',
              boxShadow: '0 0 10px oklch(0.54 0.19 264 / 0.5)',
            }}>
              <Zap size={9} style={{ color: '#fff' }} />
            </div>
          )}

          {/* Bubble */}
          <div style={{
            ...GEIST,
            background: m.role === 'buyer' ? AI.gradient : 'oklch(0.12 0.024 264)',
            border: m.role === 'ai' ? '1px solid oklch(1 0 0 / 0.09)' : 'none',
            color: m.role === 'buyer' ? '#fff' : 'oklch(0.90 0 0)',
            fontSize: '0.875rem', lineHeight: 1.62,
            padding: '0.6875rem 1rem',
            borderRadius: m.role === 'buyer' ? '14px 4px 14px 14px' : '4px 14px 14px 14px',
            maxWidth: '18rem',
          }}>
            {m.text}
          </div>

          {/* Buyer avatar */}
          {m.role === 'buyer' && (
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%',
              background: 'oklch(0.22 0 0)', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              alignSelf: 'flex-end', border: '1px solid oklch(1 0 0 / 0.14)',
            }}>
              <span style={{ ...GEIST, fontSize: '0.625rem', color: 'oklch(0.65 0 0)', fontWeight: 600 }}>B</span>
            </div>
          )}
        </div>
      ))}

      {/* AI typing indicator */}
      {typing && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', animation: 'lc-msg-in 0.3s cubic-bezier(0.4,0,0.2,1)' }}>
          <div style={{
            width: '24px', height: '24px', borderRadius: '50%',
            background: AI.gradient, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 8px oklch(0.54 0.19 264 / 0.5)',
          }}>
            <Zap size={9} style={{ color: '#fff' }} />
          </div>
          <div style={{
            display: 'flex', gap: '4px',
            background: 'oklch(0.12 0.024 264)',
            border: '1px solid oklch(1 0 0 / 0.09)',
            borderRadius: '4px 14px 14px 14px',
            padding: '0.6875rem 1rem',
          }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                width: '5px', height: '5px', borderRadius: '50%',
                background: 'oklch(0.48 0.12 264)',
                animation: `rr-dot-bounce 1.2s ease-in-out infinite ${i * 0.2}s`,
              }} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Call Controls ──────────────────────────────────────────────────────────────

function CtrlBtn({
  icon, label, onClick, variant = 'default', active = false, large = false,
}: {
  icon: React.ReactNode
  label: string
  onClick?: () => void
  variant?: 'default' | 'danger' | 'active'
  active?: boolean
  large?: boolean
}) {
  const bg =
    variant === 'danger' ? 'oklch(0.45 0.18 25)'
    : active ? AI.dimBg
    : 'oklch(0.16 0.018 264)'

  const border =
    variant === 'danger' ? '1px solid oklch(0.55 0.20 25 / 0.5)'
    : active ? `1px solid ${AI.dimBorder}`
    : '1px solid oklch(1 0 0 / 0.12)'

  const color =
    variant === 'danger' ? '#fff'
    : active ? AI.dimText
    : 'oklch(0.65 0 0)'

  const size = large ? 52 : 42

  return (
    <button
      onClick={onClick}
      title={label}
      style={{
        width: `${size}px`, height: `${size}px`, borderRadius: '50%',
        background: bg, border, color, cursor: 'pointer',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '2px', transition: 'background 0.2s, transform 0.15s, box-shadow 0.2s',
        boxShadow: variant === 'danger' ? '0 0 20px oklch(0.45 0.18 25 / 0.5)' : 'none',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLButtonElement
        el.style.transform = 'scale(1.08)'
        if (variant === 'danger') el.style.boxShadow = '0 0 32px oklch(0.45 0.18 25 / 0.7)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLButtonElement
        el.style.transform = 'scale(1)'
        if (variant === 'danger') el.style.boxShadow = '0 0 20px oklch(0.45 0.18 25 / 0.5)'
      }}
    >
      {icon}
    </button>
  )
}

function CallControls({
  muted, paused,
  onMute, onPause,
}: {
  muted: boolean; paused: boolean
  onMute: () => void; onPause: () => void
}) {
  return (
    <div style={{
      padding: '1.125rem 1.5rem',
      borderTop: '1px solid oklch(1 0 0 / 0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: '1rem', flexShrink: 0,
    }}>
      <CtrlBtn
        icon={muted ? <MicOff size={16} style={{ color: 'oklch(0.65 0.18 25)' }} /> : <Mic size={16} />}
        label={muted ? 'Unmute' : 'Mute'}
        onClick={onMute}
        active={muted}
      />
      <CtrlBtn
        icon={paused ? <Play size={16} /> : <Pause size={16} />}
        label={paused ? 'Resume AI' : 'Pause AI'}
        onClick={onPause}
        active={paused}
      />
      <CtrlBtn icon={<PhoneOff size={18} />} label="End Call" variant="danger" large />
      <CtrlBtn icon={<RotateCcw size={15} />} label="Replay Response" />
    </div>
  )
}

// ─── Score Ring ─────────────────────────────────────────────────────────────────

function ScoreRing({ score }: { score: number }) {
  const r = 36
  const C = 2 * Math.PI * r
  const offset = C * (1 - score / 100)

  return (
    <div style={{ position: 'relative', width: '88px', height: '88px', flexShrink: 0 }}>
      <svg width="88" height="88" viewBox="0 0 88 88" style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="lc-score-g" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="oklch(0.54 0.19 264)" />
            <stop offset="1" stopColor="oklch(0.49 0.21 290)" />
          </linearGradient>
        </defs>
        <circle cx="44" cy="44" r={r} fill="none" stroke={AI.dimBg} strokeWidth="6" />
        <circle
          cx="44" cy="44" r={r} fill="none"
          stroke="url(#lc-score-g)" strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${C} ${C}`}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ ...GEIST, fontWeight: 700, color: AI.blue, fontSize: '1.125rem', letterSpacing: '-0.025em' }}>
          {score}%
        </span>
      </div>
    </div>
  )
}

// ─── Lead Qualification Card ────────────────────────────────────────────────────

function LeadQualCard({ score, phase }: { score: number; phase: number }) {
  const intentLabel = phase >= 7 ? 'Very High' : phase >= 4 ? 'High' : phase >= 2 ? 'Medium–High' : 'Medium'
  const intentColor = phase >= 7 ? 'oklch(0.42 0.14 145)' : phase >= 4 ? AI.blue : AI.dimText

  const BUYER_PREFS = [
    { label: 'Budget',      value: '₹1.5–2 Cr',          show: phase >= 1 },
    { label: 'Config.',     value: '3BHK',                show: phase >= 1 },
    { label: 'Location',    value: 'Whitefield, Bangalore', show: phase >= 1 },
    { label: 'Preference',  value: 'Pre-launch inventory', show: phase >= 3 },
    { label: 'Site Visit',  value: 'Saturday, 3 PM',       show: phase >= 7 },
  ]

  return (
    <div style={{
      background: 'var(--c-white)',
      border: `1.5px solid ${AI.dimBorder}`,
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: AI.glow,
    }}>
      <div style={{ height: '3px', background: AI.gradient }} />
      <div style={{ padding: '1.375rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem', marginBottom: '0.25rem' }}>
              Lead Qualification
            </p>
            <p style={{ ...GEIST, fontWeight: 600, color: 'var(--c-text)', fontSize: '1rem', letterSpacing: '-0.01em' }}>
              Live Intelligence
            </p>
          </div>
          <ScoreRing score={score} />
        </div>

        {/* Intent */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '0.625rem 0.875rem', borderRadius: '9px',
          background: AI.dimBg, border: `1px solid ${AI.dimBorder}`,
          marginBottom: '0.875rem',
        }}>
          <span style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)' }}>Buyer Intent</span>
          <span style={{ ...GEIST, fontWeight: 600, fontSize: '0.8125rem', color: intentColor, transition: 'color 0.5s' }}>
            {intentLabel}
          </span>
        </div>

        {/* Preferences */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          {BUYER_PREFS.filter(p => p.show).map(p => (
            <div key={p.label} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              animation: 'lc-crm-in 0.35s cubic-bezier(0.4,0,0.2,1)',
            }}>
              <span style={{ ...LABEL, fontSize: '0.475rem', color: 'var(--c-text-3)' }}>{p.label}</span>
              <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text)', fontWeight: 500 }}>{p.value}</span>
            </div>
          ))}
        </div>

        {/* Likelihood */}
        <div style={{
          marginTop: '0.875rem', paddingTop: '0.875rem',
          borderTop: '1px solid var(--c-border-subtle)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)' }}>Likelihood to Book</span>
          <span style={{
            ...LABEL, fontSize: '0.5rem',
            color: phase >= 7 ? 'oklch(0.42 0.14 145)' : AI.dimText,
            background: phase >= 7 ? 'oklch(0.65 0.20 145 / 0.10)' : AI.dimBg,
            border: `1px solid ${phase >= 7 ? 'oklch(0.65 0.20 145 / 0.25)' : AI.dimBorder}`,
            borderRadius: '999px', padding: '0.2rem 0.5rem',
            transition: 'all 0.6s',
          }}>
            {phase >= 7 ? 'Very High' : phase >= 4 ? 'High' : 'Medium'}
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── CRM Feed ───────────────────────────────────────────────────────────────────

const CRM_ICON_MAP = {
  check:    { Icon: Check,    color: 'oklch(0.42 0.14 145)',  bg: 'oklch(0.65 0.20 145 / 0.10)', border: 'oklch(0.65 0.20 145 / 0.25)' },
  brain:    { Icon: Brain,    color: AI.blue,                 bg: AI.dimBg,                      border: AI.dimBorder },
  calendar: { Icon: Calendar, color: 'oklch(0.49 0.21 290)',  bg: 'oklch(0.49 0.21 290 / 0.10)', border: 'oklch(0.49 0.21 290 / 0.25)' },
  database: { Icon: Database, color: AI.cyan,                 bg: 'oklch(0.62 0.16 200 / 0.10)', border: 'oklch(0.62 0.16 200 / 0.25)' },
  sparkle:  { Icon: Sparkles, color: 'oklch(0.55 0.20 290)',  bg: 'oklch(0.49 0.21 290 / 0.08)', border: 'oklch(0.49 0.21 290 / 0.22)' },
}

function CRMFeed({ items }: { items: CRMItem[] }) {
  return (
    <div style={{
      background: 'var(--c-white)',
      border: '1px solid var(--c-border-subtle)',
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
    }}>
      {/* Header */}
      <div style={{
        padding: '1rem 1.375rem',
        borderBottom: '1px solid var(--c-border-subtle)',
        display: 'flex', alignItems: 'center', gap: '0.5rem',
      }}>
        <Activity size={13} style={{ color: AI.blue }} />
        <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>CRM Activity</p>
        <span style={{
          marginLeft: 'auto',
          ...LABEL, fontSize: '0.475rem',
          color: 'oklch(0.42 0.14 145)', background: 'oklch(0.65 0.20 145 / 0.10)',
          border: '1px solid oklch(0.65 0.20 145 / 0.25)',
          borderRadius: '999px', padding: '0.175rem 0.45rem',
        }}>
          Syncing Live
        </span>
      </div>

      {/* Items */}
      <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {items.length === 0 && (
          <p style={{ ...GEIST, color: 'var(--c-text-3)', fontSize: '0.8125rem', padding: '0.5rem', textAlign: 'center' }}>
            Waiting for call data…
          </p>
        )}
        {items.map((item, i) => {
          const cfg = CRM_ICON_MAP[item.icon]
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.625rem 0.75rem',
              background: i === items.length - 1 ? AI.dimBg : 'transparent',
              borderRadius: '9px',
              border: i === items.length - 1 ? `1px solid ${AI.dimBorder}` : 'none',
              animation: 'lc-crm-in 0.4s cubic-bezier(0.4,0,0.2,1)',
              transition: 'background 0.4s',
            }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '8px',
                background: cfg.bg, border: `1px solid ${cfg.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <cfg.Icon size={12} style={{ color: cfg.color }} />
              </div>
              <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text)', lineHeight: 1.45, flex: 1 }}>
                {item.text}
              </span>
              {i === items.length - 1 && (
                <span style={{
                  width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
                  background: 'oklch(0.65 0.20 145)',
                  animation: 'pulse 1.8s ease-in-out infinite',
                }} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── AI Insights Card ───────────────────────────────────────────────────────────

function AIInsightsCard({ insights, phase }: { insights: string[]; phase: number }) {
  return (
    <div style={{
      background: 'var(--c-white)',
      border: '1px solid var(--c-border-subtle)',
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
    }}>
      {/* Header */}
      <div style={{
        padding: '1rem 1.375rem',
        borderBottom: '1px solid var(--c-border-subtle)',
        display: 'flex', alignItems: 'center', gap: '0.5rem',
      }}>
        <Brain size={13} style={{ color: AI.purple }} />
        <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>AI Conversation Insights</p>
      </div>

      <div style={{ padding: '0.875rem 1.375rem' }}>
        {insights.length === 0 && (
          <p style={{ ...GEIST, color: 'var(--c-text-3)', fontSize: '0.8125rem', textAlign: 'center', padding: '0.5rem 0' }}>
            Insights will appear during call…
          </p>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {insights.map((ins, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
              animation: 'lc-crm-in 0.4s cubic-bezier(0.4,0,0.2,1)',
            }}>
              <TrendingUp size={12} style={{ color: AI.blue, flexShrink: 0, marginTop: '2px' }} />
              <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text)', lineHeight: 1.5 }}>
                {ins}
              </span>
            </div>
          ))}
        </div>

        {/* Suggested next action */}
        {phase >= 8 && (
          <div style={{
            marginTop: '0.875rem', paddingTop: '0.875rem',
            borderTop: '1px solid var(--c-border-subtle)',
            animation: 'lc-crm-in 0.5s cubic-bezier(0.4,0,0.2,1)',
          }}>
            <p style={{ ...LABEL, fontSize: '0.475rem', color: 'var(--c-text-3)', marginBottom: '0.375rem' }}>
              Suggested Next Action
            </p>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.625rem 0.875rem',
              background: AI.dimBg, border: `1px solid ${AI.dimBorder}`,
              borderRadius: '9px',
            }}>
              <Sparkles size={12} style={{ color: AI.blue, flexShrink: 0 }} />
              <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text)', lineHeight: 1.5 }}>
                Send payment plan brochure after the call.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Call Summary Card ──────────────────────────────────────────────────────────

function CallSummaryCard({ show }: { show: boolean }) {
  if (!show) return null

  return (
    <div style={{
      background: 'var(--c-white)',
      border: `1.5px solid ${AI.dimBorder}`,
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: AI.glow,
      animation: 'lc-crm-in 0.6s cubic-bezier(0.4,0,0.2,1)',
    }}>
      <div style={{ height: '3px', background: AI.gradient }} />
      <div style={{ padding: '1.375rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <BarChart2 size={14} style={{ color: AI.blue }} />
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>AI-Generated Call Summary</p>
          <span style={{
            marginLeft: 'auto',
            ...LABEL, fontSize: '0.475rem',
            color: AI.dimText, background: AI.dimBg,
            border: `1px solid ${AI.dimBorder}`,
            borderRadius: '999px', padding: '0.175rem 0.45rem',
          }}>
            Auto-generated
          </span>
        </div>

        <p style={{ ...GEIST, color: 'var(--c-text)', fontSize: '0.875rem', lineHeight: 1.65, marginBottom: '1rem' }}>
          Buyer interested in a 3BHK apartment in Whitefield under ₹2 Cr. Asked about pre-launch offers and confirmed strong interest in flexible payment plans. Site visit scheduled for Saturday at 3 PM.
        </p>

        {/* Meta row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
          {[
            { label: 'Sentiment',      value: 'Positive',   color: 'oklch(0.42 0.14 145)' },
            { label: 'Intent Level',   value: 'High',       color: AI.blue },
            { label: 'Follow-up',      value: 'Scheduled',  color: AI.purple },
          ].map(m => (
            <div key={m.label} style={{
              padding: '0.625rem 0.75rem', textAlign: 'center',
              background: AI.dimBg, border: `1px solid ${AI.dimBorder}`,
              borderRadius: '9px',
            }}>
              <p style={{ ...LABEL, fontSize: '0.45rem', color: 'var(--c-text-3)', marginBottom: '0.25rem' }}>{m.label}</p>
              <p style={{ ...GEIST, fontWeight: 600, fontSize: '0.8125rem', color: m.color }}>{m.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Sticky Bottom Bar ──────────────────────────────────────────────────────────

function StickyBottomBar({ show }: { show: boolean }) {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40,
      background: 'oklch(1 0 0 / 0.94)',
      borderTop: '1px solid var(--c-border)',
      backdropFilter: 'blur(20px) saturate(1.5)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
      padding: '0.875rem clamp(1.25rem, 4vw, 3rem)',
      opacity: show ? 1 : 0, transition: 'opacity 0.5s 1.2s',
    }}>
      <div style={{
        maxWidth: '80rem', marginInline: 'auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap',
      }}>
        {/* Left status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: 'oklch(0.65 0.20 145)',
            animation: 'pulse 1.8s ease-in-out infinite',
            boxShadow: '0 0 8px oklch(0.65 0.20 145 / 0.5)', flexShrink: 0,
          }} />
          <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text-2)' }}>
            AI is actively handling a live buyer call — all insights are generated in real time.
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/demo/ready" style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
            color: 'var(--c-text-3)', fontSize: '0.8125rem',
            padding: '0.75rem 0.875rem', borderRadius: '999px',
            border: '1px solid var(--c-border)',
            transition: 'color 0.15s, border-color 0.15s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = 'var(--c-text)'; el.style.borderColor = 'var(--c-text-3)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = 'var(--c-text-3)'; el.style.borderColor = 'var(--c-border)'
          }}>
            <ArrowLeft size={13} /> Previous Step
          </Link>

          <button style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--c-white)', color: 'var(--c-text)',
            fontSize: '0.6875rem', fontWeight: 500,
            textTransform: 'uppercase', letterSpacing: '0.08em',
            padding: '0.75rem 1.25rem', borderRadius: '999px',
            border: '1px solid var(--c-border)', cursor: 'pointer',
            transition: 'border-color 0.15s',
          }}
          onClick={() => window.location.reload()}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--c-text-3)')}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--c-border)')}>
            <RotateCcw size={13} /> Replay Demo
          </button>

          <Link href="/demo/lead-intelligence" style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: AI.gradient, color: '#fff',
            fontSize: '0.6875rem', fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.08em',
            padding: '0.875rem 1.875rem', borderRadius: '999px',
            border: 'none', cursor: 'pointer',
            boxShadow: AI.glowStrong, transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.9')}
          onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}>
            View Lead Intelligence Report <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  )
}

// ─── Page ───────────────────────────────────────────────────────────────────────

export default function LiveCallPage() {
  const [show, setShow]           = useState(false)
  const [timerSeconds, setTimer]  = useState(0)
  const [speakState, setSpeakSt]  = useState<SpeakState>('idle')
  const [messages, setMessages]   = useState<ConvMsg[]>([])
  const [typing, setTyping]       = useState(false)
  const [phase, setPhase]         = useState(0)
  const [leadScore, setLeadScore] = useState(62)
  const [crmItems, setCrmItems]   = useState<CRMItem[]>([])
  const [insights, setInsights]   = useState<string[]>([])
  const [muted, setMuted]         = useState(false)
  const [paused, setPaused]       = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!show) return
    const id = setInterval(() => setTimer(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [show])

  useEffect(() => {
    if (!show) return
    const handles: ReturnType<typeof setTimeout>[] = []

    // Speaking state transitions
    SPEAK_TRANSITIONS.forEach(({ at, state }) => {
      handles.push(setTimeout(() => setSpeakSt(state), at))
    })

    // Typing indicators: show 1.8s before each AI message
    SCRIPT.forEach(({ delay, msg }) => {
      if (msg.role === 'ai') {
        handles.push(setTimeout(() => setTyping(true), delay - 1800))
        handles.push(setTimeout(() => { setTyping(false); setMessages(m => [...m, msg]); setPhase(p => p + 1) }, delay))
      } else {
        handles.push(setTimeout(() => { setMessages(m => [...m, msg]); setPhase(p => p + 1) }, delay))
      }
    })

    // Lead score updates
    handles.push(setTimeout(() => setLeadScore(74), 5800))
    handles.push(setTimeout(() => setLeadScore(81), 12000))
    handles.push(setTimeout(() => setLeadScore(89), 21500))

    // CRM items
    const CRM: Array<{ at: number; item: CRMItem }> = [
      { at: 2000,  item: { text: 'Lead created in CRM',              icon: 'check',    color: 'oklch(0.42 0.14 145)', bg: 'oklch(0.65 0.20 145 / 0.10)', border: 'oklch(0.65 0.20 145 / 0.25)' } },
      { at: 5800,  item: { text: 'Buyer preferences identified',     icon: 'brain',    color: AI.blue,                bg: AI.dimBg,                      border: AI.dimBorder } },
      { at: 12000, item: { text: 'Pre-launch interest flagged',       icon: 'sparkle',  color: 'oklch(0.49 0.21 290)', bg: 'oklch(0.49 0.21 290 / 0.10)', border: 'oklch(0.49 0.21 290 / 0.25)' } },
      { at: 18000, item: { text: 'Site visit intent detected',        icon: 'calendar', color: 'oklch(0.49 0.21 290)', bg: 'oklch(0.49 0.21 290 / 0.10)', border: 'oklch(0.49 0.21 290 / 0.25)' } },
      { at: 22500, item: { text: 'Site visit slot reserved — Sat 3PM', icon: 'check',   color: 'oklch(0.42 0.14 145)', bg: 'oklch(0.65 0.20 145 / 0.10)', border: 'oklch(0.65 0.20 145 / 0.25)' } },
      { at: 25500, item: { text: 'Follow-up reminder scheduled',      icon: 'calendar', color: AI.blue,                bg: AI.dimBg,                      border: AI.dimBorder } },
      { at: 27000, item: { text: 'Conversation synced automatically', icon: 'database', color: AI.cyan,                bg: 'oklch(0.62 0.16 200 / 0.10)', border: 'oklch(0.62 0.16 200 / 0.25)' } },
    ]
    CRM.forEach(({ at, item }) => {
      handles.push(setTimeout(() => setCrmItems(prev => [...prev, item]), at))
    })

    // Insights
    const INS: Array<{ at: number; text: string }> = [
      { at: 6200,  text: 'Strong purchase intent detected' },
      { at: 12200, text: 'Buyer is price-sensitive, focus on value' },
      { at: 15500, text: 'Interested in flexible financing options' },
      { at: 18200, text: 'Responding positively to pre-launch offers' },
      { at: 22500, text: 'Site visit confirmed — high conversion signal' },
    ]
    INS.forEach(({ at, text }) => {
      handles.push(setTimeout(() => setInsights(prev => [...prev, text]), at))
    })

    return () => handles.forEach(clearTimeout)
  }, [show])

  const showSummary = phase >= 8

  return (
    <>
      <style>{`
        @keyframes lc-bar {
          0%, 100% { transform: scaleY(0.28); }
          50%       { transform: scaleY(1); }
        }
        @keyframes lc-msg-in {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes lc-crm-in {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes lc-ring-halo {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(1.8); opacity: 0;   }
        }
        @keyframes lc-particle {
          0%, 100% { transform: translateY(0) translateX(0); }
          33%       { transform: translateY(-10px) translateX(5px); }
          66%       { transform: translateY(6px) translateX(-5px); }
        }
        @keyframes rr-step-pulse {
          0%, 100% { box-shadow: 0 0 0 0 oklch(0.54 0.19 264 / 0.55); }
          50%       { box-shadow: 0 0 0 5px oklch(0.54 0.19 264 / 0);  }
        }
        @keyframes rr-dot-bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30%            { transform: translateY(-5px); }
        }
        .lc-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.75rem;
          align-items: start;
        }
        @media (max-width: 1000px) {
          .lc-split { grid-template-columns: 1fr; }
        }
        .lc-left-panel {
          position: sticky;
          top: calc(3.75rem + 3.5rem);
          height: calc(100vh - 3.75rem - 3.5rem - 5rem);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        @media (max-width: 1000px) {
          .lc-left-panel { position: static; height: auto; min-height: 640px; }
        }
        .step-label {
          display: block;
        }
        @media (max-width: 640px) {
          .step-label { display: none; }
        }
      `}</style>

      <div style={{ minHeight: '100vh', backgroundColor: AI.softBg }}>
        <DemoNav />
        <ProgressBar />

        <main style={{
          maxWidth: '80rem', marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          paddingTop: '1.75rem', paddingBottom: '7rem',
          opacity: show ? 1 : 0,
          transform: show ? 'none' : 'translateY(12px)',
          transition: 'opacity 0.55s, transform 0.55s cubic-bezier(0.4,0,0.2,1)',
        }}>
          <div className="lc-split">

            {/* ── LEFT: Voice Call Panel ── */}
            <div className="lc-left-panel">
              <div style={{
                background: 'oklch(0.072 0.016 264)',
                border: '1px solid oklch(1 0 0 / 0.09)',
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
                height: '100%',
                boxShadow: `${AI.glowStrong}, 0 24px 64px oklch(0 0 0 / 0.22)`,
              }}>
                {/* Top gradient accent */}
                <div style={{ height: '3px', background: AI.gradient, flexShrink: 0 }} />

                {/* Call header */}
                <CallHeader timerSeconds={timerSeconds} />

                {/* AI Orb visualization */}
                <VoiceOrb state={speakState} />

                {/* Transcript */}
                <Transcript messages={messages} typing={typing} />

                {/* Controls */}
                <CallControls
                  muted={muted} paused={paused}
                  onMute={() => setMuted(m => !m)}
                  onPause={() => setPaused(p => !p)}
                />
              </div>
            </div>

            {/* ── RIGHT: Intelligence Panel ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Lead qualification */}
              <LeadQualCard score={leadScore} phase={phase} />

              {/* CRM activity */}
              <CRMFeed items={crmItems} />

              {/* AI insights */}
              <AIInsightsCard insights={insights} phase={phase} />

              {/* Call summary (appears at end) */}
              <CallSummaryCard show={showSummary} />

            </div>
          </div>
        </main>

        <StickyBottomBar show={show} />
      </div>
    </>
  )
}
