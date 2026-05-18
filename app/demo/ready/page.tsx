'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Zap, HelpCircle, X, Check, ArrowRight, ArrowLeft,
  MessageSquare, Users, BarChart2, Calendar,
  Database, Sparkles, Activity, Settings, Brain,
} from 'lucide-react'

// ─── Design tokens ─────────────────────────────────────────────────────────────

const GEIST: React.CSSProperties = { fontFamily: 'var(--font-geist), sans-serif' }

const EDITORIAL: React.CSSProperties = {
  fontFamily: "'Editorial New', 'PP Editorial New', Georgia, serif",
  fontStyle: 'italic',
  fontWeight: 400,
}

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

// ─── Steps ─────────────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Introduction'          },
  { id: 2, label: 'Upload Knowledge Base' },
  { id: 3, label: 'AI Processing'         },
  { id: 4, label: 'AI Review'             },
  { id: 5, label: 'AI Agent Ready'        },
]

// ─── Nav ───────────────────────────────────────────────────────────────────────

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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <NavBtn icon={<HelpCircle size={14} />} label="Help" />
          <NavBtn icon={<X size={13} />} label="Exit Demo" href="/" bordered />
        </div>
      </div>
    </nav>
  )
}

function NavBtn({ icon, label, href = '#', bordered = false }: {
  icon: React.ReactNode; label: string; href?: string; bordered?: boolean
}) {
  return (
    <a href={href} style={{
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
    }}>
      {icon}{label}
    </a>
  )
}

// ─── Progress bar — all 5 complete ─────────────────────────────────────────────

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
                background: AI.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: step.id === 5 ? AI.glowStrong : 'none',
                animation: step.id === 5 ? 'rr-step-pulse 2.5s ease-in-out infinite' : 'none',
              }}>
                <Check size={11} style={{ color: '#fff' }} />
              </div>
              <span className="step-label" style={{
                ...GEIST, fontSize: '0.75rem',
                fontWeight: step.id === 5 ? 700 : 400,
                color: step.id === 5 ? AI.blue : AI.dimText,
                whiteSpace: 'nowrap',
              }}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: '1px', background: AI.gradient,
                marginInline: '0.625rem',
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Neural network SVG (decorative) ───────────────────────────────────────────

function NeuralSVG() {
  const layers = [
    [{ x: 50, y: 80 }, { x: 50, y: 140 }, { x: 50, y: 200 }],
    [{ x: 145, y: 55 }, { x: 145, y: 110 }, { x: 145, y: 165 }, { x: 145, y: 220 }],
    [{ x: 240, y: 80 }, { x: 240, y: 140 }, { x: 240, y: 200 }],
    [{ x: 335, y: 110 }, { x: 335, y: 170 }],
  ]
  const conns: Array<{ x1: number; y1: number; x2: number; y2: number; idx: number }> = []
  let idx = 0
  for (let l = 0; l < layers.length - 1; l++) {
    for (const s of layers[l]) {
      for (const d of layers[l + 1]) {
        conns.push({ x1: s.x, y1: s.y, x2: d.x, y2: d.y, idx: idx++ })
      }
    }
  }
  return (
    <svg viewBox="0 0 385 275" style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      opacity: 0.18, pointerEvents: 'none',
    }}>
      <defs>
        <linearGradient id="nn-g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.54 0.19 264)" />
          <stop offset="100%" stopColor="oklch(0.62 0.16 200)" />
        </linearGradient>
      </defs>
      {conns.map(c => (
        <line key={c.idx} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
          stroke="url(#nn-g)" strokeWidth="0.8"
          style={{ animation: `rr-nn-line ${2.5 + (c.idx % 5) * 0.4}s ease-in-out infinite ${(c.idx % 8) * 0.3}s` }}
        />
      ))}
      {layers.flat().map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="4.5"
          fill="url(#nn-g)"
          style={{ animation: `rr-nn-node ${2 + (i % 3) * 0.7}s ease-in-out infinite ${(i % 5) * 0.35}s` }}
        />
      ))}
    </svg>
  )
}

// ─── Cinematic Orb ─────────────────────────────────────────────────────────────

function CinematicOrb({ on }: { on: boolean }) {
  return (
    <div style={{ position: 'relative', width: '144px', height: '144px' }}>
      {/* Glow halos */}
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          position: 'absolute',
          inset: `${-18 - i * 14}px`,
          borderRadius: '50%',
          border: `1px solid oklch(0.54 0.19 264 / ${0.18 - i * 0.05})`,
          animation: on ? `rr-ring-expand ${3.2 + i * 0.8}s ease-out infinite ${i * 0.9}s` : 'none',
        }} />
      ))}
      {/* Spinning rings SVG */}
      <svg width="144" height="144" viewBox="0 0 144 144" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="orb-g1" x1="0" y1="0" x2="144" y2="144" gradientUnits="userSpaceOnUse">
            <stop stopColor="oklch(0.54 0.19 264)" />
            <stop offset="1" stopColor="oklch(0.62 0.16 200)" />
          </linearGradient>
          <linearGradient id="orb-g2" x1="144" y1="0" x2="0" y2="144" gradientUnits="userSpaceOnUse">
            <stop stopColor="oklch(0.49 0.21 290)" />
            <stop offset="1" stopColor="oklch(0.54 0.19 264)" />
          </linearGradient>
        </defs>
        <circle cx="72" cy="72" r="67" stroke="url(#orb-g1)" strokeWidth="1.5"
          strokeDasharray="18 9" fill="none" className="ai-ring-outer" />
        <circle cx="72" cy="72" r="56" stroke="url(#orb-g2)" strokeWidth="1"
          strokeDasharray="9 13" fill="none" className="ai-ring-mid" />
        <circle cx="72" cy="72" r="44" stroke="url(#orb-g1)" strokeWidth="0.75"
          strokeDasharray="5 8" fill="none" className="ai-ring-inner" />
        <line x1="72" y1="72" x2="72" y2="16" stroke="url(#orb-g1)"
          strokeWidth="1.5" strokeOpacity="0.55" className="ai-scan-beam" />
        <line x1="72" y1="72" x2="119" y2="72" stroke="url(#orb-g2)"
          strokeWidth="1" strokeOpacity="0.35" className="ai-scan-beam-2" />
      </svg>
      {/* Core */}
      <div className="ai-orb-glow" style={{
        position: 'absolute', inset: '18px', borderRadius: '50%',
        background: on
          ? 'radial-gradient(circle at 40% 35%, oklch(0.72 0.22 264) 0%, oklch(0.54 0.19 264) 45%, oklch(0.49 0.21 290) 100%)'
          : 'oklch(0.22 0 0)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background 1s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: on ? AI.glowStrong : 'none',
      }}>
        <Zap size={38} style={{ color: '#fff', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.55))' }} />
      </div>
    </div>
  )
}

// ─── Hero ──────────────────────────────────────────────────────────────────────

const SUCCESS_ITEMS = [
  'Knowledge Base Completed',
  'CRM Synced',
  'AI Conversations Enabled',
]

function Hero({ show, on }: { show: boolean; on: boolean }) {
  return (
    <div style={{
      position: 'relative',
      background: 'oklch(0.065 0.015 264)',
      backgroundImage: [
        'radial-gradient(ellipse 75% 55% at 50% 0%, oklch(0.15 0.10 264 / 0.85) 0%, transparent 62%)',
        'radial-gradient(ellipse 45% 35% at 82% 55%, oklch(0.12 0.07 290 / 0.45) 0%, transparent 55%)',
        'radial-gradient(ellipse 38% 28% at 18% 72%, oklch(0.10 0.05 200 / 0.35) 0%, transparent 55%)',
      ].join(','),
      borderRadius: '20px',
      padding: 'clamp(3.5rem, 7vw, 5.5rem) clamp(1.5rem, 4vw, 3rem) clamp(3rem, 6vw, 5rem)',
      textAlign: 'center',
      marginBottom: '2rem',
      overflow: 'hidden',
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(14px)',
      transition: 'opacity 0.7s, transform 0.7s cubic-bezier(0.4,0,0.2,1)',
    }}>
      {/* Grid dots */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, oklch(1 0 0 / 0.045) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      {/* Neural network */}
      <NeuralSVG />

      {/* Floating particles */}
      {[
        { top: '14%', left: '7%',  size: 3, d: '0s',   dur: '5.5s' },
        { top: '72%', left: '4%',  size: 2, d: '1.3s', dur: '7s'   },
        { top: '22%', left: '91%', size: 4, d: '0.7s', dur: '6s'   },
        { top: '68%', left: '89%', size: 2, d: '2.1s', dur: '8s'   },
        { top: '44%', left: '52%', size: 2, d: '1.9s', dur: '6.5s' },
        { top: '82%', left: '28%', size: 3, d: '0.4s', dur: '7.5s' },
        { top: '9%',  left: '64%', size: 2, d: '2.6s', dur: '5s'   },
        { top: '55%', left: '15%', size: 4, d: '3.1s', dur: '6.8s' },
      ].map((p, i) => (
        <div key={i} style={{
          position: 'absolute', top: p.top, left: p.left,
          width: `${p.size}px`, height: `${p.size}px`, borderRadius: '50%',
          background: i % 3 === 0
            ? 'oklch(0.62 0.16 200)'
            : i % 3 === 1
              ? 'oklch(0.54 0.19 264)'
              : 'oklch(0.49 0.21 290)',
          opacity: 0.5,
          animation: `rr-float ${p.dur} ease-in-out infinite ${p.d}`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* Status badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        border: '1px solid oklch(1 0 0 / 0.18)', borderRadius: '999px',
        padding: '0.4rem 1.125rem', marginBottom: '2.25rem',
        background: 'oklch(1 0 0 / 0.05)',
        opacity: show ? 1 : 0, transition: 'opacity 0.5s 0.2s',
      }}>
        <span style={{
          width: '7px', height: '7px', borderRadius: '50%',
          background: 'oklch(0.65 0.20 145)', flexShrink: 0,
          boxShadow: '0 0 8px oklch(0.65 0.20 145 / 0.65)',
          animation: on ? 'pulse 1.8s ease-in-out infinite' : 'none',
        }} />
        <span style={{ ...LABEL, color: 'oklch(0.70 0 0)', fontSize: '0.5625rem' }}>
          AI Agent Deployed
        </span>
      </div>

      {/* Orb */}
      <div style={{
        display: 'flex', justifyContent: 'center', marginBottom: '2.25rem',
        opacity: show ? 1 : 0, transition: 'opacity 0.7s 0.35s',
      }}>
        <CinematicOrb on={on} />
      </div>

      {/* Headline */}
      <h1 style={{
        ...GEIST, fontWeight: 600, color: 'oklch(0.97 0 0)',
        fontSize: 'clamp(2.125rem, 5vw, 3.5rem)',
        letterSpacing: '-0.035em', lineHeight: 1.06,
        marginBottom: '0.875rem',
        opacity: show ? 1 : 0, transition: 'opacity 0.55s 0.5s',
      }}>
        Your AI Sales Agent{' '}
        <span style={{ ...EDITORIAL, color: AI.blue }}>Is Ready</span>
      </h1>

      <p style={{
        ...GEIST, color: 'oklch(0.58 0 0)', fontSize: '1.0625rem',
        lineHeight: 1.7, maxWidth: '34rem', margin: '0 auto 2.5rem',
        opacity: show ? 1 : 0, transition: 'opacity 0.5s 0.65s',
      }}>
        ReachReply AI is now trained on your project data, sales workflows, pricing, FAQs, and customer conversations.
      </p>

      {/* Success checklist */}
      <div style={{
        display: 'inline-flex', flexDirection: 'column', gap: '0.625rem', textAlign: 'left',
      }}>
        {SUCCESS_ITEMS.map((item, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '0.625rem',
            background: 'oklch(1 0 0 / 0.07)',
            border: '1px solid oklch(1 0 0 / 0.13)',
            borderRadius: '999px',
            padding: '0.5rem 1.125rem',
            opacity: show ? 1 : 0,
            transform: show ? 'none' : 'translateX(-10px)',
            transition: `opacity 0.45s ${0.8 + i * 0.15}s, transform 0.45s ${0.8 + i * 0.15}s cubic-bezier(0.4,0,0.2,1)`,
          }}>
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%',
              background: AI.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, boxShadow: '0 0 8px oklch(0.54 0.19 264 / 0.5)',
            }}>
              <Check size={10} style={{ color: '#fff' }} />
            </div>
            <span style={{ ...GEIST, fontSize: '0.9375rem', color: 'oklch(0.82 0 0)' }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Agent profile card ─────────────────────────────────────────────────────────

const AGENT_CAPS = [
  'Instant lead qualification',
  'Buyer query handling',
  'Follow-up automation',
  'CRM conversation sync',
  'Smart appointment scheduling',
  'AI-generated lead summaries',
]

function AgentProfileCard({ show }: { show: boolean }) {
  return (
    <div style={{
      background: 'var(--c-white)',
      border: `1.5px solid ${AI.dimBorder}`,
      borderRadius: '18px', overflow: 'hidden',
      boxShadow: AI.glow,
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(16px)',
      transition: 'opacity 0.6s 0.85s, transform 0.6s 0.85s cubic-bezier(0.4,0,0.2,1)',
      marginBottom: '2rem',
    }}>
      <div style={{ height: '4px', background: AI.gradient }} />
      <div className="rr-agent-card-inner">
        {/* Left — avatar */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: '1rem',
          padding: '2.25rem 1.75rem',
          background: AI.softBg,
          borderRight: `1px solid ${AI.dimBorder}`,
        }}>
          {/* Avatar orb with rings */}
          <div style={{ position: 'relative', width: '90px', height: '90px' }}>
            <div style={{
              position: 'absolute', inset: '-10px', borderRadius: '50%',
              border: `1px solid ${AI.dimBorder}`,
              animation: 'rr-ring-expand 3s ease-out infinite',
            }} />
            <div style={{
              position: 'absolute', inset: '-22px', borderRadius: '50%',
              border: `1px solid oklch(0.54 0.19 264 / 0.10)`,
              animation: 'rr-ring-expand 3s ease-out infinite 1s',
            }} />
            <div style={{
              width: '90px', height: '90px', borderRadius: '50%',
              background: AI.gradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: AI.glowStrong,
            }}>
              <Zap size={34} style={{ color: '#fff' }} />
            </div>
          </div>

          {/* Name */}
          <div style={{ textAlign: 'center' }}>
            <p style={{
              ...GEIST, fontWeight: 700, color: 'var(--c-text)',
              fontSize: '0.9375rem', letterSpacing: '-0.01em', marginBottom: '0.375rem',
            }}>
              ReachReply Sales AI
            </p>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
              background: AI.greenBg, border: `1px solid ${AI.greenBorder}`,
              borderRadius: '999px', padding: '0.25rem 0.75rem',
            }}>
              <span style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: 'oklch(0.65 0.20 145)',
                animation: 'pulse 1.8s ease-in-out infinite',
                boxShadow: '0 0 6px oklch(0.65 0.20 145 / 0.6)',
              }} />
              <span style={{ ...LABEL, fontSize: '0.5rem', color: AI.greenText }}>Active & Ready</span>
            </div>
          </div>

          {/* Waveform bars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '22px' }}>
            {[0.55, 0.95, 0.65, 1.0, 0.50, 0.80, 0.60, 0.90, 0.45].map((h, i) => (
              <div key={i} style={{
                width: '3px', height: `${h * 18}px`, borderRadius: '2px',
                background: AI.gradient,
                animation: `rr-bar-wave 1.3s ease-in-out infinite ${i * 0.14}s`,
                opacity: 0.75,
              }} />
            ))}
          </div>
          <span style={{ ...LABEL, fontSize: '0.5rem', color: AI.dimText }}>Listening</span>
        </div>

        {/* Right — capabilities */}
        <div style={{ padding: '2rem' }}>
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5625rem', marginBottom: '0.5rem' }}>
            Agent Capabilities
          </p>
          <h2 style={{
            ...GEIST, fontWeight: 600, color: 'var(--c-text)',
            fontSize: 'clamp(1.125rem, 2vw, 1.375rem)',
            letterSpacing: '-0.02em', marginBottom: '1.5rem',
          }}>
            What your AI can do{' '}
            <span style={{ ...EDITORIAL, color: AI.blue }}>right now</span>
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0.5rem',
          }}>
            {AGENT_CAPS.map((cap, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.625rem 0.875rem',
                background: AI.dimBg, border: `1px solid ${AI.dimBorder}`,
                borderRadius: '9px',
                opacity: show ? 1 : 0,
                transform: show ? 'none' : 'translateY(6px)',
                transition: `opacity 0.4s ${0.95 + i * 0.08}s, transform 0.4s ${0.95 + i * 0.08}s`,
              }}>
                <Check size={12} style={{ color: AI.blue, flexShrink: 0 }} />
                <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text)' }}>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Capabilities showcase ──────────────────────────────────────────────────────

const CAP_CARDS = [
  {
    icon: MessageSquare,
    iconColor: AI.blue,
    iconBg: AI.dimBg,
    iconBorder: AI.dimBorder,
    title: 'Respond Instantly',
    body: 'Answers buyer inquiries across chat, WhatsApp, and calls within 3 seconds.',
    tag: '< 3s response',
    tagColor: AI.dimText,
    tagBg: AI.dimBg,
    tagBorder: AI.dimBorder,
    delay: '1.0s',
  },
  {
    icon: Users,
    iconColor: 'oklch(0.49 0.21 290)',
    iconBg: 'oklch(0.49 0.21 290 / 0.10)',
    iconBorder: 'oklch(0.49 0.21 290 / 0.25)',
    title: 'Qualify Buyers',
    body: 'Identifies budget, location preference, and buyer intent from every conversation.',
    tag: '94% accuracy',
    tagColor: 'oklch(0.49 0.21 290)',
    tagBg: 'oklch(0.49 0.21 290 / 0.10)',
    tagBorder: 'oklch(0.49 0.21 290 / 0.25)',
    delay: '1.1s',
  },
  {
    icon: Calendar,
    iconColor: 'oklch(0.52 0.16 145)',
    iconBg: 'oklch(0.62 0.17 145 / 0.10)',
    iconBorder: 'oklch(0.62 0.17 145 / 0.25)',
    title: 'Schedule Follow-Ups',
    body: 'Sends automated reminders and books site visits without any manual effort.',
    tag: 'Fully automated',
    tagColor: 'oklch(0.42 0.14 145)',
    tagBg: 'oklch(0.62 0.17 145 / 0.10)',
    tagBorder: 'oklch(0.62 0.17 145 / 0.25)',
    delay: '1.2s',
  },
  {
    icon: BarChart2,
    iconColor: 'oklch(0.55 0.12 200)',
    iconBg: 'oklch(0.62 0.16 200 / 0.10)',
    iconBorder: 'oklch(0.62 0.16 200 / 0.25)',
    title: 'Sync Sales Insights',
    body: 'Updates your CRM with conversation summaries and lead scores in real time.',
    tag: 'CRM connected',
    tagColor: 'oklch(0.45 0.10 200)',
    tagBg: 'oklch(0.62 0.16 200 / 0.08)',
    tagBorder: 'oklch(0.62 0.16 200 / 0.22)',
    delay: '1.3s',
  },
]

function CapabilityCards({ show }: { show: boolean }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{ ...LABEL, color: 'var(--c-text-3)', marginBottom: '0.375rem' }}>Live Capabilities</p>
        <h2 style={{
          ...GEIST, fontWeight: 600, color: 'var(--c-text)',
          fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', letterSpacing: '-0.025em',
        }}>
          Everything your AI is doing{' '}
          <span style={{ ...EDITORIAL, color: AI.blue }}>right now</span>
        </h2>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1rem',
      }}>
        {CAP_CARDS.map(card => {
          const Icon = card.icon
          return (
            <div
              key={card.title}
              style={{
                background: 'var(--c-white)',
                border: '1px solid var(--c-border-subtle)',
                borderRadius: '16px', padding: '1.75rem',
                boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
                opacity: show ? 1 : 0,
                transform: show ? 'none' : 'translateY(14px)',
                transition: `opacity 0.5s ${card.delay}, transform 0.5s ${card.delay} cubic-bezier(0.4,0,0.2,1), border-color 0.2s, box-shadow 0.2s, transform 0.2s`,
                cursor: 'default',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = card.iconBorder
                el.style.boxShadow = AI.glow
                el.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = 'var(--c-border-subtle)'
                el.style.boxShadow = '0 1px 6px oklch(0 0 0 / 0.05)'
                el.style.transform = 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '11px',
                  background: card.iconBg, border: `1px solid ${card.iconBorder}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={17} style={{ color: card.iconColor }} />
                </div>
                <span style={{
                  ...LABEL, fontSize: '0.5rem',
                  color: card.tagColor, background: card.tagBg,
                  border: `1px solid ${card.tagBorder}`,
                  borderRadius: '999px', padding: '0.25rem 0.625rem',
                }}>
                  {card.tag}
                </span>
              </div>
              <h3 style={{
                ...GEIST, fontWeight: 600, color: 'var(--c-text)',
                fontSize: '1rem', letterSpacing: '-0.01em', marginBottom: '0.5rem',
              }}>
                {card.title}
              </h3>
              <p style={{ ...GEIST, color: 'var(--c-text-2)', fontSize: '0.875rem', lineHeight: 1.65 }}>
                {card.body}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Activity feed ──────────────────────────────────────────────────────────────

const FEED_ITEMS = [
  {
    icon: MessageSquare,
    text: 'Lead inquiry received from buyer',
    note: 'Just now',
    color: AI.blue,
    bg: AI.dimBg,
    border: AI.dimBorder,
  },
  {
    icon: Brain,
    text: 'Buyer budget identified: ₹1.8–2 Cr',
    note: '12s ago',
    color: 'oklch(0.49 0.21 290)',
    bg: 'oklch(0.49 0.21 290 / 0.10)',
    border: 'oklch(0.49 0.21 290 / 0.25)',
  },
  {
    icon: Sparkles,
    text: 'Project recommendation sent',
    note: '28s ago',
    color: 'oklch(0.55 0.12 200)',
    bg: 'oklch(0.62 0.16 200 / 0.10)',
    border: 'oklch(0.62 0.16 200 / 0.22)',
  },
  {
    icon: Calendar,
    text: 'Follow-up scheduled for tomorrow 10am',
    note: '45s ago',
    color: 'oklch(0.52 0.16 145)',
    bg: 'oklch(0.62 0.17 145 / 0.10)',
    border: 'oklch(0.62 0.17 145 / 0.25)',
  },
  {
    icon: Database,
    text: 'Conversation synced to CRM',
    note: '1m ago',
    color: AI.dimText,
    bg: AI.dimBg,
    border: AI.dimBorder,
  },
]

function ActivityFeed({ show }: { show: boolean }) {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (!show) return
    const id = setInterval(() => setVisible(v => {
      if (v >= FEED_ITEMS.length) { clearInterval(id); return v }
      return v + 1
    }), 750)
    return () => clearInterval(id)
  }, [show])

  return (
    <div style={{
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(16px)',
      transition: 'opacity 0.5s 1.05s, transform 0.5s 1.05s cubic-bezier(0.4,0,0.2,1)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
        <Activity size={14} style={{ color: AI.blue }} />
        <p style={{ ...LABEL, color: 'var(--c-text-3)' }}>Live Activity</p>
        <span style={{
          ...LABEL, fontSize: '0.5rem',
          color: AI.greenText, background: AI.greenBg,
          border: `1px solid ${AI.greenBorder}`,
          borderRadius: '999px', padding: '0.1875rem 0.5rem',
        }}>
          Live
        </span>
      </div>

      <div style={{
        background: 'var(--c-white)',
        border: '1px solid var(--c-border-subtle)',
        borderRadius: '14px', overflow: 'hidden',
        boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
      }}>
        {FEED_ITEMS.map((item, i) => {
          const Icon = item.icon
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '0.875rem',
              padding: '0.875rem 1.125rem',
              borderBottom: i < FEED_ITEMS.length - 1 ? '1px solid var(--c-border-subtle)' : 'none',
              background: i === 0 ? AI.dimBg : 'var(--c-white)',
              opacity: i < visible ? 1 : 0,
              transform: i < visible ? 'none' : 'translateX(-10px)',
              transition: 'opacity 0.4s, transform 0.4s cubic-bezier(0.4,0,0.2,1)',
            }}>
              <div style={{
                width: '34px', height: '34px', borderRadius: '9px',
                background: item.bg, border: `1px solid ${item.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon size={14} style={{ color: item.color }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)', lineHeight: 1.45 }}>
                  {item.text}
                </p>
              </div>
              <span style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)', flexShrink: 0 }}>
                {item.note}
              </span>
              {i === 0 && (
                <span style={{
                  width: '7px', height: '7px', borderRadius: '50%', flexShrink: 0,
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

// ─── Conversation preview ───────────────────────────────────────────────────────

type CMsg = { role: 'buyer' | 'ai'; text: string }

const CONV: { delay: number; msg: CMsg }[] = [
  { delay: 500,  msg: { role: 'buyer', text: "I'm looking for a 3BHK in Whitefield under ₹2 Cr." } },
  { delay: 1800, msg: { role: 'ai',    text: "We have 3 matching options available with pre-launch pricing. Would you like a site visit this weekend?" } },
]

function ConversationPreview({ show }: { show: boolean }) {
  const [msgs, setMsgs] = useState<CMsg[]>([])
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!show) return
    const t1 = setTimeout(() => setMsgs([CONV[0].msg]), CONV[0].delay)
    const t2 = setTimeout(() => setTyping(true), 1200)
    const t3 = setTimeout(() => { setTyping(false); setMsgs(CONV.map(c => c.msg)) }, CONV[1].delay)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [show])

  return (
    <div style={{
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(16px)',
      transition: 'opacity 0.5s 1.2s, transform 0.5s 1.2s cubic-bezier(0.4,0,0.2,1)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
        <p style={{ ...LABEL, color: 'var(--c-text-3)' }}>Conversation Preview</p>
        <span style={{
          ...LABEL, fontSize: '0.5rem',
          color: AI.dimText, background: AI.dimBg, border: `1px solid ${AI.dimBorder}`,
          borderRadius: '999px', padding: '0.1875rem 0.5rem',
        }}>
          Simulated
        </span>
      </div>

      <div style={{
        background: 'oklch(0.075 0.012 264)',
        border: '1px solid oklch(1 0 0 / 0.10)',
        borderRadius: '14px', overflow: 'hidden',
      }}>
        {/* Chrome */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.625rem',
          padding: '0.875rem 1.25rem',
          borderBottom: '1px solid oklch(1 0 0 / 0.08)',
          background: 'oklch(0.09 0.012 264)',
        }}>
          <div style={{ display: 'flex', gap: '0.375rem' }}>
            {['oklch(0.55 0 0)', 'oklch(0.44 0 0)', 'oklch(0.34 0 0)'].map((c, i) => (
              <span key={i} style={{ width: '9px', height: '9px', borderRadius: '50%', background: c }} />
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '0.375rem' }}>
            <div style={{
              width: '22px', height: '22px', borderRadius: '50%',
              background: AI.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 10px oklch(0.54 0.19 264 / 0.4)',
            }}>
              <Zap size={10} style={{ color: '#fff' }} />
            </div>
            <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'oklch(0.62 0 0)' }}>
              ReachReply AI — Prestige Heights
            </span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: 'oklch(0.65 0.20 145)',
              animation: 'pulse 1.8s ease-in-out infinite',
            }} />
            <span style={{ ...LABEL, fontSize: '0.5rem', color: 'oklch(0.52 0.12 145)' }}>Live</span>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          padding: '1.25rem', minHeight: '200px',
          display: 'flex', flexDirection: 'column', gap: '0.875rem',
        }}>
          {msgs.length === 0 && !typing && (
            <p style={{
              ...GEIST, color: 'oklch(0.35 0 0)', fontSize: '0.875rem',
              margin: 'auto', textAlign: 'center',
            }}>
              Waiting for first buyer inquiry…
            </p>
          )}

          {msgs.map((m, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: m.role === 'buyer' ? 'flex-end' : 'flex-start',
              animation: 'rr-msg-in 0.3s cubic-bezier(0.4,0,0.2,1)',
            }}>
              {m.role === 'ai' && (
                <div style={{
                  width: '26px', height: '26px', borderRadius: '50%',
                  background: AI.gradient, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  alignSelf: 'flex-end', marginRight: '0.5rem',
                  boxShadow: '0 0 8px oklch(0.54 0.19 264 / 0.4)',
                }}>
                  <Zap size={10} style={{ color: '#fff' }} />
                </div>
              )}
              <div style={{
                ...GEIST,
                background: m.role === 'buyer' ? AI.gradient : 'oklch(0.12 0.02 264)',
                border: m.role === 'ai' ? '1px solid oklch(1 0 0 / 0.08)' : 'none',
                color: m.role === 'buyer' ? '#fff' : 'oklch(0.90 0 0)',
                fontSize: '0.875rem', lineHeight: 1.6,
                padding: '0.75rem 1rem',
                borderRadius: m.role === 'buyer' ? '14px 4px 14px 14px' : '4px 14px 14px 14px',
                maxWidth: '22rem',
              }}>
                {m.text}
              </div>
            </div>
          ))}

          {typing && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: '26px', height: '26px', borderRadius: '50%',
                background: AI.gradient, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 8px oklch(0.54 0.19 264 / 0.4)',
              }}>
                <Zap size={10} style={{ color: '#fff' }} />
              </div>
              <div style={{
                display: 'flex', gap: '4px',
                background: 'oklch(0.12 0.02 264)',
                border: '1px solid oklch(1 0 0 / 0.08)',
                borderRadius: '4px 14px 14px 14px',
                padding: '0.75rem 1rem',
              }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{
                    width: '5px', height: '5px', borderRadius: '50%',
                    background: 'oklch(0.45 0.10 264)',
                    animation: `rr-dot-bounce 1.2s ease-in-out infinite ${i * 0.2}s`,
                  }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input bar */}
        <div style={{
          padding: '0.875rem 1.25rem',
          borderTop: '1px solid oklch(1 0 0 / 0.08)',
          display: 'flex', gap: '0.625rem', alignItems: 'center',
        }}>
          <div style={{
            flex: 1, background: 'oklch(0.11 0.01 264)',
            border: '1px solid oklch(1 0 0 / 0.09)',
            borderRadius: '999px', padding: '0.5rem 1rem',
          }}>
            <span style={{ ...GEIST, color: 'oklch(0.34 0 0)', fontSize: '0.875rem' }}>
              AI responds automatically…
            </span>
          </div>
          <div style={{
            width: '34px', height: '34px', borderRadius: '50%',
            background: AI.gradient, display: 'flex',
            alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <ArrowRight size={14} style={{ color: '#fff' }} />
          </div>
        </div>
      </div>

      <p style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text-3)', marginTop: '0.75rem', lineHeight: 1.55 }}>
        This preview simulates a real buyer conversation using your project data.
      </p>
    </div>
  )
}

// ─── Performance stats ──────────────────────────────────────────────────────────

function useCounter(target: number, duration: number, delay: number, active: boolean) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    const tid = setTimeout(() => {
      const t0 = Date.now()
      const tick = () => {
        const p = Math.min((Date.now() - t0) / duration, 1)
        const e = 1 - Math.pow(1 - p, 3)
        setVal(Math.round(target * e))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, delay)
    return () => clearTimeout(tid)
  }, [active, target, duration, delay])
  return val
}

function PerformanceStats({ show }: { show: boolean }) {
  const respTime = useCounter(3, 900, 200, show)
  const accuracy = useCounter(94, 1100, 350, show)

  const stats = [
    {
      value: `${respTime}s`,
      label: 'Avg Response Time',
      color: AI.blue,
      bg: AI.dimBg,
      border: AI.dimBorder,
    },
    {
      value: `${accuracy}%`,
      label: 'Qualification Accuracy',
      color: 'oklch(0.49 0.21 290)',
      bg: 'oklch(0.49 0.21 290 / 0.10)',
      border: 'oklch(0.49 0.21 290 / 0.25)',
    },
    {
      value: 'Enabled',
      label: 'Follow-Up Automation',
      color: 'oklch(0.52 0.16 145)',
      bg: 'oklch(0.62 0.17 145 / 0.10)',
      border: 'oklch(0.62 0.17 145 / 0.25)',
    },
    {
      value: 'Active',
      label: 'CRM Sync Status',
      color: 'oklch(0.55 0.12 200)',
      bg: 'oklch(0.62 0.16 200 / 0.10)',
      border: 'oklch(0.62 0.16 200 / 0.22)',
    },
  ]

  return (
    <div style={{
      opacity: show ? 1 : 0,
      transition: 'opacity 0.5s 1.3s',
      marginBottom: '2rem',
    }}>
      <p style={{ ...LABEL, color: 'var(--c-text-3)', marginBottom: '1rem' }}>AI Performance</p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1px',
        background: 'var(--c-border)',
        border: '1px solid var(--c-border)',
        borderRadius: '14px',
        overflow: 'hidden',
      }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: 'var(--c-white)',
            padding: '1.5rem 1.25rem',
            textAlign: 'center',
            transition: 'background 0.2s',
            cursor: 'default',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.background = s.bg)}
          onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.background = 'var(--c-white)')}
          >
            <p style={{
              ...GEIST, fontWeight: 700,
              fontSize: 'clamp(1.375rem, 2.5vw, 1.875rem)',
              color: s.color, letterSpacing: '-0.025em',
              marginBottom: '0.375rem',
            }}>
              {s.value}
            </p>
            <p style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)' }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Sticky bottom bar ──────────────────────────────────────────────────────────

function StickyBar({ show }: { show: boolean }) {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40,
      background: 'oklch(1 0 0 / 0.94)',
      borderTop: '1px solid var(--c-border)',
      backdropFilter: 'blur(20px) saturate(1.5)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
      padding: '1rem clamp(1.25rem, 4vw, 3rem)',
      opacity: show ? 1 : 0, transition: 'opacity 0.5s 1.9s',
    }}>
      <div style={{
        maxWidth: '80rem', marginInline: 'auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap',
      }}>
        {/* Left status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <span style={{
            width: '9px', height: '9px', borderRadius: '50%',
            background: 'oklch(0.65 0.20 145)',
            animation: 'pulse 1.8s ease-in-out infinite', flexShrink: 0,
            boxShadow: '0 0 8px oklch(0.65 0.20 145 / 0.5)',
          }} />
          <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text-2)' }}>
            AI agent is trained and ready to engage buyer leads.
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/demo/review" style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
            color: 'var(--c-text-3)', fontSize: '0.8125rem',
            padding: '0.75rem 0.875rem', borderRadius: '999px',
            border: '1px solid var(--c-border)',
            transition: 'color 0.15s, border-color 0.15s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = 'var(--c-text)'
            el.style.borderColor = 'var(--c-text-3)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = 'var(--c-text-3)'
            el.style.borderColor = 'var(--c-border)'
          }}>
            <ArrowLeft size={13} /> Previous Step
          </Link>

          <button style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--c-white)',
            color: 'var(--c-text)',
            fontSize: '0.6875rem', fontWeight: 500,
            textTransform: 'uppercase', letterSpacing: '0.08em',
            padding: '0.75rem 1.25rem', borderRadius: '999px',
            border: '1px solid var(--c-border)', cursor: 'pointer',
            transition: 'border-color 0.15s, background 0.15s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.borderColor = 'var(--c-text-3)'
            el.style.background = 'var(--c-surface)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.borderColor = 'var(--c-border)'
            el.style.background = 'var(--c-white)'
          }}>
            <Settings size={13} /> Customize AI Settings
          </button>

          <Link href="/demo/live-call" style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: AI.gradient, color: '#fff',
            fontSize: '0.6875rem', fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.08em',
            padding: '0.875rem 1.875rem', borderRadius: '999px',
            border: 'none', cursor: 'pointer',
            boxShadow: AI.glowStrong, transition: 'opacity 0.15s, box-shadow 0.2s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.opacity = '0.92'
            el.style.boxShadow = AI.glow
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.opacity = '1'
            el.style.boxShadow = AI.glowStrong
          }}>
            Start Live AI Conversation Demo <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function AgentReadyPage() {
  const [show, setShow]   = useState(false)
  const [on,   setOn]     = useState(false)

  useEffect(() => {
    const t0 = setTimeout(() => setShow(true), 80)
    const t1 = setTimeout(() => setOn(true),   500)
    return () => { clearTimeout(t0); clearTimeout(t1) }
  }, [])

  return (
    <>
      <style>{`
        @keyframes rr-ring-expand {
          0%   { transform: scale(1);   opacity: 0.65; }
          100% { transform: scale(1.75); opacity: 0;   }
        }
        @keyframes rr-step-pulse {
          0%, 100% { box-shadow: 0 0 0 0 oklch(0.54 0.19 264 / 0.55); }
          50%       { box-shadow: 0 0 0 6px oklch(0.54 0.19 264 / 0);  }
        }
        @keyframes rr-float {
          0%, 100% { transform: translateY(0) translateX(0); }
          33%       { transform: translateY(-9px) translateX(4px); }
          66%       { transform: translateY(5px) translateX(-4px); }
        }
        @keyframes rr-nn-line {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 1.0; }
        }
        @keyframes rr-nn-node {
          0%, 100% { r: 4.5; opacity: 0.55; }
          50%       { r: 6.5; opacity: 1;   }
        }
        @keyframes rr-bar-wave {
          0%, 100% { transform: scaleY(0.5); }
          50%       { transform: scaleY(1);   }
        }
        @keyframes rr-msg-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes rr-dot-bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30%            { transform: translateY(-5px); }
        }
        .rr-agent-card-inner {
          display: grid;
          grid-template-columns: 200px 1fr;
        }
        @media (max-width: 640px) {
          .rr-agent-card-inner {
            grid-template-columns: 1fr;
          }
          .rr-agent-card-inner > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid oklch(0.54 0.19 264 / 0.25);
          }
        }
        .rr-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        @media (max-width: 820px) {
          .rr-two-col { grid-template-columns: 1fr; }
        }
        .rr-perf-grid {
          grid-template-columns: repeat(4, 1fr);
        }
        @media (max-width: 680px) {
          .rr-perf-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <div style={{ minHeight: '100vh', backgroundColor: AI.softBg }}>
        <DemoNav />
        <ProgressBar />

        <main style={{
          maxWidth: '80rem', marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          paddingTop: '2rem', paddingBottom: '8rem',
        }}>
          {/* 1. Cinematic hero */}
          <Hero show={show} on={on} />

          {/* 2. Agent profile */}
          <AgentProfileCard show={show} />

          {/* 3. Capabilities showcase */}
          <CapabilityCards show={show} />

          {/* 4. Activity + conversation */}
          <div className="rr-two-col" style={{ marginBottom: '2rem' }}>
            <ActivityFeed show={show} />
            <ConversationPreview show={show} />
          </div>

          {/* 5. Performance stats */}
          <PerformanceStats show={show} />
        </main>

        <StickyBar show={show} />
      </div>
    </>
  )
}
