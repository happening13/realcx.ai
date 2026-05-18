'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Zap, HelpCircle, X, Check, Brain, ArrowRight, ArrowLeft,
  Sparkles, Database, FileText, BarChart2, Clock, MessageSquare,
  Building2, Star, MapPin, Home, DollarSign, Target, Cpu,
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
  gradient:    'linear-gradient(135deg, oklch(0.54 0.19 264) 0%, oklch(0.49 0.21 290) 100%)',
  gradientR:   'linear-gradient(135deg, oklch(0.49 0.21 290) 0%, oklch(0.54 0.19 264) 100%)',
  dimBg:       'oklch(0.54 0.19 264 / 0.12)',
  dimBorder:   'oklch(0.54 0.19 264 / 0.28)',
  dimText:     'oklch(0.70 0.12 264)',
  glow:        '0 0 24px oklch(0.54 0.19 264 / 0.30)',
  glowStrong:  '0 0 48px oklch(0.54 0.19 264 / 0.55)',
}

// ─── Timing constants ──────────────────────────────────────────────────────────

const STEP_TIMINGS = [
  { active: 500,  done: 1300  },
  { active: 1600, done: 2400  },
  { active: 2700, done: 3500  },
  { active: 3800, done: 4600  },
  { active: 5000, done: 5900  },
  { active: 6200, done: 7300  },
  { active: 7600, done: 9100  },
]

const CARD_TIMINGS  = [900, 2100, 3400, 4700, 6100, 7500]
const COMPLETE_TIME = 9800
const CTA_TIME      = 10400

// ─── Data ──────────────────────────────────────────────────────────────────────

const PROCESSING_STEPS = [
  { label: 'Reading brochure content',           icon: FileText    },
  { label: 'Identifying project amenities',       icon: Star        },
  { label: 'Understanding pricing information',   icon: DollarSign  },
  { label: 'Mapping floor plans',                 icon: Home        },
  { label: 'Analyzing customer FAQs',             icon: MessageSquare },
  { label: 'Syncing CRM conversations',           icon: Database    },
  { label: 'Building AI sales knowledge base',    icon: Brain       },
]

const KNOWLEDGE_CARDS = [
  { label: 'Project Name',     value: 'Prestige Heights',              icon: Building2   },
  { label: 'Location',         value: 'Whitefield, Bangalore',         icon: MapPin      },
  { label: 'Configurations',   value: '2BHK · 3BHK · 4BHK',           icon: Home        },
  { label: 'Starting Price',   value: '₹1.2 Cr onwards',               icon: DollarSign  },
  { label: 'Amenities',        value: 'Clubhouse · Pool · Gym · Security', icon: Star   },
  { label: 'Possession Date',  value: 'December 2028',                 icon: Clock       },
]

const AI_INSIGHTS = [
  { icon: Target,         label: 'Buyer budget patterns'         },
  { icon: MessageSquare,  label: 'Common customer questions'     },
  { icon: Building2,      label: 'Project positioning'           },
  { icon: BarChart2,      label: 'Lead qualification logic'      },
  { icon: Clock,          label: 'Follow-up workflows'           },
  { icon: Database,       label: 'Sales conversation context'    },
]

// ─── Progress Bar ─────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Introduction'        },
  { id: 2, label: 'Upload Knowledge Base' },
  { id: 3, label: 'AI Processing'       },
  { id: 4, label: 'AI Ready'            },
]

function ProgressBar() {
  return (
    <div
      style={{
        backgroundColor: 'var(--c-ink-2)',
        borderBottom: '1px solid var(--c-ink-border)',
        padding: '0 clamp(1.25rem, 4vw, 3rem)',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          paddingBlock: '1.25rem',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {STEPS.map((step, i) => {
          const done   = step.id < 3
          const active = step.id === 3
          const future = step.id > 3
          return (
            <div
              key={step.id}
              style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: done ? AI.gradient : active ? AI.gradient : 'oklch(0.18 0 0)',
                    border: future ? '1.5px solid var(--c-ink-border)' : 'none',
                    boxShadow: active ? AI.glowStrong : done ? AI.glow : 'none',
                    flexShrink: 0,
                    transition: 'all 0.3s',
                  }}
                >
                  {done
                    ? <Check size={13} style={{ color: '#fff' }} />
                    : <span style={{ ...GEIST, fontSize: '0.6875rem', fontWeight: 600, color: active ? '#fff' : 'var(--c-ink-subtle)' }}>
                        {step.id}
                      </span>
                  }
                </div>
                <span
                  className="step-label"
                  style={{
                    ...GEIST,
                    fontSize: '0.75rem',
                    fontWeight: active ? 600 : 400,
                    color: done ? AI.dimText : active ? AI.blue : 'var(--c-ink-subtle)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: '1.5px',
                    marginInline: '0.5rem',
                    background: done ? AI.gradient : 'var(--c-ink-border)',
                    borderRadius: '2px',
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function DemoNav() {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'oklch(0.07 0 0 / 0.92)',
        borderBottom: '1px solid var(--c-ink-border)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          height: '3.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: AI.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: `0 0 14px oklch(0.54 0.19 264 / 0.5)`,
            }}
          >
            <Zap size={13} style={{ color: '#fff' }} />
          </div>
          <span
            style={{
              ...GEIST,
              fontWeight: 700,
              color: 'var(--c-ink-text)',
              fontSize: '1.0625rem',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            ReachReply AI
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <a
            href="#"
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              color: 'var(--c-ink-muted)',
              fontSize: '0.8125rem',
              padding: '0.5rem 0.875rem',
              borderRadius: 'var(--r-full)',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--c-ink-text)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--c-ink-muted)')}
          >
            <HelpCircle size={14} /> Help
          </a>
          <Link
            href="/"
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              color: 'var(--c-ink-muted)',
              fontSize: '0.8125rem',
              padding: '0.5rem 0.875rem',
              borderRadius: 'var(--r-full)',
              border: '1px solid var(--c-ink-border)',
              transition: 'color 0.15s, border-color 0.15s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.color = 'var(--c-ink-text)'
              el.style.borderColor = 'var(--c-ink-subtle)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.color = 'var(--c-ink-muted)'
              el.style.borderColor = 'var(--c-ink-border)'
            }}
          >
            <X size={13} /> Exit Demo
          </Link>
        </div>
      </div>
    </nav>
  )
}

// ─── Central AI Animation ──────────────────────────────────────────────────────

function AIProcessingCore({ isComplete }: { isComplete: boolean }) {
  const cx = 250, cy = 250

  const posOnRing = (r: number, deg: number) => ({
    x: cx + r * Math.sin((deg * Math.PI) / 180),
    y: cy - r * Math.cos((deg * Math.PI) / 180),
  })

  const outerNodes = [0, 45, 90, 135, 180, 225, 270, 315].map((d) => posOnRing(192, d))
  const midNodes   = [0, 60, 120, 180, 240, 300].map((d) => posOnRing(132, d))
  const innerNodes = [22, 112, 202, 292].map((d) => posOnRing(72, d))

  const nodeAnim = (delay: string): React.CSSProperties => ({
    animation: `demo-node-pulse 3.5s ease-in-out infinite ${delay}`,
  })

  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      {/* Ambient background radial glow */}
      <div
        style={{
          position: 'absolute',
          inset: '-40px',
          borderRadius: '50%',
          background: `radial-gradient(circle, oklch(0.54 0.19 264 / 0.18) 0%, transparent 65%)`,
          animation: 'pulse 4s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />
      {/* Second, slower glow in purple */}
      <div
        style={{
          position: 'absolute',
          inset: '-20px',
          borderRadius: '50%',
          background: `radial-gradient(circle, oklch(0.49 0.21 290 / 0.12) 0%, transparent 55%)`,
          animation: 'pulse 6s ease-in-out infinite 1.5s',
          pointerEvents: 'none',
        }}
      />

      <svg
        viewBox="0 0 500 500"
        width="420"
        height="420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      >
        <defs>
          <radialGradient id="rg-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="oklch(0.72 0.14 264)" />
            <stop offset="100%" stopColor="oklch(0.49 0.21 290)" />
          </radialGradient>
          <radialGradient id="rg-ambient" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="oklch(0.54 0.19 264)" stopOpacity="0.30" />
            <stop offset="100%" stopColor="oklch(0.54 0.19 264)" stopOpacity="0"    />
          </radialGradient>
          <linearGradient id="lg-beam" x1="250" y1="250" x2="250" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="oklch(0.54 0.19 264)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="oklch(0.54 0.19 264)" stopOpacity="0"   />
          </linearGradient>
          <linearGradient id="lg-beam-2" x1="250" y1="250" x2="442" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="oklch(0.49 0.21 290)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="oklch(0.49 0.21 290)" stopOpacity="0"   />
          </linearGradient>
          <filter id="f-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="f-glow-sm" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Wide ambient fill */}
        <circle cx="250" cy="250" r="220" fill="url(#rg-ambient)" />

        {/* ── Static spokes (8 directions) ── */}
        {outerNodes.map((n, i) => (
          <line
            key={`spoke-${i}`}
            x1="250" y1="250"
            x2={n.x} y2={n.y}
            stroke="oklch(0.54 0.19 264 / 0.12)"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
        ))}

        {/* ── Rotating scanner beams ── */}
        <g className="ai-scan-beam">
          <line x1="250" y1="250" x2="250" y2="58"  stroke="url(#lg-beam)"   strokeWidth="1.5" />
          <line x1="250" y1="250" x2="442" y2="250" stroke="url(#lg-beam-2)" strokeWidth="1"   />
        </g>
        <g className="ai-scan-beam-2">
          <line x1="250" y1="250" x2="250" y2="58"  stroke="url(#lg-beam)"   strokeWidth="1" opacity="0.4" />
        </g>

        {/* ── Outer ring + nodes (rotating CCW) ── */}
        <g className="ai-ring-outer">
          <circle cx="250" cy="250" r="192"
            stroke="oklch(0.54 0.19 264 / 0.20)"
            strokeWidth="1"
            strokeDasharray="10 18"
          />
          {outerNodes.map((n, i) => (
            <g key={`outer-${i}`}>
              <circle cx={n.x} cy={n.y} r="13" fill="oklch(0.54 0.19 264 / 0.10)" style={nodeAnim(`${i * 0.45}s`)} />
              <circle cx={n.x} cy={n.y} r="5.5" fill="oklch(0.64 0.17 264 / 0.75)" filter="url(#f-glow-sm)" />
            </g>
          ))}
        </g>

        {/* ── Mid ring + nodes (rotating CW) ── */}
        <g className="ai-ring-mid">
          <circle cx="250" cy="250" r="132"
            stroke="oklch(0.49 0.21 290 / 0.28)"
            strokeWidth="1.5"
          />
          {midNodes.map((n, i) => (
            <g key={`mid-${i}`}>
              <circle cx={n.x} cy={n.y} r="10" fill="oklch(0.49 0.21 290 / 0.12)" style={nodeAnim(`${0.3 + i * 0.35}s`)} />
              <circle cx={n.x} cy={n.y} r="4"  fill="oklch(0.62 0.14 278 / 0.80)" />
            </g>
          ))}
        </g>

        {/* ── Inner ring + nodes (rotating CCW fast) ── */}
        <g className="ai-ring-inner">
          <circle cx="250" cy="250" r="72"
            stroke="oklch(0.54 0.19 264 / 0.38)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          {innerNodes.map((n, i) => (
            <circle key={`inner-${i}`} cx={n.x} cy={n.y} r="4" fill="oklch(0.68 0.13 264 / 0.70)" style={nodeAnim(`${i * 0.6}s`)} />
          ))}
        </g>

        {/* ── Glow halo layers around core ── */}
        <circle cx="250" cy="250" r="48" fill="oklch(0.54 0.19 264 / 0.12)" />
        <circle cx="250" cy="250" r="35" fill="oklch(0.54 0.19 264 / 0.20)" />

        {/* ── Core orb ── */}
        <circle
          cx="250" cy="250" r="26"
          fill="url(#rg-core)"
          className="ai-orb-glow"
        />

        {/* ── Completion ring flash ── */}
        {isComplete && (
          <circle
            cx="250" cy="250" r="210"
            stroke="oklch(0.54 0.19 264 / 0.55)"
            strokeWidth="2"
            fill="none"
            style={{ animation: 'demo-pulse-ring 1.5s ease-out forwards' }}
          />
        )}
      </svg>

      {/* Brain icon centered on core */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      >
        {isComplete
          ? <Check size={20} style={{ color: '#fff', display: 'block' }} />
          : <Brain size={18} style={{ color: '#fff', display: 'block' }} />
        }
      </div>

      {/* Floating "AI Processing" label below orb */}
      <div
        style={{
          position: 'absolute',
          bottom: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'oklch(0.12 0 0 / 0.85)',
          border: '1px solid var(--c-ink-border)',
          borderRadius: 'var(--r-full)',
          padding: '0.3125rem 0.875rem',
          backdropFilter: 'blur(8px)',
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: isComplete ? 'oklch(0.65 0.15 145)' : AI.gradient,
            flexShrink: 0,
            animation: isComplete ? 'none' : 'pulse 1.6s ease-in-out infinite',
            boxShadow: isComplete ? 'none' : `0 0 6px ${AI.blue}`,
          }}
        />
        <span style={{ ...LABEL, color: 'var(--c-ink-muted)', fontSize: '0.5625rem' }}>
          {isComplete ? 'Processing complete' : 'AI processing in progress'}
        </span>
      </div>
    </div>
  )
}

// ─── Processing Checklist ──────────────────────────────────────────────────────

function ProcessingPanel({
  activeStep,
  completedSteps,
}: {
  activeStep: number
  completedSteps: Set<number>
}) {
  return (
    <div
      style={{
        backgroundColor: 'var(--c-ink-2)',
        border: '1px solid var(--c-ink-border)',
        borderRadius: 'var(--r-lg)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--c-ink-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.625rem',
        }}
      >
        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: 'var(--r-sm)',
            background: AI.dimBg,
            border: `1px solid ${AI.dimBorder}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Cpu size={14} style={{ color: AI.blue }} />
        </div>
        <div>
          <p style={{ ...GEIST, fontWeight: 600, color: 'var(--c-ink-text)', fontSize: '0.875rem' }}>
            AI Processing in Progress
          </p>
          <p style={{ ...GEIST, color: 'var(--c-ink-subtle)', fontSize: '0.75rem' }}>
            {completedSteps.size} of {PROCESSING_STEPS.length} steps complete
          </p>
        </div>
      </div>

      {/* Steps */}
      <div style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
        {PROCESSING_STEPS.map((step, i) => {
          const done    = completedSteps.has(i)
          const current = activeStep === i && !done
          const pending = !done && !current
          const StepIcon = step.icon

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.625rem 0.75rem',
                borderRadius: 'var(--r-sm)',
                backgroundColor: current ? 'oklch(0.54 0.19 264 / 0.08)' : 'transparent',
                border: current ? `1px solid ${AI.dimBorder}` : '1px solid transparent',
                opacity: pending ? 0.45 : 1,
                transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                animation: (done || current) ? 'ai-step-slide 0.4s ease-out' : 'none',
              }}
            >
              {/* Status indicator */}
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: done
                    ? AI.gradient
                    : current
                    ? 'oklch(0.54 0.19 264 / 0.15)'
                    : 'oklch(0.18 0 0)',
                  border: done
                    ? 'none'
                    : current
                    ? `1px solid ${AI.dimBorder}`
                    : '1px solid var(--c-ink-border)',
                  boxShadow: done ? AI.glow : 'none',
                  transition: 'all 0.4s',
                }}
              >
                {done ? (
                  <Check
                    size={11}
                    style={{
                      color: '#fff',
                      animation: 'ai-check-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  />
                ) : current ? (
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: AI.gradient,
                      animation: 'pulse 1.2s ease-in-out infinite',
                    }}
                  />
                ) : (
                  <span
                    style={{
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--c-ink-border)',
                    }}
                  />
                )}
              </div>

              {/* Icon */}
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  backgroundColor: done
                    ? 'oklch(0.54 0.19 264 / 0.15)'
                    : 'oklch(0.15 0 0)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'background-color 0.3s',
                }}
              >
                <StepIcon
                  size={12}
                  style={{
                    color: done ? AI.dimText : current ? 'var(--c-ink-muted)' : 'var(--c-ink-subtle)',
                    transition: 'color 0.3s',
                  }}
                />
              </div>

              {/* Label */}
              <span
                style={{
                  ...GEIST,
                  fontSize: '0.8125rem',
                  color: done
                    ? 'var(--c-ink-text)'
                    : current
                    ? AI.dimText
                    : 'var(--c-ink-subtle)',
                  transition: 'color 0.35s',
                  lineHeight: 1.4,
                }}
              >
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Knowledge Cards ──────────────────────────────────────────────────────────

function KnowledgeCards({ visible }: { visible: Set<number> }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <Sparkles size={13} style={{ color: AI.blue, flexShrink: 0 }} />
        <p style={{ ...LABEL, color: 'var(--c-ink-subtle)' }}>
          AI-Extracted Information
        </p>
      </div>

      <div className="rr-knowledge-grid">
        {KNOWLEDGE_CARDS.map((card, i) => {
          const isVisible = visible.has(i)
          const CardIcon  = card.icon

          return (
            <div
              key={i}
              style={{
                backgroundColor: 'var(--c-ink-2)',
                border: `1px solid ${isVisible ? AI.dimBorder : 'var(--c-ink-border)'}`,
                borderRadius: 'var(--r-md)',
                padding: '1rem 1.125rem',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(12px) scale(0.97)',
                transition: 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1), transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s',
                boxShadow: isVisible ? AI.glow : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '5px',
                    background: isVisible ? AI.dimBg : 'oklch(0.15 0 0)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'background 0.4s',
                  }}
                >
                  <CardIcon
                    size={11}
                    style={{ color: isVisible ? AI.blue : 'var(--c-ink-subtle)', transition: 'color 0.4s' }}
                  />
                </div>
                <span style={{ ...LABEL, color: isVisible ? AI.dimText : 'var(--c-ink-subtle)', fontSize: '0.5625rem' }}>
                  {card.label}
                </span>
              </div>
              <p
                style={{
                  ...GEIST,
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: isVisible ? 'var(--c-ink-text)' : 'var(--c-ink-border)',
                  lineHeight: 1.45,
                  transition: 'color 0.4s',
                }}
              >
                {isVisible ? card.value : '· · · · · ·'}
              </p>

              {/* Reveal shimmer */}
              {isVisible && (
                <div
                  style={{
                    height: '2px',
                    background: AI.gradient,
                    borderRadius: '1px',
                    marginTop: '0.625rem',
                    opacity: 0.5,
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── AI Insight Panel ─────────────────────────────────────────────────────────

function InsightPanel({ visibleCount }: { visibleCount: number }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--c-ink-2)',
        border: `1px solid ${AI.dimBorder}`,
        borderRadius: 'var(--r-lg)',
        overflow: 'hidden',
        marginTop: '1.25rem',
        boxShadow: AI.glow,
      }}
    >
      {/* Gradient header */}
      <div
        style={{
          background: AI.gradient,
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <Brain size={15} style={{ color: '#fff', flexShrink: 0 }} />
        <div>
          <p style={{ ...GEIST, fontWeight: 600, color: '#fff', fontSize: '0.875rem' }}>
            What the AI Is Learning
          </p>
          <p style={{ ...GEIST, color: 'rgba(255,255,255,0.65)', fontSize: '0.6875rem' }}>
            Building your sales intelligence
          </p>
        </div>
      </div>

      <div style={{ padding: '0.875rem 1.125rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {AI_INSIGHTS.map((insight, i) => {
          const InsightIcon = insight.icon
          const shown = i < visibleCount
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.625rem',
                padding: '0.5rem 0.625rem',
                borderRadius: '6px',
                opacity: shown ? 1 : 0.2,
                backgroundColor: shown ? 'oklch(0.54 0.19 264 / 0.06)' : 'transparent',
                transition: 'opacity 0.5s, background-color 0.4s',
                animation: shown ? `ai-insight-in 0.4s ease-out` : 'none',
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '5px',
                  background: shown ? AI.dimBg : 'oklch(0.15 0 0)',
                  border: `1px solid ${shown ? AI.dimBorder : 'transparent'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.4s',
                }}
              >
                <InsightIcon size={11} style={{ color: shown ? AI.blue : 'var(--c-ink-subtle)' }} />
              </div>
              <span
                style={{
                  ...GEIST,
                  fontSize: '0.8125rem',
                  color: shown ? AI.dimText : 'var(--c-ink-subtle)',
                  transition: 'color 0.4s',
                }}
              >
                {insight.label}
              </span>
              {shown && (
                <div
                  style={{
                    marginLeft: 'auto',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: AI.gradient,
                    flexShrink: 0,
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Sticky Bottom Bar ────────────────────────────────────────────────────────

function StickyBar({
  progress,
  isComplete,
  ctaReady,
}: {
  progress: number
  isComplete: boolean
  ctaReady: boolean
}) {
  const etaText   = isComplete
    ? 'Ready!'
    : progress < 30
    ? '~45 seconds remaining'
    : progress < 70
    ? '~20 seconds remaining'
    : '~5 seconds remaining'

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: 'oklch(0.07 0 0 / 0.95)',
        borderTop: '1px solid var(--c-ink-border)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        padding: '0.875rem clamp(1.25rem, 4vw, 3rem)',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.625rem',
        }}
      >
        {/* Progress bar row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '200px' }}>
            <p style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-ink-muted)', whiteSpace: 'nowrap' }}>
              {isComplete ? 'AI training complete' : `Building your AI sales agent…`}
            </p>
            <div
              style={{
                flex: 1,
                height: '4px',
                backgroundColor: 'var(--c-ink-border)',
                borderRadius: 'var(--r-full)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${progress}%`,
                  background: isComplete ? AI.gradient : AI.gradient,
                  borderRadius: 'var(--r-full)',
                  transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: `0 0 10px oklch(0.54 0.19 264 / 0.55)`,
                }}
              />
            </div>
            <span
              style={{
                ...GEIST,
                fontSize: '0.875rem',
                fontWeight: 700,
                color: isComplete ? AI.blue : 'var(--c-ink-text)',
                minWidth: '2.5rem',
                textAlign: 'right',
                transition: 'color 0.4s',
              }}
            >
              {progress}%
            </span>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link
              href="/demo/upload"
              style={{
                ...GEIST,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.375rem',
                color: 'var(--c-ink-subtle)',
                fontSize: '0.8125rem',
                padding: '0.6rem 1rem',
                borderRadius: 'var(--r-full)',
                border: '1px solid var(--c-ink-border)',
                transition: 'color 0.15s, border-color 0.15s',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--c-ink-muted)'
                el.style.borderColor = 'var(--c-ink-subtle)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--c-ink-subtle)'
                el.style.borderColor = 'var(--c-ink-border)'
              }}
            >
              <ArrowLeft size={13} />
              Back
            </Link>

            <Link
              href={ctaReady ? '/demo/review' : '#'}
              style={{
                ...GEIST,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: ctaReady ? '#e4f222' : 'oklch(0.16 0 0)',
                color: ctaReady ? '#08090a' : 'var(--c-ink-subtle)',
                border: ctaReady ? 'none' : '1px solid var(--c-ink-border)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                letterSpacing: '0.03em',
                padding: '0.6875rem 1.75rem',
                borderRadius: 'var(--r-full)',
                cursor: ctaReady ? 'pointer' : 'not-allowed',
                boxShadow: ctaReady ? '0 0 32px rgba(228,242,34,0.30)' : 'none',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                pointerEvents: ctaReady ? 'auto' : 'none',
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                if (ctaReady) (e.currentTarget as HTMLAnchorElement).style.opacity = '0.88'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = '1'
              }}
            >
              {ctaReady ? (
                <>Continue to AI Preview <ArrowRight size={14} /></>
              ) : (
                <>
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--c-ink-border)',
                      animation: 'pulse 1.5s ease-in-out infinite',
                    }}
                  />
                  Preparing AI Agent…
                </>
              )}
            </Link>
          </div>
        </div>

        {/* ETA row */}
        {!isComplete && (
          <p style={{ ...GEIST, fontSize: '0.75rem', color: 'var(--c-ink-subtle)' }}>
            {etaText}
          </p>
        )}
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProcessingPage() {
  const [activeStep,      setActiveStep]     = useState(-1)
  const [completedSteps,  setCompletedSteps] = useState(new Set<number>())
  const [visibleCards,    setVisibleCards]   = useState(new Set<number>())
  const [insightCount,    setInsightCount]   = useState(0)
  const [progress,        setProgress]       = useState(0)
  const [isComplete,      setIsComplete]     = useState(false)
  const [ctaReady,        setCtaReady]       = useState(false)
  const [mounted,         setMounted]        = useState(false)

  const rafRef    = useRef<number | null>(null)
  const startRef  = useRef<number | null>(null)

  useEffect(() => {
    setTimeout(() => setMounted(true), 60)

    // ── Orchestrate processing steps ──
    STEP_TIMINGS.forEach(({ active, done }, i) => {
      setTimeout(() => setActiveStep(i), active)
      setTimeout(() => {
        setCompletedSteps((prev) => new Set([...prev, i]))
        setActiveStep(-1)
      }, done)
    })

    // ── Reveal knowledge cards ──
    CARD_TIMINGS.forEach((t, i) => {
      setTimeout(() => setVisibleCards((prev) => new Set([...prev, i])), t)
    })

    // ── Reveal insight bullets progressively ──
    AI_INSIGHTS.forEach((_, i) => {
      setTimeout(() => setInsightCount(i + 1), 1200 + i * 1100)
    })

    // ── Complete state ──
    setTimeout(() => setIsComplete(true), COMPLETE_TIME)
    setTimeout(() => {
      setProgress(100)
      setCtaReady(true)
    }, CTA_TIME)

    // ── Progress bar animation via rAF ──
    const TARGET_PROGRESS = 93
    const DURATION        = COMPLETE_TIME - 200

    const tick = (ts: number) => {
      if (!startRef.current) startRef.current = ts
      const elapsed = ts - startRef.current
      const pct = Math.min(TARGET_PROGRESS, (elapsed / DURATION) * TARGET_PROGRESS)
      setProgress(Math.round(pct))
      if (elapsed < DURATION) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--c-ink)',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1), transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <DemoNav />
      <ProgressBar />

      {/* ── Hero section ── */}
      <div
        style={{
          textAlign: 'center',
          paddingTop: 'clamp(2.5rem, 5vw, 4rem)',
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          paddingBottom: '1rem',
          position: 'relative',
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'oklch(0.12 0 0)',
            border: `1px solid ${AI.dimBorder}`,
            borderRadius: 'var(--r-full)',
            padding: '0.375rem 1rem',
            marginBottom: '1.5rem',
            boxShadow: AI.glow,
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: AI.gradient,
              flexShrink: 0,
              animation: 'pulse 1.8s ease-in-out infinite',
            }}
          />
          <span style={{ ...LABEL, color: AI.dimText, fontSize: '0.5625rem' }}>
            Step 3 of 4 — AI Processing
          </span>
        </div>

        <h1
          style={{
            ...GEIST,
            fontWeight: 600,
            color: 'var(--c-ink-text)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
            marginBottom: '1rem',
            maxWidth: '50rem',
            marginInline: 'auto',
          }}
        >
          Your AI Is{' '}
          <span style={{ ...EDITORIAL, color: AI.blue }}>
            Learning Your Sales Process
          </span>
        </h1>

        <p
          style={{
            ...GEIST,
            color: 'var(--c-ink-muted)',
            fontSize: 'clamp(0.9375rem, 1.8vw, 1.0625rem)',
            lineHeight: 1.7,
            maxWidth: '44rem',
            marginInline: 'auto',
            marginBottom: '2.5rem',
          }}
        >
          The AI is analyzing your project information, pricing, brochures, CRM data, and customer
          conversations to build your real estate knowledge base.
        </p>

        {/* Central animation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}
        >
          <AIProcessingCore isComplete={isComplete} />
        </div>
      </div>

      {/* ── Main three-column content ── */}
      <main
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          paddingBottom: '7rem',
        }}
      >
        <div className="rr-processing-layout">
          {/* Left: Processing checklist + Insights */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <ProcessingPanel activeStep={activeStep} completedSteps={completedSteps} />
            <InsightPanel visibleCount={insightCount} />
          </div>

          {/* Center: subtle status card for wider screens */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              gap: '1.5rem',
            }}
          >
            {/* Data-flow status pills */}
            <div
              style={{
                width: '100%',
                backgroundColor: 'var(--c-ink-2)',
                border: '1px solid var(--c-ink-border)',
                borderRadius: 'var(--r-lg)',
                padding: '1.5rem',
              }}
            >
              <p style={{ ...LABEL, color: 'var(--c-ink-subtle)', marginBottom: '1.25rem' }}>
                Live Activity
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { label: 'Documents analyzed',     value: `${Math.min(completedSteps.size * 4, 28)}` },
                  { label: 'Knowledge nodes built',  value: `${Math.min(visibleCards.size * 84, 504)}` },
                  { label: 'Sales patterns found',   value: `${Math.min(completedSteps.size * 12, 84)}` },
                  { label: 'Q&A pairs extracted',    value: `${Math.min(completedSteps.size * 17, 119)}` },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--r-sm)',
                      backgroundColor: 'oklch(0.11 0 0)',
                      border: '1px solid var(--c-ink-border)',
                    }}
                  >
                    <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-ink-muted)' }}>
                      {label}
                    </span>
                    <span
                      style={{
                        ...GEIST,
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: parseInt(value) > 0 ? AI.blue : 'var(--c-ink-border)',
                        transition: 'color 0.4s',
                        minWidth: '2rem',
                        textAlign: 'right',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Completion card — appears when done */}
            <div
              style={{
                width: '100%',
                background: isComplete
                  ? AI.gradient
                  : 'oklch(0.11 0 0)',
                border: `1px solid ${isComplete ? 'transparent' : 'var(--c-ink-border)'}`,
                borderRadius: 'var(--r-lg)',
                padding: '1.5rem',
                opacity: isComplete ? 1 : 0.35,
                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: isComplete ? AI.glowStrong : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {isComplete
                    ? <Check size={18} style={{ color: '#fff' }} />
                    : <Cpu size={18} style={{ color: 'var(--c-ink-subtle)' }} />
                  }
                </div>
                <p style={{ ...GEIST, fontWeight: 600, color: isComplete ? '#fff' : 'var(--c-ink-subtle)', fontSize: '0.9375rem' }}>
                  {isComplete ? 'AI Training Complete!' : 'Training in progress…'}
                </p>
              </div>
              <p style={{ ...GEIST, fontSize: '0.8125rem', color: isComplete ? 'rgba(255,255,255,0.75)' : 'var(--c-ink-subtle)', lineHeight: 1.6 }}>
                {isComplete
                  ? 'Your AI sales agent is fully trained and ready to handle buyer inquiries, qualify leads, and drive conversions.'
                  : 'Your AI is building a deep understanding of your project and sales process.'}
              </p>
            </div>
          </div>

          {/* Right: Knowledge cards */}
          <div className="rr-processing-right">
            <KnowledgeCards visible={visibleCards} />
          </div>
        </div>
      </main>

      <StickyBar progress={progress} isComplete={isComplete} ctaReady={ctaReady} />
    </div>
  )
}
