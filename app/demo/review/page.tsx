'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Zap, HelpCircle, X, Check, ArrowRight, ArrowLeft,
  Building2, DollarSign, Star, MapPin, Home,
  MessageSquare, Brain, BarChart2, Pencil, Sparkles,
  Shield, TrendingUp, Users, Clock,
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
  gradientR:   'linear-gradient(135deg, oklch(0.49 0.21 290) 0%, oklch(0.54 0.19 264) 100%)',
  dimBg:       'oklch(0.54 0.19 264 / 0.08)',
  dimBorder:   'oklch(0.54 0.19 264 / 0.22)',
  dimText:     'oklch(0.54 0.19 264)',
  softBg:      'oklch(0.975 0.018 264)',
  glow:        '0 0 24px oklch(0.54 0.19 264 / 0.22)',
  glowStrong:  '0 0 48px oklch(0.54 0.19 264 / 0.45)',
  greenBg:     'oklch(0.62 0.17 145 / 0.10)',
  greenBorder: 'oklch(0.62 0.17 145 / 0.28)',
  greenText:   'oklch(0.42 0.14 145)',
}

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Introduction' },
  { id: 2, label: 'Upload Knowledge Base' },
  { id: 3, label: 'AI Processing' },
  { id: 4, label: 'AI Review' },
  { id: 5, label: 'AI Ready' },
]

const ACTIVE_STEP = 4

// ─── Nav ──────────────────────────────────────────────────────────────────────

function DemoNav() {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'oklch(0.07 0 0 / 0.92)',
        borderBottom: '1px solid oklch(0.22 0 0 / 0.70)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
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
              boxShadow: AI.glow,
            }}
          >
            <Zap size={13} style={{ color: '#fff' }} />
          </div>
          <span
            style={{
              ...GEIST,
              fontWeight: 700,
              color: 'oklch(0.97 0 0)',
              fontSize: '1.0625rem',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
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

function NavBtn({
  icon, label, href = '#', bordered = false,
}: {
  icon: React.ReactNode; label: string; href?: string; bordered?: boolean
}) {
  return (
    <a
      href={href}
      style={{
        ...GEIST,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.375rem',
        color: 'oklch(0.55 0 0)',
        fontSize: '0.8125rem',
        padding: '0.5rem 0.875rem',
        borderRadius: '999px',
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

// ─── Progress bar ─────────────────────────────────────────────────────────────

function ProgressBar() {
  return (
    <div
      style={{
        backgroundColor: 'var(--c-white)',
        borderBottom: '1px solid var(--c-border)',
        padding: '0 clamp(1.25rem, 4vw, 3rem)',
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
          marginInline: 'auto',
          height: '3.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0',
        }}
      >
        {STEPS.map((step, i) => {
          const done   = step.id < ACTIVE_STEP
          const active = step.id === ACTIVE_STEP
          const future = step.id > ACTIVE_STEP
          return (
            <div
              key={step.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                flex: i < STEPS.length - 1 ? '1' : 'none',
                minWidth: 0,
              }}
            >
              {/* Step pill */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: done   ? AI.gradient
                              : active ? AI.gradient
                              : 'none',
                    border: future ? '1.5px solid var(--c-border)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: active ? AI.glow : 'none',
                    transition: 'box-shadow 0.3s',
                  }}
                >
                  {done   && <Check size={11} style={{ color: '#fff' }} />}
                  {active && <span style={{ ...GEIST, fontSize: '0.625rem', fontWeight: 700, color: '#fff' }}>{step.id}</span>}
                  {future && <span style={{ ...GEIST, fontSize: '0.625rem', fontWeight: 500, color: 'var(--c-text-3)' }}>{step.id}</span>}
                </div>
                <span
                  className="step-label"
                  style={{
                    ...GEIST,
                    fontSize: '0.75rem',
                    fontWeight: active ? 600 : 400,
                    color: done   ? AI.dimText
                         : active ? AI.blue
                         : 'var(--c-text-3)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step.label}
                </span>
              </div>
              {/* Connector */}
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: '1px',
                    background: done ? AI.gradient : 'var(--c-border)',
                    marginInline: '0.625rem',
                    transition: 'background 0.4s',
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

// ─── Animated checkmark ───────────────────────────────────────────────────────

function SuccessCheckmark({ animate }: { animate: boolean }) {
  return (
    <div style={{ position: 'relative', width: '96px', height: '96px' }}>
      {/* Glow layers */}
      <div
        style={{
          position: 'absolute',
          inset: '-20px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, oklch(0.54 0.19 264 / 0.18) 0%, transparent 70%)',
          animation: animate ? 'rr-pulse-slow 3s ease-in-out infinite' : 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: '-8px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, oklch(0.49 0.21 290 / 0.12) 0%, transparent 70%)',
          animation: animate ? 'rr-pulse-slow 3s ease-in-out infinite 0.6s' : 'none',
        }}
      />
      {/* Ring */}
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none" style={{ display: 'block' }}>
        <circle
          cx="48" cy="48" r="44"
          stroke="url(#ck-grad)"
          strokeWidth="2"
          strokeDasharray={`${2 * Math.PI * 44}`}
          strokeDashoffset={animate ? 0 : 2 * Math.PI * 44}
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />
        <defs>
          <linearGradient id="ck-grad" x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
            <stop stopColor="oklch(0.54 0.19 264)" />
            <stop offset="1" stopColor="oklch(0.49 0.21 290)" />
          </linearGradient>
        </defs>
        {/* Check path */}
        <path
          d="M28 48 L43 62 L68 36"
          stroke="url(#ck-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="56"
          strokeDashoffset={animate ? 0 : 56}
          style={{ transition: 'stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.6s' }}
        />
      </svg>
      {/* Inner fill */}
      <div
        style={{
          position: 'absolute',
          inset: '8px',
          borderRadius: '50%',
          background: AI.dimBg,
          opacity: animate ? 1 : 0,
          transition: 'opacity 0.4s 0.4s',
        }}
      />
    </div>
  )
}

// ─── Success hero ─────────────────────────────────────────────────────────────

function SuccessHero({ animate }: { animate: boolean }) {
  const [count, setCount] = useState(72)

  useEffect(() => {
    if (!animate) return
    const start = Date.now()
    const target = 96
    const from = 72
    const dur = 1200

    const raf = () => {
      const t = Math.min((Date.now() - start) / dur, 1)
      const ease = 1 - Math.pow(1 - t, 4)
      setCount(Math.round(from + (target - from) * ease))
      if (t < 1) requestAnimationFrame(raf)
    }
    const id = setTimeout(() => requestAnimationFrame(raf), 700)
    return () => clearTimeout(id)
  }, [animate])

  return (
    <div
      style={{
        textAlign: 'center',
        padding: '4rem 1rem 3rem',
        opacity: animate ? 1 : 0,
        transform: animate ? 'none' : 'translateY(16px)',
        transition: 'opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      {/* Checkmark */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
        <SuccessCheckmark animate={animate} />
      </div>

      {/* Headline */}
      <h1
        style={{
          ...GEIST,
          fontWeight: 600,
          color: 'var(--c-text)',
          fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          marginBottom: '0.875rem',
        }}
      >
        Your AI Knowledge Base{' '}
        <span style={{ ...EDITORIAL, color: AI.blue }}>Is Ready</span>
      </h1>

      <p
        style={{
          ...GEIST,
          color: 'var(--c-text-2)',
          fontSize: '1.0625rem',
          lineHeight: 1.7,
          maxWidth: '34rem',
          margin: '0 auto 1.75rem',
        }}
      >
        We analyzed your project files, CRM data, and sales information successfully.
      </p>

      {/* Confidence badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: AI.dimBg,
          border: `1px solid ${AI.dimBorder}`,
          borderRadius: '999px',
          padding: '0.5rem 1.25rem',
          opacity: animate ? 1 : 0,
          transform: animate ? 'none' : 'scale(0.94)',
          transition: 'opacity 0.5s 0.9s, transform 0.5s 0.9s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <div
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: AI.gradient,
            flexShrink: 0,
            animation: 'pulse 2s ease-in-out infinite',
          }}
        />
        <span style={{ ...LABEL, color: AI.dimText, fontSize: '0.625rem' }}>
          AI Confidence Score: {count}% Accurate
        </span>
      </div>

      {/* Quick stats row */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          justifyContent: 'center',
          marginTop: '2rem',
          opacity: animate ? 1 : 0,
          transition: 'opacity 0.5s 1.1s',
        }}
      >
        {[
          { val: '3',   unit: 'files',     label: 'Analyzed' },
          { val: '847', unit: 'data points', label: 'Extracted' },
          { val: '24',  unit: 'FAQs',       label: 'Identified' },
          { val: '6',   unit: 'workflows',  label: 'Mapped' },
        ].map(s => (
          <div
            key={s.label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '0.875rem 1.5rem',
              background: 'var(--c-white)',
              border: '1px solid var(--c-border-subtle)',
              borderRadius: '12px',
              minWidth: '96px',
            }}
          >
            <span style={{ ...GEIST, fontWeight: 700, fontSize: '1.375rem', color: 'var(--c-text)', letterSpacing: '-0.02em' }}>
              {s.val}
            </span>
            <span style={{ ...GEIST, fontSize: '0.6875rem', color: 'var(--c-text-3)', marginTop: '0.125rem' }}>
              {s.unit}
            </span>
            <span style={{ ...LABEL, fontSize: '0.5625rem', color: AI.dimText, marginTop: '0.25rem' }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Review section header ────────────────────────────────────────────────────

function SectionTitle({ animate }: { animate: boolean }) {
  return (
    <div
      style={{
        marginBottom: '1.75rem',
        opacity: animate ? 1 : 0,
        transform: animate ? 'none' : 'translateY(12px)',
        transition: 'opacity 0.5s 1.3s, transform 0.5s 1.3s',
      }}
    >
      <p style={{ ...LABEL, color: 'var(--c-text-3)', marginBottom: '0.5rem' }}>
        AI Knowledge Review
      </p>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h2
          style={{
            ...GEIST,
            fontWeight: 600,
            color: 'var(--c-text)',
            fontSize: 'clamp(1.25rem, 2.5vw, 1.625rem)',
            letterSpacing: '-0.025em',
          }}
        >
          Here&apos;s What the AI{' '}
          <span style={{ ...EDITORIAL, color: AI.blue, fontStyle: 'italic' }}>Understood</span>
        </h2>
        <span
          style={{
            ...GEIST,
            fontSize: '0.8125rem',
            color: 'var(--c-text-3)',
          }}
        >
          You can edit any field anytime later.
        </span>
      </div>
    </div>
  )
}

// ─── Card shell ───────────────────────────────────────────────────────────────

function ReviewCard({
  icon: Icon,
  iconColor,
  iconBg,
  title,
  badge,
  animate,
  delay,
  onEdit,
  editing,
  children,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>
  iconColor: string
  iconBg: string
  title: string
  badge?: string
  animate: boolean
  delay: string
  onEdit?: () => void
  editing?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      style={{
        background: 'var(--c-white)',
        border: editing ? `1.5px solid ${AI.blue}` : '1px solid var(--c-border-subtle)',
        borderRadius: '16px',
        padding: '1.75rem',
        boxShadow: editing ? AI.glow : '0 1px 6px oklch(0 0 0 / 0.05)',
        opacity: animate ? 1 : 0,
        transform: animate ? 'none' : 'translateY(16px)',
        transition: `opacity 0.5s ${delay}, transform 0.5s ${delay} cubic-bezier(0.4,0,0.2,1), border-color 0.2s, box-shadow 0.2s`,
        marginBottom: '1.25rem',
      }}
    >
      {/* Card header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: iconBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon size={16} style={{ color: iconColor }} />
          </div>
          <div>
            <h3 style={{ ...GEIST, fontWeight: 600, color: 'var(--c-text)', fontSize: '0.9375rem', letterSpacing: '-0.01em' }}>
              {title}
            </h3>
            {badge && (
              <span
                style={{
                  ...LABEL,
                  fontSize: '0.5rem',
                  color: AI.greenText,
                  background: AI.greenBg,
                  border: `1px solid ${AI.greenBorder}`,
                  borderRadius: '999px',
                  padding: '0.125rem 0.5rem',
                  display: 'inline-block',
                  marginTop: '0.25rem',
                }}
              >
                {badge}
              </span>
            )}
          </div>
        </div>

        {onEdit && (
          <button
            onClick={onEdit}
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              fontSize: '0.75rem',
              color: editing ? AI.blue : 'var(--c-text-3)',
              background: editing ? AI.dimBg : 'transparent',
              border: editing ? `1px solid ${AI.dimBorder}` : '1px solid var(--c-border)',
              borderRadius: '999px',
              padding: '0.375rem 0.75rem',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {editing
              ? <><Check size={11} /> Done</>
              : <><Pencil size={11} /> Edit</>
            }
          </button>
        )}
      </div>

      {children}
    </div>
  )
}

// ─── Project overview card ────────────────────────────────────────────────────

function ProjectCard({ animate, delay }: { animate: boolean; delay: string }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('Prestige Heights')
  const [builder, setBuilder] = useState('Prestige Group')
  const [location, setLocation] = useState('Whitefield, Bangalore')
  const [possession, setPossession] = useState('Dec 2028')

  const field = (label: string, value: string, onChange: (v: string) => void) => (
    <div style={{ marginBottom: '1rem' }}>
      <p style={{ ...LABEL, fontSize: '0.5625rem', color: 'var(--c-text-3)', marginBottom: '0.25rem' }}>
        {label}
      </p>
      {editing ? (
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{
            ...GEIST,
            width: '100%',
            fontSize: '0.9375rem',
            color: 'var(--c-text)',
            background: AI.dimBg,
            border: `1px solid ${AI.dimBorder}`,
            borderRadius: '8px',
            padding: '0.5rem 0.75rem',
            outline: 'none',
          }}
        />
      ) : (
        <p style={{ ...GEIST, fontSize: '0.9375rem', color: 'var(--c-text)', fontWeight: 500 }}>
          {value}
        </p>
      )}
    </div>
  )

  return (
    <ReviewCard
      icon={Building2}
      iconColor={AI.blue}
      iconBg={AI.dimBg}
      title="Project Overview"
      badge="Verified by AI"
      animate={animate}
      delay={delay}
      onEdit={() => setEditing(v => !v)}
      editing={editing}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.5rem' }}>
        {field('Project Name',    name,       setName)}
        {field('Builder',         builder,    setBuilder)}
        {field('Location',        location,   setLocation)}
        {field('Possession Date', possession, setPossession)}
      </div>

      <div>
        <p style={{ ...LABEL, fontSize: '0.5625rem', color: 'var(--c-text-3)', marginBottom: '0.5rem' }}>
          Property Types
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
          {['2BHK', '3BHK', '4BHK', 'Penthouse'].map(t => (
            <span
              key={t}
              style={{
                ...GEIST,
                fontSize: '0.8125rem',
                fontWeight: 500,
                color: AI.dimText,
                background: AI.dimBg,
                border: `1px solid ${AI.dimBorder}`,
                borderRadius: '6px',
                padding: '0.25rem 0.625rem',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </ReviewCard>
  )
}

// ─── Pricing card ─────────────────────────────────────────────────────────────

const PRICING_ROWS = [
  { config: '2BHK',     size: '1,200 sq.ft', price: '₹1.2 Cr' },
  { config: '3BHK',     size: '1,850 sq.ft', price: '₹1.8 Cr' },
  { config: '4BHK',     size: '2,600 sq.ft', price: '₹2.6 Cr' },
  { config: 'Penthouse',size: '3,200 sq.ft', price: '₹4.1 Cr' },
]

function PricingCard({ animate, delay }: { animate: boolean; delay: string }) {
  const [editing, setEditing] = useState(false)
  return (
    <ReviewCard
      icon={DollarSign}
      iconColor="oklch(0.52 0.16 145)"
      iconBg="oklch(0.62 0.17 145 / 0.10)"
      title="Pricing & Inventory"
      badge="High Confidence"
      animate={animate}
      delay={delay}
      onEdit={() => setEditing(v => !v)}
      editing={editing}
    >
      {/* Starting price */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.875rem',
          padding: '0.875rem 1rem',
          background: 'oklch(0.62 0.17 145 / 0.07)',
          border: '1px solid oklch(0.62 0.17 145 / 0.20)',
          borderRadius: '10px',
          marginBottom: '1rem',
        }}
      >
        <Star size={14} style={{ color: 'oklch(0.52 0.16 145)', flexShrink: 0 }} />
        <div>
          <p style={{ ...LABEL, fontSize: '0.5rem', color: 'oklch(0.55 0.12 145)' }}>
            Starting From
          </p>
          <p style={{ ...GEIST, fontSize: '1.125rem', fontWeight: 700, color: 'var(--c-text)', letterSpacing: '-0.02em' }}>
            ₹1.2 Cr onwards
          </p>
        </div>
        <div
          style={{
            marginLeft: 'auto',
            ...LABEL,
            fontSize: '0.5rem',
            color: 'oklch(0.52 0.16 145)',
            background: 'oklch(0.62 0.17 145 / 0.12)',
            border: '1px solid oklch(0.62 0.17 145 / 0.25)',
            borderRadius: '999px',
            padding: '0.25rem 0.625rem',
          }}
        >
          Pre-launch pricing available
        </div>
      </div>

      {/* Table */}
      <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--c-border-subtle)' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            padding: '0.5rem 0.875rem',
            background: 'var(--c-surface)',
          }}
        >
          {['Configuration', 'Size', 'Price'].map(h => (
            <span key={h} style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)' }}>{h}</span>
          ))}
        </div>
        {PRICING_ROWS.map((row, i) => (
          <div
            key={row.config}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              padding: '0.625rem 0.875rem',
              borderTop: '1px solid var(--c-border-subtle)',
              background: i % 2 === 0 ? 'var(--c-white)' : 'oklch(0.985 0 0)',
            }}
          >
            <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)', fontWeight: 500 }}>{row.config}</span>
            <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text-2)' }}>{row.size}</span>
            <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)', fontWeight: 600 }}>{row.price}</span>
          </div>
        ))}
      </div>
    </ReviewCard>
  )
}

// ─── Amenities card ───────────────────────────────────────────────────────────

const AMENITIES = [
  'Clubhouse', 'Swimming Pool', 'Smart Security', 'Co-working Lounge',
  'Gymnasium', 'EV Charging', "Kids' Play Area", 'Rooftop Garden',
  'Concierge', 'Yoga Deck', 'Private Theatre', 'Pet Park',
]

function AmenitiesCard({ animate, delay }: { animate: boolean; delay: string }) {
  return (
    <ReviewCard
      icon={Star}
      iconColor="oklch(0.55 0.17 55)"
      iconBg="oklch(0.55 0.17 55 / 0.10)"
      title="Amenities"
      badge="Data synced successfully"
      animate={animate}
      delay={delay}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {AMENITIES.map((a, i) => (
          <span
            key={a}
            style={{
              ...GEIST,
              fontSize: '0.8125rem',
              color: i < 6 ? AI.dimText : 'var(--c-text-2)',
              background: i < 6 ? AI.dimBg : 'var(--c-surface)',
              border: `1px solid ${i < 6 ? AI.dimBorder : 'var(--c-border)'}`,
              borderRadius: '6px',
              padding: '0.3125rem 0.75rem',
              transition: 'background 0.15s, border-color 0.15s',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLSpanElement
              el.style.background = AI.dimBg
              el.style.borderColor = AI.dimBorder
              el.style.color = AI.dimText
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLSpanElement
              el.style.background = i < 6 ? AI.dimBg : 'var(--c-surface)'
              el.style.borderColor = i < 6 ? AI.dimBorder : 'var(--c-border)'
              el.style.color = i < 6 ? AI.dimText : 'var(--c-text-2)'
            }}
          >
            {a}
          </span>
        ))}
      </div>
      <p style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text-3)', marginTop: '1rem' }}>
        Highlighted items were mentioned frequently in uploaded documents.
      </p>
    </ReviewCard>
  )
}

// ─── FAQ insights card ────────────────────────────────────────────────────────

const FAQS = [
  { q: 'What is the possession timeline?',      freq: 'High',   tag: 'Timeline' },
  { q: 'Are there pre-launch offers?',          freq: 'High',   tag: 'Pricing' },
  { q: 'Is metro connectivity available?',      freq: 'Medium', tag: 'Location' },
  { q: 'What are the payment plans?',           freq: 'High',   tag: 'Finance' },
  { q: 'Can I schedule a site visit?',          freq: 'Medium', tag: 'Engagement' },
  { q: 'What is included in the club membership?', freq: 'Low', tag: 'Amenities' },
]

const freqColor = (f: string) =>
  f === 'High'   ? { bg: 'oklch(0.62 0.17 145 / 0.10)', border: 'oklch(0.62 0.17 145 / 0.25)', text: 'oklch(0.42 0.14 145)' } :
  f === 'Medium' ? { bg: AI.dimBg, border: AI.dimBorder, text: AI.dimText } :
                   { bg: 'var(--c-surface)', border: 'var(--c-border)', text: 'var(--c-text-3)' }

function FAQCard({ animate, delay }: { animate: boolean; delay: string }) {
  return (
    <ReviewCard
      icon={MessageSquare}
      iconColor={AI.purple}
      iconBg="oklch(0.49 0.21 290 / 0.10)"
      title="Customer FAQ Insights"
      badge="Ready for conversations"
      animate={animate}
      delay={delay}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        {FAQS.map(faq => {
          const c = freqColor(faq.freq)
          return (
            <div
              key={faq.q}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                padding: '0.75rem 0.875rem',
                background: 'var(--c-surface)',
                border: '1px solid var(--c-border-subtle)',
                borderRadius: '10px',
                transition: 'background 0.15s',
                cursor: 'default',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.background = AI.dimBg)}
              onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.background = 'var(--c-surface)')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', minWidth: 0 }}>
                <Brain size={13} style={{ color: AI.purple, flexShrink: 0 }} />
                <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  &ldquo;{faq.q}&rdquo;
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', flexShrink: 0 }}>
                <span style={{ ...LABEL, fontSize: '0.5rem', color: c.text, background: c.bg, border: `1px solid ${c.border}`, borderRadius: '999px', padding: '0.1875rem 0.5rem' }}>
                  {faq.freq}
                </span>
                <span style={{ ...LABEL, fontSize: '0.5rem', color: 'var(--c-text-3)', background: 'var(--c-white)', border: '1px solid var(--c-border)', borderRadius: '999px', padding: '0.1875rem 0.5rem' }}>
                  {faq.tag}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </ReviewCard>
  )
}

// ─── CRM & Sales Insights card ────────────────────────────────────────────────

const CRM_INSIGHTS = [
  { icon: TrendingUp,    text: 'Lead qualification flow detected',          note: '3 stages identified' },
  { icon: Clock,         text: 'Follow-up cadence identified',              note: '2-day average interval' },
  { icon: Users,         text: 'Customer budget patterns analyzed',         note: '₹80L–₹2.5Cr range' },
  { icon: BarChart2,     text: 'Sales conversation summaries available',    note: '156 calls indexed' },
]

function CRMCard({ animate, delay }: { animate: boolean; delay: string }) {
  return (
    <ReviewCard
      icon={BarChart2}
      iconColor={AI.cyan}
      iconBg="oklch(0.62 0.16 200 / 0.10)"
      title="CRM & Sales Insights"
      badge="Data synced successfully"
      animate={animate}
      delay={delay}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {CRM_INSIGHTS.map(({ icon: Icon, text, note }) => (
          <div
            key={text}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              padding: '0.875rem 1rem',
              background: 'var(--c-surface)',
              border: '1px solid var(--c-border-subtle)',
              borderRadius: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: 'oklch(0.62 0.16 200 / 0.10)',
                  border: '1px solid oklch(0.62 0.16 200 / 0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={13} style={{ color: AI.cyan }} />
              </div>
              <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text)' }}>{text}</span>
            </div>
            <span
              style={{
                ...LABEL,
                fontSize: '0.5rem',
                color: 'oklch(0.55 0.12 200)',
                background: 'oklch(0.62 0.16 200 / 0.08)',
                border: '1px solid oklch(0.62 0.16 200 / 0.20)',
                borderRadius: '999px',
                padding: '0.25rem 0.625rem',
                flexShrink: 0,
                whiteSpace: 'nowrap',
              }}
            >
              {note}
            </span>
          </div>
        ))}
      </div>
    </ReviewCard>
  )
}

// ─── AI Suggestions sidebar ───────────────────────────────────────────────────

const SUGGESTIONS = [
  {
    icon: Home,
    text: 'Upload floor plans for richer AI conversations',
    impact: 'High impact',
    impactColor: 'oklch(0.42 0.14 145)',
    impactBg: 'oklch(0.62 0.17 145 / 0.10)',
  },
  {
    icon: MapPin,
    text: 'Add payment plan documents for better buyer responses',
    impact: 'High impact',
    impactColor: 'oklch(0.42 0.14 145)',
    impactBg: 'oklch(0.62 0.17 145 / 0.10)',
  },
  {
    icon: BarChart2,
    text: 'CRM sync can improve lead qualification accuracy',
    impact: 'Medium impact',
    impactColor: AI.dimText,
    impactBg: AI.dimBg,
  },
  {
    icon: Users,
    text: 'Add site visit availability for instant scheduling',
    impact: 'Medium impact',
    impactColor: AI.dimText,
    impactBg: AI.dimBg,
  },
]

function AISuggestions({ animate }: { animate: boolean }) {
  const [dismissed, setDismissed] = useState<Set<number>>(new Set())

  return (
    <div
      style={{
        background: 'var(--c-white)',
        border: `1px solid ${AI.dimBorder}`,
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: AI.glow,
        position: 'sticky',
        top: '6rem',
        opacity: animate ? 1 : 0,
        transform: animate ? 'none' : 'translateY(16px)',
        transition: 'opacity 0.6s 1.6s, transform 0.6s 1.6s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '1.25rem 1.25rem 1rem',
          borderBottom: `1px solid ${AI.dimBorder}`,
          background: AI.softBg,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <div
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: AI.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: AI.glow,
              flexShrink: 0,
            }}
          >
            <Sparkles size={11} style={{ color: '#fff' }} />
          </div>
          <span style={{ ...GEIST, fontWeight: 600, fontSize: '0.9375rem', color: 'var(--c-text)', letterSpacing: '-0.01em' }}>
            AI Suggestions
          </span>
        </div>
        <p style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text-2)', lineHeight: 1.5 }}>
          Quick wins to improve AI accuracy.
        </p>
      </div>

      {/* Suggestion items */}
      <div style={{ padding: '0.875rem' }}>
        {SUGGESTIONS.map((s, i) => {
          if (dismissed.has(i)) return null
          const Icon = s.icon
          return (
            <div
              key={i}
              style={{
                padding: '0.875rem',
                borderRadius: '10px',
                border: '1px solid var(--c-border-subtle)',
                marginBottom: '0.625rem',
                background: 'var(--c-white)',
                transition: 'background 0.15s, border-color 0.15s',
                position: 'relative',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = AI.dimBg
                el.style.borderColor = AI.dimBorder
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = 'var(--c-white)'
                el.style.borderColor = 'var(--c-border-subtle)'
              }}
            >
              <button
                onClick={() => setDismissed(d => new Set([...d, i]))}
                style={{
                  position: 'absolute',
                  top: '0.625rem',
                  right: '0.625rem',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: 'none',
                  border: '1px solid var(--c-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--c-text-3)',
                  transition: 'background 0.15s, color 0.15s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLButtonElement
                  el.style.background = 'var(--c-surface)'
                  el.style.color = 'var(--c-text)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLButtonElement
                  el.style.background = 'none'
                  el.style.color = 'var(--c-text-3)'
                }}
              >
                <X size={9} />
              </button>

              <div style={{ display: 'flex', gap: '0.625rem', paddingRight: '1.25rem' }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '7px',
                    background: AI.dimBg,
                    border: `1px solid ${AI.dimBorder}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '0.125rem',
                  }}
                >
                  <Icon size={13} style={{ color: AI.blue }} />
                </div>
                <div>
                  <p style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text)', lineHeight: 1.5, marginBottom: '0.375rem' }}>
                    {s.text}
                  </p>
                  <span
                    style={{
                      ...LABEL,
                      fontSize: '0.5rem',
                      color: s.impactColor,
                      background: s.impactBg,
                      border: '1px solid transparent',
                      borderRadius: '999px',
                      padding: '0.1875rem 0.5rem',
                    }}
                  >
                    {s.impact}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
        {dismissed.size === SUGGESTIONS.length && (
          <p style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-text-3)', textAlign: 'center', padding: '0.75rem' }}>
            All suggestions reviewed.
          </p>
        )}
      </div>

      {/* Footer status */}
      <div
        style={{
          padding: '0.875rem 1.25rem',
          borderTop: `1px solid ${AI.dimBorder}`,
          background: AI.softBg,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <Shield size={13} style={{ color: AI.blue, flexShrink: 0 }} />
        <span style={{ ...GEIST, fontSize: '0.75rem', color: 'var(--c-text-2)' }}>
          AI knowledge is encrypted and private.
        </span>
      </div>
    </div>
  )
}

// ─── Sticky bottom bar ────────────────────────────────────────────────────────

function StickyBar({ animate }: { animate: boolean }) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: 'oklch(1 0 0 / 0.94)',
        borderTop: '1px solid var(--c-border)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
        padding: '1rem clamp(1.25rem, 4vw, 3rem)',
        opacity: animate ? 1 : 0,
        transition: 'opacity 0.5s 1.8s',
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
          marginInline: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        {/* Left: status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: AI.gradient,
              animation: 'pulse 2s ease-in-out infinite',
              flexShrink: 0,
            }}
          />
          <span style={{ ...GEIST, fontSize: '0.875rem', color: 'var(--c-text-2)' }}>
            Knowledge base verified — ready to activate.
          </span>
        </div>

        {/* Right: actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link
            href="/demo/processing"
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              color: 'var(--c-text-3)',
              fontSize: '0.8125rem',
              padding: '0.75rem 0.875rem',
              borderRadius: '999px',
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
            }}
          >
            <ArrowLeft size={13} /> Previous Step
          </Link>

          <button
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--c-text)',
              color: 'var(--c-white)',
              fontSize: '0.6875rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '0.75rem 1.25rem',
              borderRadius: '999px',
              border: 'none',
              cursor: 'pointer',
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.opacity = '0.85')}
            onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.opacity = '1')}
          >
            Edit Information
          </button>

          <Link
            href="/demo/ready"
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: AI.gradient,
              color: '#fff',
              fontSize: '0.6875rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '0.875rem 1.75rem',
              borderRadius: '999px',
              boxShadow: AI.glowStrong,
              transition: 'opacity 0.15s, box-shadow 0.2s',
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
            }}
          >
            Launch AI Sales Agent <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  )
}

// ─── Floating particle ────────────────────────────────────────────────────────

function Particles() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', borderRadius: 'inherit' }}>
      {[
        { top: '18%', left: '12%', size: 4, delay: '0s',    dur: '6s'  },
        { top: '62%', left: '6%',  size: 3, delay: '1.5s',  dur: '7s'  },
        { top: '34%', left: '88%', size: 5, delay: '0.8s',  dur: '5.5s'},
        { top: '75%', left: '82%', size: 3, delay: '2.2s',  dur: '8s'  },
        { top: '50%', left: '50%', size: 2, delay: '3s',    dur: '6.5s'},
      ].map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            background: AI.gradient,
            opacity: 0.35,
            animation: `rr-float ${p.dur} ease-in-out infinite ${p.delay}`,
          }}
        />
      ))}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ReviewPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      {/* Keyframes injected once */}
      <style>{`
        @keyframes rr-pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.06); }
        }
        @keyframes rr-float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33%       { transform: translateY(-8px) translateX(3px); }
          66%       { transform: translateY(4px)  translateX(-3px); }
        }
      `}</style>

      <div style={{ minHeight: '100vh', backgroundColor: AI.softBg }}>
        <DemoNav />
        <ProgressBar />

        <main
          style={{
            maxWidth: '80rem',
            marginInline: 'auto',
            paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
            paddingBottom: '7rem',
          }}
        >
          {/* ── Success hero ── */}
          <div
            style={{
              position: 'relative',
              background: 'linear-gradient(160deg, oklch(0.975 0.025 264) 0%, oklch(0.968 0.022 290) 50%, oklch(0.972 0.018 200) 100%)',
              border: `1px solid ${AI.dimBorder}`,
              borderRadius: '20px',
              margin: '2rem 0 2.5rem',
              overflow: 'hidden',
            }}
          >
            <Particles />
            <SuccessHero animate={mounted} />
          </div>

          {/* ── Section title ── */}
          <SectionTitle animate={mounted} />

          {/* ── Two-column layout ── */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 340px',
              gap: '1.5rem',
              alignItems: 'start',
            }}
          >
            {/* Left: cards */}
            <div>
              <ProjectCard  animate={mounted} delay="1.4s" />
              <PricingCard  animate={mounted} delay="1.55s" />
              <AmenitiesCard animate={mounted} delay="1.7s" />
              <FAQCard      animate={mounted} delay="1.85s" />
              <CRMCard      animate={mounted} delay="2.0s" />
            </div>

            {/* Right: suggestions */}
            <AISuggestions animate={mounted} />
          </div>
        </main>

        <StickyBar animate={mounted} />
      </div>
    </>
  )
}
