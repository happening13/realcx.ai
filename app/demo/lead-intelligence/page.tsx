'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Zap, HelpCircle, X, Check, ArrowRight, ArrowLeft,
  Brain, Database, Calendar, Sparkles, Activity,
  TrendingUp, BarChart2, MessageSquare, Target,
  Clock, Users, PhoneCall, Star, ChevronRight,
  RefreshCw, FileText,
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
  green:       'oklch(0.65 0.20 145)',
  amberBg:     'oklch(0.78 0.18 75 / 0.10)',
  amberBorder: 'oklch(0.78 0.18 75 / 0.28)',
  amberText:   'oklch(0.52 0.15 75)',
}

// ─── Steps ─────────────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Introduction'          },
  { id: 2, label: 'Upload Knowledge Base' },
  { id: 3, label: 'AI Processing'         },
  { id: 4, label: 'AI Review'             },
  { id: 5, label: 'AI Agent Ready'        },
  { id: 6, label: 'Live Demo'             },
  { id: 7, label: 'Lead Report'           },
]

// ─── Nav ───────────────────────────────────────────────────────────────────────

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
        <span style={{
          ...GEIST, color: 'oklch(0.55 0 0)', fontSize: '0.875rem', fontWeight: 500,
          position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          letterSpacing: '-0.01em',
        }}>
          Lead Intelligence Report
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
                background: AI.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: step.id === 7 ? AI.glowStrong : 'none',
                animation: step.id === 7 ? 'rr-step-pulse 2.5s ease-in-out infinite' : 'none',
              }}>
                {step.id < 7
                  ? <Check size={11} style={{ color: '#fff' }} />
                  : <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#fff', display: 'block' }} />
                }
              </div>
              <span className="step-label" style={{
                ...GEIST, fontSize: '0.75rem',
                fontWeight: step.id === 7 ? 700 : 400,
                color: step.id === 7 ? AI.blue : AI.dimText,
                whiteSpace: 'nowrap',
              }}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: '1px',
                background: i < 6 ? AI.gradient : `linear-gradient(90deg, ${AI.blue}, oklch(0.54 0.19 264 / 0.3))`,
                marginInline: '0.625rem',
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Animated counter ──────────────────────────────────────────────────────────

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

// ─── Success Hero ───────────────────────────────────────────────────────────────

function SuccessHero({ show }: { show: boolean }) {
  const PARTICLES = [
    { top: '15%', left: '6%',  size: 3, d: '0s',   dur: '5.5s', c: AI.cyan   },
    { top: '70%', left: '4%',  size: 2, d: '1.3s', dur: '7s',   c: AI.blue   },
    { top: '20%', left: '91%', size: 4, d: '0.7s', dur: '6s',   c: AI.purple },
    { top: '68%', left: '89%', size: 2, d: '2.1s', dur: '8s',   c: AI.cyan   },
    { top: '42%', left: '50%', size: 2, d: '1.9s', dur: '6.5s', c: AI.blue   },
    { top: '82%', left: '28%', size: 3, d: '0.4s', dur: '7.5s', c: AI.purple },
    { top: '8%',  left: '63%', size: 2, d: '2.6s', dur: '5s',   c: AI.blue   },
    { top: '55%', left: '16%', size: 4, d: '3.1s', dur: '6.8s', c: AI.cyan   },
    { top: '35%', left: '78%', size: 2, d: '1.5s', dur: '5.8s', c: AI.purple },
    { top: '88%', left: '55%', size: 3, d: '2.8s', dur: '7.2s', c: AI.blue   },
  ]

  return (
    <div style={{
      position: 'relative',
      background: 'oklch(0.065 0.015 264)',
      backgroundImage: [
        'radial-gradient(ellipse 70% 60% at 50% 0%, oklch(0.15 0.10 264 / 0.80) 0%, transparent 60%)',
        'radial-gradient(ellipse 40% 30% at 80% 55%, oklch(0.12 0.07 290 / 0.40) 0%, transparent 55%)',
        'radial-gradient(ellipse 35% 25% at 20% 70%, oklch(0.10 0.05 200 / 0.32) 0%, transparent 55%)',
      ].join(','),
      borderRadius: '20px',
      padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 4vw, 3rem)',
      textAlign: 'center',
      marginBottom: '2rem',
      overflow: 'hidden',
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(16px)',
      transition: 'opacity 0.7s, transform 0.7s cubic-bezier(0.4,0,0.2,1)',
    }}>
      {/* Grid dots */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, oklch(1 0 0 / 0.04) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', top: p.top, left: p.left,
          width: `${p.size}px`, height: `${p.size}px`, borderRadius: '50%',
          background: p.c, opacity: 0.55,
          animation: `li-float ${p.dur} ease-in-out infinite ${p.d}`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* Success icon */}
      <div style={{
        display: 'flex', justifyContent: 'center', marginBottom: '1.75rem',
        opacity: show ? 1 : 0, transition: 'opacity 0.6s 0.25s',
      }}>
        <div style={{ position: 'relative' }}>
          {[0, 1].map(i => (
            <div key={i} style={{
              position: 'absolute',
              inset: `${-14 - i * 12}px`,
              borderRadius: '50%',
              border: `1px solid oklch(0.65 0.20 145 / ${0.22 - i * 0.08})`,
              animation: `li-ring ${3.5 + i * 1}s ease-out infinite ${i * 0.8}s`,
            }} />
          ))}
          <div style={{
            width: '72px', height: '72px', borderRadius: '50%',
            background: 'linear-gradient(135deg, oklch(0.55 0.18 145) 0%, oklch(0.45 0.16 145) 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 40px oklch(0.65 0.20 145 / 0.55)',
            animation: 'li-success-pulse 3s ease-in-out infinite',
          }}>
            <Check size={30} style={{ color: '#fff', strokeWidth: 2.5 }} />
          </div>
        </div>
      </div>

      {/* Badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        border: '1px solid oklch(0.65 0.20 145 / 0.30)',
        borderRadius: '999px', padding: '0.375rem 1.125rem', marginBottom: '1.25rem',
        background: 'oklch(0.65 0.20 145 / 0.10)',
        opacity: show ? 1 : 0, transition: 'opacity 0.5s 0.4s',
      }}>
        <span style={{
          width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
          background: AI.green, boxShadow: `0 0 8px ${AI.green} / 0.65)`,
          animation: 'pulse 1.8s ease-in-out infinite',
        }} />
        <span style={{ ...LABEL, color: 'oklch(0.68 0.16 145)', fontSize: '0.5625rem' }}>
          Lead Successfully Qualified
        </span>
      </div>

      {/* Headline */}
      <h1 style={{
        ...GEIST, fontWeight: 600, color: 'oklch(0.97 0 0)',
        fontSize: 'clamp(1.875rem, 4.5vw, 3rem)',
        letterSpacing: '-0.035em', lineHeight: 1.06,
        marginBottom: '1rem',
        opacity: show ? 1 : 0, transition: 'opacity 0.55s 0.55s',
      }}>
        Lead{' '}
        <span style={{ ...EDITORIAL, color: AI.green }}>Successfully</span>
        {' '}Qualified
      </h1>

      <p style={{
        ...GEIST, color: 'oklch(0.60 0 0)', fontSize: '1.0625rem',
        lineHeight: 1.7, maxWidth: '40rem', margin: '0 auto',
        opacity: show ? 1 : 0, transition: 'opacity 0.5s 0.7s',
      }}>
        ReachReply AI analyzed the conversation, qualified the buyer, updated CRM records, and generated actionable sales insights.
      </p>
    </div>
  )
}

// ─── Lead profile hero card ─────────────────────────────────────────────────────

function ScoreRing({ score, animate }: { score: number; animate: boolean }) {
  const r = 40
  const C = 2 * Math.PI * r
  const [displayed, setDisplayed] = useState(0)
  useEffect(() => {
    if (!animate) return
    const t0 = Date.now()
    const tick = () => {
      const p = Math.min((Date.now() - t0) / 1400, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setDisplayed(Math.round(score * e))
      if (p < 1) requestAnimationFrame(tick)
    }
    const id = setTimeout(() => requestAnimationFrame(tick), 600)
    return () => clearTimeout(id)
  }, [animate, score])

  return (
    <div style={{ position: 'relative', width: '100px', height: '100px', flexShrink: 0 }}>
      <svg width="100" height="100" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="li-score-g" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="oklch(0.54 0.19 264)" />
            <stop offset="1" stopColor="oklch(0.49 0.21 290)" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke={AI.dimBg} strokeWidth="7" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke="url(#li-score-g)" strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${C} ${C}`}
          strokeDashoffset={C * (1 - displayed / 100)}
          style={{ transition: 'stroke-dashoffset 0.05s linear' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{
          ...GEIST, fontWeight: 700, color: AI.blue,
          fontSize: '1.375rem', letterSpacing: '-0.03em',
        }}>
          {displayed}%
        </span>
      </div>
    </div>
  )
}

function LeadProfileCard({ show }: { show: boolean }) {
  const DETAILS = [
    { label: 'Interested Project',  value: 'Prestige Heights, Whitefield' },
    { label: 'Preferred Unit',      value: '3BHK'                        },
    { label: 'Budget Range',        value: '₹1.5 Cr – ₹2 Cr'            },
    { label: 'Preferred Site Visit', value: 'Saturday • 3 PM'            },
    { label: 'Sentiment',           value: 'Positive'                    },
  ]

  return (
    <div style={{
      background: 'var(--c-white)',
      border: `1.5px solid ${AI.dimBorder}`,
      borderRadius: '20px', overflow: 'hidden',
      boxShadow: AI.glow,
      marginBottom: '2rem',
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(16px)',
      transition: 'opacity 0.6s 0.5s, transform 0.6s 0.5s cubic-bezier(0.4,0,0.2,1)',
    }}>
      <div style={{ height: '4px', background: AI.gradient }} />
      <div style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
        <div className="li-profile-inner">
          {/* Left — identity */}
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '1.25rem',
          }}>
            {/* Avatar + name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '50%', flexShrink: 0,
                background: AI.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: AI.glowStrong,
              }}>
                <span style={{ ...GEIST, fontWeight: 700, color: '#fff', fontSize: '1.25rem' }}>R</span>
              </div>
              <div>
                <h2 style={{
                  ...GEIST, fontWeight: 700, color: 'var(--c-text)',
                  fontSize: '1.25rem', letterSpacing: '-0.02em', marginBottom: '0.375rem',
                }}>
                  Rahul Sharma
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{
                    ...LABEL, fontSize: '0.5rem',
                    color: AI.blue, background: AI.dimBg,
                    border: `1px solid ${AI.dimBorder}`,
                    borderRadius: '999px', padding: '0.25rem 0.75rem',
                  }}>
                    High Intent Buyer
                  </span>
                  <span style={{
                    ...LABEL, fontSize: '0.5rem',
                    color: AI.greenText, background: AI.greenBg,
                    border: `1px solid ${AI.greenBorder}`,
                    borderRadius: '999px', padding: '0.25rem 0.75rem',
                  }}>
                    Priority Lead
                  </span>
                </div>
              </div>
            </div>

            {/* Details grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {DETAILS.map((d, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.5rem 0.75rem',
                  background: i % 2 === 0 ? 'var(--c-surface)' : 'transparent',
                  borderRadius: '8px',
                }}>
                  <span style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)' }}>{d.label}</span>
                  <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)', fontWeight: 500 }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — score + confidence */}
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: '1.5rem',
            padding: '1.5rem',
            background: AI.softBg,
            borderRadius: '14px',
            border: `1px solid ${AI.dimBorder}`,
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)', marginBottom: '1rem' }}>
                Lead Score
              </p>
              <ScoreRing score={89} animate={show} />
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {[
                { label: 'AI Confidence',    value: 'Very High', color: AI.blue    },
                { label: 'Buyer Priority',   value: 'P1 — Hot',  color: AI.greenText },
                { label: 'Conversion Odds',  value: '78%',       color: AI.purple  },
              ].map(item => (
                <div key={item.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.5rem 0.75rem',
                  background: 'var(--c-white)',
                  borderRadius: '8px',
                  border: '1px solid var(--c-border-subtle)',
                }}>
                  <span style={{ ...LABEL, fontSize: '0.475rem', color: 'var(--c-text-3)' }}>{item.label}</span>
                  <span style={{ ...GEIST, fontWeight: 600, fontSize: '0.8125rem', color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Buyer Preferences Card ─────────────────────────────────────────────────────

const PREFS = [
  'Interested in pre-launch inventory',
  'Prefers Whitefield location',
  'Looking for 3BHK apartment',
  'Interested in flexible payment plans',
  'Asked about possession timeline',
  'Motivated by early booking price',
]

function BuyerPreferencesCard({ show }: { show: boolean }) {
  return (
    <div style={{
      background: 'var(--c-white)',
      border: '1px solid var(--c-border-subtle)',
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
    }}>
      <div style={{ height: '3px', background: AI.gradient }} />
      <div style={{ padding: '1.375rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.125rem' }}>
          <Brain size={14} style={{ color: AI.blue }} />
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>Buyer Preferences</p>
          <span style={{
            marginLeft: 'auto', ...LABEL, fontSize: '0.45rem',
            color: AI.dimText, background: AI.dimBg,
            border: `1px solid ${AI.dimBorder}`,
            borderRadius: '999px', padding: '0.175rem 0.45rem',
          }}>
            AI Detected
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {PREFS.map((pref, i) => (
            <span key={i} style={{
              ...GEIST, fontSize: '0.8125rem',
              color: 'var(--c-text)',
              background: AI.dimBg,
              border: `1px solid ${AI.dimBorder}`,
              borderRadius: '999px',
              padding: '0.4rem 0.875rem',
              opacity: show ? 1 : 0,
              transform: show ? 'none' : 'translateY(6px)',
              transition: `opacity 0.35s ${0.1 + i * 0.07}s, transform 0.35s ${0.1 + i * 0.07}s`,
            }}>
              {pref}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Conversation Timeline ──────────────────────────────────────────────────────

const TIMELINE = [
  { time: '10:02 AM', text: 'Buyer asked about pricing and availability', icon: MessageSquare, color: AI.blue,   bg: AI.dimBg,                      border: AI.dimBorder },
  { time: '10:04 AM', text: 'AI detected strong purchase intent',         icon: TrendingUp,   color: AI.greenText, bg: AI.greenBg,                 border: AI.greenBorder },
  { time: '10:05 AM', text: 'Buyer requested site visit information',      icon: Calendar,     color: AI.purple, bg: 'oklch(0.49 0.21 290 / 0.10)', border: 'oklch(0.49 0.21 290 / 0.25)' },
  { time: '10:06 AM', text: 'AI scheduled tentative visit — Sat 3 PM',   icon: Check,        color: AI.greenText, bg: AI.greenBg,                 border: AI.greenBorder },
]

function ConversationTimeline({ show }: { show: boolean }) {
  return (
    <div style={{
      background: 'var(--c-white)',
      border: '1px solid var(--c-border-subtle)',
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
    }}>
      <div style={{ padding: '1.375rem 1.375rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <Clock size={14} style={{ color: AI.purple }} />
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>Conversation Timeline</p>
        </div>
      </div>
      <div style={{ padding: '0 1.375rem 1.375rem', display: 'flex', flexDirection: 'column', gap: '0' }}>
        {TIMELINE.map((item, i) => {
          const Icon = item.icon
          return (
            <div key={i} style={{
              display: 'flex', gap: '0.875rem',
              opacity: show ? 1 : 0,
              transform: show ? 'none' : 'translateX(-8px)',
              transition: `opacity 0.4s ${0.15 + i * 0.1}s, transform 0.4s ${0.15 + i * 0.1}s cubic-bezier(0.4,0,0.2,1)`,
            }}>
              {/* Timeline line + dot */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '32px', flexShrink: 0 }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: item.bg, border: `1px solid ${item.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon size={13} style={{ color: item.color }} />
                </div>
                {i < TIMELINE.length - 1 && (
                  <div style={{ width: '1px', flex: 1, background: 'var(--c-border-subtle)', margin: '4px 0' }} />
                )}
              </div>
              {/* Content */}
              <div style={{ flex: 1, paddingBottom: i < TIMELINE.length - 1 ? '1rem' : 0 }}>
                <p style={{ ...LABEL, fontSize: '0.45rem', color: 'var(--c-text-3)', marginBottom: '0.25rem' }}>{item.time}</p>
                <p style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)', lineHeight: 1.5 }}>{item.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Sentiment & Intent Card ────────────────────────────────────────────────────

function IntentBar({ label, value, width, color, delay }: {
  label: string; value: string; width: number; color: string; delay: string
}) {
  const [animated, setAnimated] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setAnimated(true), 400)
    return () => clearTimeout(id)
  }, [])

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
        <span style={{ ...LABEL, fontSize: '0.475rem', color: 'var(--c-text-3)' }}>{label}</span>
        <span style={{ ...GEIST, fontWeight: 600, fontSize: '0.8125rem', color }}>{value}</span>
      </div>
      <div style={{
        height: '5px', borderRadius: '999px',
        background: 'var(--c-border-subtle)', overflow: 'hidden',
      }}>
        <div style={{
          height: '100%', borderRadius: '999px',
          background: color,
          width: animated ? `${width}%` : '0%',
          transition: `width 1s ${delay} cubic-bezier(0.4,0,0.2,1)`,
        }} />
      </div>
    </div>
  )
}

function SentimentCard() {
  return (
    <div style={{
      background: 'var(--c-white)',
      border: '1px solid var(--c-border-subtle)',
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
    }}>
      <div style={{ padding: '1.375rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <Activity size={14} style={{ color: AI.cyan }} />
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>Sentiment & Intent Analysis</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <IntentBar label="Purchase Intent"    value="High"           width={88} color={AI.blue}    delay="0s"    />
          <IntentBar label="Engagement Level"   value="Very Engaged"   width={94} color={AI.purple}  delay="0.12s" />
          <IntentBar label="Buyer Confidence"   value="Increasing"     width={76} color={AI.cyan}    delay="0.24s" />
          <IntentBar label="Decision Readiness" value="Medium–High"    width={68} color={AI.greenText} delay="0.36s" />
        </div>
      </div>
    </div>
  )
}

// ─── CRM Sync Status ────────────────────────────────────────────────────────────

const CRM_ACTIONS = [
  { text: 'Lead created automatically',   done: true  },
  { text: 'Buyer preferences saved',      done: true  },
  { text: 'Site visit scheduled',         done: true  },
  { text: 'Follow-up task assigned',      done: true  },
  { text: 'Conversation summary synced',  done: true  },
]

function CRMSyncCard({ show }: { show: boolean }) {
  const [synced, setSynced] = useState(0)
  useEffect(() => {
    if (!show) return
    CRM_ACTIONS.forEach((_, i) => {
      setTimeout(() => setSynced(s => Math.max(s, i + 1)), 300 + i * 450)
    })
  }, [show])

  return (
    <div style={{
      background: 'var(--c-white)',
      border: `1.5px solid ${AI.dimBorder}`,
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: AI.glow,
    }}>
      <div style={{ height: '3px', background: AI.gradient }} />
      <div style={{ padding: '1.375rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.125rem' }}>
          <Database size={14} style={{ color: AI.blue }} />
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>CRM Sync Status</p>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: AI.green, animation: 'pulse 1.8s ease-in-out infinite',
            }} />
            <span style={{ ...LABEL, fontSize: '0.45rem', color: AI.greenText }}>Live Sync</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {CRM_ACTIONS.map((action, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.625rem 0.875rem',
              background: i < synced ? AI.greenBg : 'var(--c-surface)',
              border: `1px solid ${i < synced ? AI.greenBorder : 'var(--c-border-subtle)'}`,
              borderRadius: '9px',
              transition: 'background 0.4s, border-color 0.4s',
              animation: i < synced ? 'li-slide-in 0.4s cubic-bezier(0.4,0,0.2,1)' : 'none',
            }}>
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                background: i < synced ? AI.greenBg : 'var(--c-border-subtle)',
                border: `1px solid ${i < synced ? AI.greenBorder : 'var(--c-border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.4s, border-color 0.4s',
              }}>
                {i < synced
                  ? <Check size={10} style={{ color: AI.greenText }} />
                  : <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--c-border)' }} />
                }
              </div>
              <span style={{ ...GEIST, fontSize: '0.875rem', color: i < synced ? 'var(--c-text)' : 'var(--c-text-3)' }}>
                {action.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── AI Recommendations ─────────────────────────────────────────────────────────

const RECS = [
  { icon: FileText,  text: 'Send pricing brochure immediately',              priority: 'Urgent',  pColor: 'oklch(0.55 0.22 25)', pBg: 'oklch(0.55 0.22 25 / 0.10)', pBorder: 'oklch(0.55 0.22 25 / 0.25)' },
  { icon: Users,     text: 'Assign senior sales executive',                  priority: 'High',    pColor: AI.blue,   pBg: AI.dimBg,   pBorder: AI.dimBorder },
  { icon: Clock,     text: 'Follow up within 24 hours',                      priority: 'High',    pColor: AI.blue,   pBg: AI.dimBg,   pBorder: AI.dimBorder },
  { icon: BarChart2, text: 'Share flexible financing options',                priority: 'Medium',  pColor: AI.purple, pBg: 'oklch(0.49 0.21 290 / 0.10)', pBorder: 'oklch(0.49 0.21 290 / 0.25)' },
  { icon: Star,      text: 'Prioritize for weekend conversion campaign',      priority: 'Medium',  pColor: AI.purple, pBg: 'oklch(0.49 0.21 290 / 0.10)', pBorder: 'oklch(0.49 0.21 290 / 0.25)' },
]

function AIRecommendationsCard({ show }: { show: boolean }) {
  return (
    <div style={{
      background: 'var(--c-white)',
      border: '1px solid var(--c-border-subtle)',
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
    }}>
      <div style={{ padding: '1.375rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.125rem' }}>
          <Sparkles size={14} style={{ color: AI.purple }} />
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>Recommended Next Actions</p>
          <span style={{
            marginLeft: 'auto', ...LABEL, fontSize: '0.45rem',
            color: AI.dimText, background: AI.dimBg,
            border: `1px solid ${AI.dimBorder}`,
            borderRadius: '999px', padding: '0.175rem 0.45rem',
          }}>
            AI Generated
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {RECS.map((rec, i) => {
            const Icon = rec.icon
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.75rem 0.875rem',
                background: 'var(--c-surface)',
                border: '1px solid var(--c-border-subtle)',
                borderRadius: '10px',
                opacity: show ? 1 : 0,
                transform: show ? 'none' : 'translateY(8px)',
                transition: `opacity 0.35s ${0.1 + i * 0.09}s, transform 0.35s ${0.1 + i * 0.09}s`,
                cursor: 'default',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = AI.dimBg
                el.style.borderColor = AI.dimBorder
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = 'var(--c-surface)'
                el.style.borderColor = 'var(--c-border-subtle)'
              }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '9px',
                  background: AI.dimBg, border: `1px solid ${AI.dimBorder}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon size={13} style={{ color: AI.blue }} />
                </div>
                <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)', flex: 1 }}>{rec.text}</span>
                <span style={{
                  ...LABEL, fontSize: '0.45rem',
                  color: rec.pColor, background: rec.pBg,
                  border: `1px solid ${rec.pBorder}`,
                  borderRadius: '999px', padding: '0.2rem 0.5rem', flexShrink: 0,
                }}>
                  {rec.priority}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ─── Follow-Up Automation Card ──────────────────────────────────────────────────

function FollowUpCard() {
  const ROWS = [
    { label: 'Upcoming Follow-Up',  value: 'Friday • 11:00 AM'       },
    { label: 'Reminder Type',       value: 'Site Visit Confirmation'  },
    { label: 'Assigned To',         value: 'Sales Team – Whitefield'  },
    { label: 'Automation Status',   value: 'Active'                   },
  ]

  return (
    <div style={{
      background: 'var(--c-white)',
      border: '1px solid var(--c-border-subtle)',
      borderRadius: '16px', overflow: 'hidden',
      boxShadow: '0 1px 6px oklch(0 0 0 / 0.05)',
    }}>
      <div style={{ padding: '1.375rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.125rem' }}>
          <RefreshCw size={14} style={{ color: AI.cyan }} />
          <p style={{ ...LABEL, color: 'var(--c-text-3)', fontSize: '0.5rem' }}>Follow-Up Automation</p>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: AI.green, animation: 'pulse 1.8s ease-in-out infinite',
            }} />
            <span style={{ ...LABEL, fontSize: '0.45rem', color: AI.greenText }}>Active</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {ROWS.map((row, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.5625rem 0.75rem',
              background: i % 2 === 0 ? 'var(--c-surface)' : 'transparent',
              borderRadius: '8px',
            }}>
              <span style={{ ...LABEL, fontSize: '0.475rem', color: 'var(--c-text-3)' }}>{row.label}</span>
              <span style={{
                ...GEIST, fontWeight: 500, fontSize: '0.875rem',
                color: row.label === 'Automation Status' ? AI.greenText : 'var(--c-text)',
              }}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Call Summary Section ───────────────────────────────────────────────────────

function CallSummarySection({ show }: { show: boolean }) {
  const TAGS = [
    '3BHK', 'Whitefield', 'Pre-launch', 'Budget: ₹2Cr', 'Site Visit Booked', 'High Intent',
  ]

  return (
    <div style={{
      background: 'var(--c-white)',
      border: `1.5px solid ${AI.dimBorder}`,
      borderRadius: '18px', overflow: 'hidden',
      boxShadow: AI.glow,
      marginBottom: '2rem',
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(16px)',
      transition: 'opacity 0.6s 0.8s, transform 0.6s 0.8s cubic-bezier(0.4,0,0.2,1)',
    }}>
      <div style={{ height: '3px', background: AI.gradient }} />
      <div style={{ padding: 'clamp(1.5rem, 3vw, 2rem)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <BarChart2 size={16} style={{ color: AI.blue }} />
          <h3 style={{ ...GEIST, fontWeight: 600, color: 'var(--c-text)', fontSize: '1.0625rem', letterSpacing: '-0.015em' }}>
            AI Call Summary
          </h3>
          <span style={{
            marginLeft: 'auto', ...LABEL, fontSize: '0.45rem',
            color: AI.dimText, background: AI.dimBg,
            border: `1px solid ${AI.dimBorder}`,
            borderRadius: '999px', padding: '0.2rem 0.5rem',
          }}>
            Auto-generated
          </span>
        </div>

        <p style={{
          ...GEIST, color: 'var(--c-text)', fontSize: '0.9375rem', lineHeight: 1.75,
          marginBottom: '1.25rem',
          padding: '1.125rem',
          background: AI.softBg,
          border: `1px solid ${AI.dimBorder}`,
          borderRadius: '12px',
        }}>
          "The buyer is actively searching for a 3BHK apartment in Whitefield within a ₹2 Cr budget. The conversation indicated strong interest in pre-launch pricing and flexible payment plans. A site visit was tentatively scheduled for Saturday afternoon."
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {TAGS.map((tag, i) => (
            <span key={i} style={{
              ...GEIST, fontSize: '0.8125rem',
              color: AI.dimText, background: AI.dimBg,
              border: `1px solid ${AI.dimBorder}`,
              borderRadius: '999px', padding: '0.3rem 0.75rem',
            }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          {[
            { label: 'Sentiment',        value: 'Positive',  color: AI.greenText },
            { label: 'Intent Level',     value: 'High',      color: AI.blue      },
            { label: 'Follow-up',        value: 'Scheduled', color: AI.purple    },
          ].map(m => (
            <div key={m.label} style={{
              padding: '0.75rem', textAlign: 'center',
              background: AI.dimBg, border: `1px solid ${AI.dimBorder}`,
              borderRadius: '10px',
            }}>
              <p style={{ ...LABEL, fontSize: '0.45rem', color: 'var(--c-text-3)', marginBottom: '0.3rem' }}>{m.label}</p>
              <p style={{ ...GEIST, fontWeight: 600, fontSize: '0.875rem', color: m.color }}>{m.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Performance Impact Section ─────────────────────────────────────────────────

function PerformanceSection({ show }: { show: boolean }) {
  const respTime  = useCounter(92, 1200, 300, show)
  const leadTime  = useCounter(5,  900,  450, show)
  const followUp  = useCounter(70, 1100, 600, show)
  const efficiency = useCounter(48, 1300, 750, show)

  const stats = [
    { value: `${respTime}%`,  label: 'Response Time Reduced',      color: AI.blue,    bg: AI.dimBg,                      border: AI.dimBorder },
    { value: `< ${leadTime}m`, label: 'Lead Qualification Time',   color: AI.purple,  bg: 'oklch(0.49 0.21 290 / 0.10)', border: 'oklch(0.49 0.21 290 / 0.25)' },
    { value: `${followUp}%`, label: 'Manual Follow-Up Reduction',  color: AI.cyan,    bg: 'oklch(0.62 0.16 200 / 0.10)', border: 'oklch(0.62 0.16 200 / 0.22)' },
    { value: `+${efficiency}%`, label: 'Sales Team Efficiency',    color: AI.greenText, bg: AI.greenBg,                  border: AI.greenBorder },
  ]

  return (
    <div style={{
      marginBottom: '2rem',
      opacity: show ? 1 : 0,
      transition: 'opacity 0.5s 1.0s',
    }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <p style={{ ...LABEL, color: 'var(--c-text-3)', marginBottom: '0.375rem' }}>Performance Impact</p>
        <h2 style={{
          ...GEIST, fontWeight: 600, color: 'var(--c-text)',
          fontSize: 'clamp(1.25rem, 2.5vw, 1.625rem)', letterSpacing: '-0.025em',
        }}>
          Business value{' '}
          <span style={{ ...EDITORIAL, color: AI.blue }}>generated automatically</span>
        </h2>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1px',
        background: 'var(--c-border)',
        border: '1px solid var(--c-border)',
        borderRadius: '16px',
        overflow: 'hidden',
      }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: 'var(--c-white)',
            padding: '1.75rem 1.25rem',
            textAlign: 'center',
            cursor: 'default',
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.background = s.bg)}
          onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.background = 'var(--c-white)')}
          >
            <p style={{
              ...GEIST, fontWeight: 700,
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              color: s.color, letterSpacing: '-0.03em', marginBottom: '0.375rem',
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
      padding: '0.875rem clamp(1.25rem, 4vw, 3rem)',
      opacity: show ? 1 : 0, transition: 'opacity 0.5s 1.5s',
    }}>
      <div style={{
        maxWidth: '80rem', marginInline: 'auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: AI.green,
            animation: 'pulse 1.8s ease-in-out infinite', flexShrink: 0,
            boxShadow: '0 0 8px oklch(0.65 0.20 145 / 0.5)',
          }} />
          <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text-2)' }}>
            Lead qualified and CRM updated — AI handled everything automatically.
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/demo/live-call" style={{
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

          <Link href="/demo/live-call" style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--c-white)', color: 'var(--c-text)',
            fontSize: '0.6875rem', fontWeight: 500,
            textTransform: 'uppercase', letterSpacing: '0.08em',
            padding: '0.75rem 1.25rem', borderRadius: '999px',
            border: '1px solid var(--c-border)',
            transition: 'border-color 0.15s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--c-text-3)')}
          onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--c-border)')}>
            <PhoneCall size={13} /> Replay Voice Demo
          </Link>

          <button style={{
            ...GEIST, display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: AI.gradient, color: '#fff',
            fontSize: '0.6875rem', fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.08em',
            padding: '0.875rem 1.875rem', borderRadius: '999px',
            border: 'none', cursor: 'pointer',
            boxShadow: AI.glowStrong, transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.opacity = '0.9')}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.opacity = '1')}>
            View AI Analytics Dashboard <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Page ───────────────────────────────────────────────────────────────────────

export default function LeadIntelligencePage() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <style>{`
        @keyframes li-float {
          0%, 100% { transform: translateY(0) translateX(0); }
          33%       { transform: translateY(-9px) translateX(4px); }
          66%       { transform: translateY(5px) translateX(-4px); }
        }
        @keyframes li-ring {
          0%   { transform: scale(1);    opacity: 0.6; }
          100% { transform: scale(1.85); opacity: 0;   }
        }
        @keyframes li-success-pulse {
          0%, 100% { box-shadow: 0 0 40px oklch(0.65 0.20 145 / 0.55); }
          50%       { box-shadow: 0 0 64px oklch(0.65 0.20 145 / 0.85); }
        }
        @keyframes li-slide-in {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes rr-step-pulse {
          0%, 100% { box-shadow: 0 0 0 0 oklch(0.54 0.19 264 / 0.55); }
          50%       { box-shadow: 0 0 0 5px oklch(0.54 0.19 264 / 0);  }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.35; }
        }
        .li-dashboard {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          align-items: start;
          margin-bottom: 2rem;
        }
        @media (max-width: 900px) {
          .li-dashboard { grid-template-columns: 1fr; }
        }
        .li-profile-inner {
          display: grid;
          grid-template-columns: 1fr 220px;
          gap: 1.5rem;
        }
        @media (max-width: 700px) {
          .li-profile-inner { grid-template-columns: 1fr; }
        }
        .li-perf-grid {
          grid-template-columns: repeat(4, 1fr);
        }
        @media (max-width: 680px) {
          .li-perf-grid { grid-template-columns: repeat(2, 1fr); }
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
          paddingTop: '2rem', paddingBottom: '8rem',
          opacity: show ? 1 : 0,
          transform: show ? 'none' : 'translateY(12px)',
          transition: 'opacity 0.55s, transform 0.55s cubic-bezier(0.4,0,0.2,1)',
        }}>

          {/* 1. Success hero */}
          <SuccessHero show={show} />

          {/* 2. Lead profile */}
          <LeadProfileCard show={show} />

          {/* 3. Two-column dashboard */}
          <div className="li-dashboard">
            {/* Left — Buyer intelligence */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{
                opacity: show ? 1 : 0,
                transform: show ? 'none' : 'translateY(12px)',
                transition: 'opacity 0.5s 0.65s, transform 0.5s 0.65s cubic-bezier(0.4,0,0.2,1)',
              }}>
                <p style={{ ...LABEL, color: 'var(--c-text-3)', marginBottom: '1rem' }}>
                  Buyer & Conversation Intelligence
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <BuyerPreferencesCard show={show} />
                  <ConversationTimeline show={show} />
                  <SentimentCard />
                </div>
              </div>
            </div>

            {/* Right — CRM & Sales intelligence */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{
                opacity: show ? 1 : 0,
                transform: show ? 'none' : 'translateY(12px)',
                transition: 'opacity 0.5s 0.75s, transform 0.5s 0.75s cubic-bezier(0.4,0,0.2,1)',
              }}>
                <p style={{ ...LABEL, color: 'var(--c-text-3)', marginBottom: '1rem' }}>
                  CRM Activity & AI Recommendations
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <CRMSyncCard show={show} />
                  <AIRecommendationsCard show={show} />
                  <FollowUpCard />
                </div>
              </div>
            </div>
          </div>

          {/* 4. Call summary */}
          <CallSummarySection show={show} />

          {/* 5. Performance impact */}
          <PerformanceSection show={show} />
        </main>

        <StickyBar show={show} />
      </div>
    </>
  )
}
