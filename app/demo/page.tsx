'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Upload, Database, Zap, X, HelpCircle, ArrowRight,
  Check,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────

type OptionType = 'files' | 'crm' | 'sample' | null

// ─── Design tokens (mirrors landing page) ─────────────────────────────────────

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

// ─── Loading Overlay ──────────────────────────────────────────────────────────

function LoadingOverlay({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(false)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(true), 150)
    const t2 = setTimeout(() => setFading(true), 1900)
    const t3 = setTimeout(onDone, 2500)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'var(--c-ink)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      {/* Pulsing ring set */}
      <div
        style={{
          position: 'relative',
          width: '88px',
          height: '88px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '-22px',
            borderRadius: '50%',
            border: '1px solid oklch(1 0 0 / 0.25)',
            animation: 'demo-pulse-ring 2.4s ease-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '-8px',
            borderRadius: '50%',
            backgroundColor: 'oklch(1 0 0 / 0.06)',
            animation: 'demo-pulse-ring 2.4s ease-out infinite 0.6s',
          }}
        />
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: 'var(--c-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1,
            boxShadow: '0 0 36px oklch(1 0 0 / 0.40)',
          }}
        >
          <Zap size={26} style={{ color: 'var(--c-ink)' }} />
        </div>
      </div>

      {/* Status text */}
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <p
          style={{
            ...GEIST,
            color: 'var(--c-ink-text)',
            fontSize: '1.0625rem',
            fontWeight: 500,
            letterSpacing: '-0.01em',
          }}
        >
          Preparing your AI workspace…
        </p>
        <p style={{ ...GEIST, color: 'var(--c-ink-subtle)', fontSize: '0.8125rem' }}>
          This only takes a moment
        </p>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: '200px',
          height: '2px',
          backgroundColor: 'var(--c-ink-border)',
          borderRadius: 'var(--r-full)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: progress ? '100%' : '0%',
            backgroundColor: 'var(--c-accent)',
            borderRadius: 'var(--r-full)',
            transition: 'width 1.6s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 0 8px oklch(1 0 0 / 0.55)',
          }}
        />
      </div>
    </div>
  )
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function NavLink({
  icon,
  label,
  href = '#',
  bordered = false,
}: {
  icon: React.ReactNode
  label: string
  href?: string
  bordered?: boolean
}) {
  return (
    <a
      href={href}
      style={{
        ...GEIST,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.375rem',
        color: 'var(--c-ink-muted)',
        fontSize: '0.8125rem',
        padding: '0.5rem 0.875rem',
        borderRadius: 'var(--r-full)',
        border: bordered ? '1px solid var(--c-ink-border)' : 'none',
        transition: 'color 0.15s, border-color 0.15s',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.color = 'var(--c-ink-text)'
        if (bordered) el.style.borderColor = 'var(--c-ink-subtle)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.color = 'var(--c-ink-muted)'
        if (bordered) el.style.borderColor = 'var(--c-ink-border)'
      }}
    >
      {icon}
      {label}
    </a>
  )
}

function DemoNav() {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'oklch(0.07 0 0 / 0.90)',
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
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--c-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 0 14px oklch(1 0 0 / 0.35)',
            }}
          >
            <Zap size={13} style={{ color: 'var(--c-ink)' }} />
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

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <NavLink icon={<HelpCircle size={14} />} label="Help" />
          <NavLink icon={<X size={13} />} label="Exit Demo" href="/" bordered />
        </div>
      </div>
    </nav>
  )
}

// ─── Option Cards ─────────────────────────────────────────────────────────────

function OptionCard({
  id,
  selected,
  onSelect,
  children,
}: {
  id: OptionType
  selected: boolean
  onSelect: (id: OptionType) => void
  children: React.ReactNode
}) {
  return (
    <div
      onClick={() => onSelect(id)}
      style={{
        backgroundColor: 'var(--c-ink-2)',
        border: selected ? '1.5px solid var(--c-accent)' : '1px solid var(--c-ink-border)',
        borderRadius: 'var(--r-lg)',
        padding: '1.75rem',
        cursor: 'pointer',
        position: 'relative',
        transition: 'border-color 0.18s, background-color 0.18s, box-shadow 0.18s',
        boxShadow: selected ? '0 0 0 4px oklch(1 0 0 / 0.10)' : 'none',
      }}
      onMouseEnter={(e) => {
        if (!selected) {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'oklch(0.35 0 0)'
          el.style.backgroundColor = 'oklch(0.13 0 0)'
        }
      }}
      onMouseLeave={(e) => {
        if (!selected) {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'var(--c-ink-border)'
          el.style.backgroundColor = 'var(--c-ink-2)'
        }
      }}
    >
      {selected && (
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: 'var(--c-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px oklch(1 0 0 / 0.40)',
          }}
        >
          <Check size={11} style={{ color: 'var(--c-ink)' }} />
        </div>
      )}
      {children}
    </div>
  )
}

function CardCTA({
  selected,
  accent,
  icon,
  label,
}: {
  selected: boolean
  accent: { solid: string; dim: string; text: string; textDim: string; border: string }
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      style={{
        ...GEIST,
        width: '100%',
        backgroundColor: selected ? accent.solid : accent.dim,
        color: selected ? 'var(--c-ink)' : accent.text,
        border: selected ? 'none' : `1px solid ${accent.border}`,
        borderRadius: 'var(--r-full)',
        padding: '0.6875rem 1rem',
        fontSize: '0.75rem',
        fontWeight: 500,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.375rem',
        transition: 'background-color 0.15s, opacity 0.15s',
      }}
      onMouseEnter={(e) => {
        if (selected) (e.currentTarget as HTMLButtonElement).style.opacity = '0.88'
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.opacity = '1'
      }}
    >
      {icon} {label}
    </button>
  )
}

// Card 1 — Upload
function UploadCard({
  selected,
  onSelect,
}: {
  selected: boolean
  onSelect: (id: OptionType) => void
}) {
  const accent = {
    solid:   'var(--c-accent)',
    dim:     'oklch(1 0 0 / 0.10)',
    text:    'var(--c-accent)',
    textDim: 'var(--c-accent)',
    border:  'oklch(1 0 0 / 0.30)',
  }
  return (
    <OptionCard id="files" selected={selected} onSelect={onSelect}>
      {/* Icon */}
      <div
        style={{
          width: '2.5rem',
          height: '2.5rem',
          borderRadius: 'var(--r-md)',
          backgroundColor: 'oklch(1 0 0 / 0.10)',
          border: '1px solid oklch(1 0 0 / 0.22)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
        }}
      >
        <Upload size={18} style={{ color: 'var(--c-accent)' }} />
      </div>

      <h4
        style={{
          ...GEIST,
          fontWeight: 500,
          color: 'var(--c-ink-text)',
          fontSize: '1rem',
          letterSpacing: '-0.01em',
          marginBottom: '0.625rem',
        }}
      >
        Upload Project Files
      </h4>
      <p
        style={{
          ...GEIST,
          color: 'var(--c-ink-muted)',
          fontSize: '0.875rem',
          lineHeight: 1.6,
          marginBottom: '1.5rem',
        }}
      >
        Add brochures, floor plans, pricing sheets, or FAQs to train the AI on your project
        instantly.
      </p>

      <CardCTA selected={selected} accent={accent} icon={<Upload size={12} />} label="Upload Files" />
    </OptionCard>
  )
}

// Card 2 — CRM
const crmIntegrations = [
  { name: 'HubSpot',    dot: 'oklch(0.60 0 0)' },
  { name: 'Salesforce', dot: 'oklch(0.48 0 0)' },
  { name: 'Zoho CRM',   dot: 'oklch(0.38 0 0)' },
]

function CRMCard({
  selected,
  onSelect,
}: {
  selected: boolean
  onSelect: (id: OptionType) => void
}) {
  const accent = {
    solid:   'var(--c-accent)',
    dim:     'oklch(1 0 0 / 0.07)',
    text:    'var(--c-ink-muted)',
    textDim: 'var(--c-ink-muted)',
    border:  'oklch(1 0 0 / 0.22)',
  }
  return (
    <OptionCard id="crm" selected={selected} onSelect={onSelect}>
      <div
        style={{
          width: '2.5rem',
          height: '2.5rem',
          borderRadius: 'var(--r-md)',
          backgroundColor: 'oklch(1 0 0 / 0.07)',
          border: '1px solid oklch(1 0 0 / 0.20)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
        }}
      >
        <Database size={18} style={{ color: 'var(--c-ink-muted)' }} />
      </div>

      <h4
        style={{
          ...GEIST,
          fontWeight: 500,
          color: 'var(--c-ink-text)',
          fontSize: '1rem',
          letterSpacing: '-0.01em',
          marginBottom: '0.625rem',
        }}
      >
        Connect Your CRM
      </h4>
      <p
        style={{
          ...GEIST,
          color: 'var(--c-ink-muted)',
          fontSize: '0.875rem',
          lineHeight: 1.6,
          marginBottom: '1.5rem',
        }}
      >
        Import your sales data, leads, and customer conversations directly from your CRM.
      </p>

      {/* Integration list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {crmIntegrations.map((crm) => (
          <div
            key={crm.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.625rem 0.875rem',
              borderRadius: 'var(--r-sm)',
              backgroundColor: 'oklch(0.11 0 0)',
              border: '1px solid var(--c-ink-border)',
            }}
          >
            <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-ink-muted)' }}>
              {crm.name}
            </span>
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: crm.dot,
              }}
            />
          </div>
        ))}
      </div>

      <CardCTA selected={selected} accent={accent} icon={<Database size={12} />} label="Connect CRM" />
    </OptionCard>
  )
}

// Card 3 — Sample
function SampleCard({
  selected,
  onSelect,
}: {
  selected: boolean
  onSelect: (id: OptionType) => void
}) {
  const accent = {
    solid:   'var(--c-accent)',
    dim:     'oklch(1 0 0 / 0.07)',
    text:    'var(--c-ink-muted)',
    textDim: 'var(--c-ink-muted)',
    border:  'oklch(1 0 0 / 0.22)',
  }
  return (
    <OptionCard id="sample" selected={selected} onSelect={onSelect}>
      <div
        style={{
          width: '2.5rem',
          height: '2.5rem',
          borderRadius: 'var(--r-md)',
          backgroundColor: 'oklch(1 0 0 / 0.07)',
          border: '1px solid oklch(1 0 0 / 0.20)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
        }}
      >
        <Zap size={18} style={{ color: 'var(--c-ink-muted)' }} />
      </div>

      <h4
        style={{
          ...GEIST,
          fontWeight: 500,
          color: 'var(--c-ink-text)',
          fontSize: '1rem',
          letterSpacing: '-0.01em',
          marginBottom: '0.625rem',
        }}
      >
        Explore with Sample Data
      </h4>
      <p
        style={{
          ...GEIST,
          color: 'var(--c-ink-muted)',
          fontSize: '0.875rem',
          lineHeight: 1.6,
          marginBottom: '1.5rem',
        }}
      >
        Skip setup and experience how the AI works using a pre-loaded real estate project demo.
      </p>

      {/* Ready badge + pre-loaded items */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            backgroundColor: 'oklch(1 0 0 / 0.07)',
            border: '1px solid oklch(1 0 0 / 0.20)',
            borderRadius: 'var(--r-full)',
            padding: '0.3125rem 0.75rem',
            marginBottom: '0.875rem',
          }}
        >
          <div
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: 'oklch(0.60 0 0)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          <span style={{ ...LABEL, color: 'var(--c-ink-muted)', fontSize: '0.5625rem' }}>
            Ready instantly
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {[
            'Sample project: Emerald Heights, Pune',
            'Pre-loaded pricing & inventory',
            '15 demo buyer conversations',
          ].map((item) => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Check size={11} style={{ color: 'var(--c-ink-muted)', flexShrink: 0 }} />
              <span style={{ ...GEIST, fontSize: '0.8125rem', color: 'var(--c-ink-muted)' }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <CardCTA selected={selected} accent={accent} icon={<Zap size={12} />} label="Try Demo Instantly" />
    </OptionCard>
  )
}

// ─── Sticky Bottom Bar ────────────────────────────────────────────────────────

function StickyBar({ selected }: { selected: OptionType }) {
  const label =
    selected === 'files'  ? 'Continue to Upload' :
    selected === 'crm'    ? 'Continue to CRM Setup' :
    selected === 'sample' ? 'Start Demo' :
    'Continue'

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: 'oklch(0.07 0 0 / 0.92)',
        borderTop: '1px solid var(--c-ink-border)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
        padding: '1rem clamp(1.25rem, 4vw, 3rem)',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <p style={{ ...GEIST, color: 'var(--c-ink-muted)', fontSize: '0.875rem' }}>
          {selected
            ? 'Selection saved — ready to proceed.'
            : 'Choose how you want to get started above.'}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Secondary CTA */}
          <a
            href="#"
            style={{
              ...GEIST,
              color: 'var(--c-ink-muted)',
              fontSize: '0.8125rem',
              padding: '0.75rem 1rem',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--c-ink-text)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--c-ink-muted)')}
          >
            Skip Setup for Now
          </a>

          {/* Primary CTA */}
          <a
            href={selected ? '/demo/upload' : '#'}
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: selected ? 'var(--c-accent)' : 'var(--c-ink-2)',
              color: selected ? 'var(--c-ink)' : 'var(--c-ink-subtle)',
              border: selected ? 'none' : '1px solid var(--c-ink-border)',
              fontSize: '0.75rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '0.75rem 1.75rem',
              borderRadius: 'var(--r-full)',
              transition: 'background-color 0.2s, color 0.2s, box-shadow 0.2s',
              cursor: selected ? 'pointer' : 'default',
              boxShadow: selected ? '0 0 18px oklch(1 0 0 / 0.28)' : 'none',
            }}
            onMouseEnter={(e) => {
              if (selected) (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent-dark)'
            }}
            onMouseLeave={(e) => {
              if (selected) (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent)'
            }}
          >
            {label} {selected && <ArrowRight size={13} />}
          </a>
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DemoPage() {
  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(false)
  const [selected, setSelected] = useState<OptionType>(null)

  const handleLoadDone = useCallback(() => {
    setLoading(false)
    setTimeout(() => setVisible(true), 80)
  }, [])

  return (
    <>
      {loading && <LoadingOverlay onDone={handleLoadDone} />}

      <div
        style={{
          minHeight: '100vh',
          backgroundColor: 'var(--c-ink)',
          opacity: visible ? 1 : 0,
          animation: visible ? 'demo-fade-up 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards' : 'none',
        }}
      >
        <DemoNav />

        <main
          style={{
            maxWidth: '72rem',
            marginInline: 'auto',
            paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
            paddingTop: '4rem',
            paddingBottom: '8rem',
          }}
        >
          {/* ── Hero ── */}
          <div className="rr-demo-hero">
            {/* Left: headline + subheading */}
            <div>
              <h1
                style={{
                  ...GEIST,
                  fontWeight: 500,
                  color: 'var(--c-ink-text)',
                  textTransform: 'uppercase',
                  lineHeight: 1.05,
                  letterSpacing: '-0.025em',
                  fontSize: 'clamp(1.25rem, 4vw, 3.5rem)',
                  whiteSpace: 'nowrap',
                  marginBottom: '0.875rem',
                }}
              >
                Train Your AI Sales Agent
              </h1>

              <p
                style={{
                  ...EDITORIAL,
                  color: 'var(--c-ink-muted)',
                  fontSize: 'clamp(1.25rem, 2.5vw, 1.875rem)',
                  lineHeight: 1.2,
                  marginBottom: '1.5rem',
                }}
              >
                in minutes.
              </p>

              <p
                style={{
                  ...GEIST,
                  color: 'var(--c-ink-muted)',
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  maxWidth: '34rem',
                }}
              >
                Upload your project information, brochures, or connect your CRM — and watch the AI
                instantly learn your sales process.
              </p>
            </div>

          </div>

          {/* ── Option Cards ── */}
          <div style={{ marginBottom: '4rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.75rem',
                marginBottom: '1.5rem',
              }}
            >
              <p style={{ ...LABEL, color: 'var(--c-ink-subtle)' }}>
                Choose How You Want to Start
              </p>
              <span style={{ ...GEIST, color: 'var(--c-ink-subtle)', fontSize: '0.8125rem' }}>
                — pick one to continue
              </span>
            </div>

            <div className="rr-options-grid">
              <UploadCard selected={selected === 'files'}  onSelect={setSelected} />
              <CRMCard    selected={selected === 'crm'}    onSelect={setSelected} />
              <SampleCard selected={selected === 'sample'} onSelect={setSelected} />
            </div>
          </div>


        </main>

        <StickyBar selected={selected} />
      </div>
    </>
  )
}
