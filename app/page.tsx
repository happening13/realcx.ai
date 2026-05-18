'use client'

import { useRef } from 'react'
import Link from 'next/link'
import {
  Zap, Brain, Link2, Target, Clock, BarChart2,
  Upload, Cpu, MessageSquare, Trophy,
  Users, Building2, Handshake, UserPlus,
  ArrowRight, Star,
} from 'lucide-react'

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: Zap,
    title: 'Instant Lead Responses',
    body: 'Respond to buyer inquiries across calls, chat, and messaging platforms within seconds.',
  },
  {
    icon: Brain,
    title: 'AI-Trained on Your Projects',
    body: 'The AI understands your inventory, amenities, pricing, locations, offers, and FAQs.',
  },
  {
    icon: Link2,
    title: 'CRM & Dialer Integration',
    body: 'Sync with your existing sales workflows, call records, and customer data.',
  },
  {
    icon: Target,
    title: 'Smart Lead Qualification',
    body: 'Identify serious buyers faster using budget, location, and intent-based conversations.',
  },
  {
    icon: Clock,
    title: 'Automated Follow-Ups',
    body: 'Keep leads engaged automatically without manual reminders.',
  },
  {
    icon: BarChart2,
    title: 'Sales Insights & Summaries',
    body: 'Get conversation summaries, lead scores, and next-step recommendations instantly.',
  },
]

const steps = [
  {
    num: '01',
    title: 'Upload Your Sales Data',
    body: 'Add brochures, pricing sheets, project details, or connect your CRM.',
    icon: Upload,
  },
  {
    num: '02',
    title: 'AI Builds Your Knowledge Base',
    body: 'The system understands your projects, inventory, FAQs, and sales information.',
    icon: Cpu,
  },
  {
    num: '03',
    title: 'AI Starts Handling Conversations',
    body: 'Leads receive instant, intelligent responses across channels.',
    icon: MessageSquare,
  },
  {
    num: '04',
    title: 'Your Team Closes Faster',
    body: 'Qualified leads, conversation summaries, and follow-ups are organized automatically.',
    icon: Trophy,
  },
]

const integrations = ['HubSpot', 'Salesforce', 'Zoho CRM', 'WhatsApp', 'Dialers & Call Systems']

const useCases = [
  {
    icon: Users,
    title: 'Sales Teams',
    body: 'Handle more leads without increasing headcount.',
  },
  {
    icon: Building2,
    title: 'Developers',
    body: 'Standardize communication across projects and teams.',
  },
  {
    icon: Handshake,
    title: 'Channel Partners',
    body: 'Respond faster and improve lead conversions.',
  },
  {
    icon: UserPlus,
    title: 'Pre-Sales Teams',
    body: 'Reduce repetitive work and automate buyer engagement.',
  },
]

const testimonials = [
  {
    quote: 'The AI handled repetitive buyer questions instantly and helped our sales team focus on serious prospects.',
    author: 'Sales Director',
    company: 'Real Estate Group',
  },
  {
    quote: 'We reduced lead response times dramatically without increasing operational workload.',
    author: 'Operations Head',
    company: 'Property Developer',
  },
  {
    quote: 'Setting up the AI was surprisingly simple. Our team started using it the same day.',
    author: 'VP Sales',
    company: 'Realty Firm',
  },
]

const trustItems = [
  'Instant Lead Qualification',
  'AI-Powered Sales Conversations',
  'CRM & Dialer Integrations',
  '24/7 Lead Engagement',
  'Faster Follow-Ups',
]

// ─── Shared styles ────────────────────────────────────────────────────────────

const GEIST: React.CSSProperties = { fontFamily: 'var(--font-geist), sans-serif' }
const EDITORIAL: React.CSSProperties = {
  fontFamily: "'Editorial New', 'PP Editorial New', Georgia, serif",
  fontStyle: 'italic',
  fontWeight: 400,
}

// Section heading shared base — title case, no uppercase
const H2: React.CSSProperties = {
  ...GEIST,
  fontWeight: 500,
  color: '#f7f8f8',
  lineHeight: 1.1,
  letterSpacing: '-0.025em',
  fontSize: 'clamp(1.875rem, 4vw, 3.25rem)',
}

// Section heading on dark background
const H2_INK: React.CSSProperties = {
  ...H2,
  color: 'var(--c-ink-text)',
}

const LABEL: React.CSSProperties = {
  ...GEIST,
  fontSize: '0.6875rem',
  fontWeight: 500,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
}

const BODY: React.CSSProperties = {
  ...GEIST,
  fontSize: '1.0625rem',
  lineHeight: 1.7,
  color: '#8a8f98',
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <nav className="rr-nav">
      <div className="rr-nav-inner">
        <span
          style={{
            ...GEIST,
            fontWeight: 700,
            color: 'var(--c-ink-text)',
            fontSize: '1.125rem',
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
          }}
        >
          ReachReply
        </span>
        <Link
          href="/demo"
          style={{
            ...GEIST,
            backgroundColor: 'var(--c-accent)',
            color: 'var(--c-ink)',
            fontSize: '0.6875rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            padding: '0.5625rem 1.25rem',
            borderRadius: 'var(--r-full)',
            transition: 'background-color 0.15s',
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent-dark)')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent)')}
        >
          Try the Demo
        </Link>
      </div>
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const spotRef    = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const r    = sectionRef.current?.getBoundingClientRect()
    const spot = spotRef.current
    if (!r || !spot) return
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    spot.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(255, 255, 255, 0.04) 0%, transparent 65%)`
    spot.style.opacity = '1'
  }

  function handleMouseLeave() {
    if (spotRef.current) spotRef.current.style.opacity = '0'
  }

  return (
    <section
      className="rr-hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Mouse-follow spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity 0.5s ease',
          willChange: 'background',
          zIndex: 0,
        }}
      />

      <div className="rr-hero-inner" style={{ position: 'relative', zIndex: 1 }}>

        {/* Eyebrow */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: '1px solid var(--c-ink-border)',
            borderRadius: 'var(--r-full)',
            padding: '0.375rem 1rem',
            marginBottom: '2.5rem',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--c-accent)',
              flexShrink: 0,
            }}
          />
          <span style={{ ...LABEL, color: '#8a8f98' }}>
            AI Sales Agent for Real Estate
          </span>
        </div>

        <h1
          style={{
            ...GEIST,
            fontWeight: 500,
            color: 'var(--c-ink-text)',
            textTransform: 'uppercase',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            fontSize: 'clamp(2.25rem, 6vw, 4.75rem)',
            marginBottom: '2rem',
          }}
        >
          Real Estate Leads Move Fast.{' '}
          <span style={{ ...EDITORIAL, textTransform: 'none', color: '#8a8f98' }}>
            Your AI Sales Agent Moves Faster.
          </span>
        </h1>

        <p
          style={{
            ...GEIST,
            color: '#8a8f98',
            fontSize: '1.125rem',
            lineHeight: 1.7,
            maxWidth: '36rem',
            margin: '0 auto 2.75rem',
          }}
        >
          Train an AI agent on your projects, inventory, and sales data in minutes — so every
          lead gets an instant, intelligent response.
        </p>

        <div className="rr-hero-btns">
          <Link
            href="/demo"
            style={{
              ...GEIST,
              backgroundColor: 'var(--c-ink-text)',
              color: 'var(--c-ink)',
              fontSize: '0.6875rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              padding: '0.875rem 2rem',
              borderRadius: 'var(--r-full)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.88')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
          >
            Try the Demo <ArrowRight size={13} />
          </Link>
        </div>

        <p
          style={{
            ...GEIST,
            color: '#8a8f98',
            fontSize: '0.8125rem',
            letterSpacing: '0.01em',
          }}
        >
          No complex setup. Upload your data and start.
        </p>
      </div>

      {/* Trust strip */}
      <div className="rr-trust-strip" style={{ position: 'relative', zIndex: 1 }}>
        {trustItems.map((item, i) => (
          <div
            key={i}
            style={{
              ...GEIST,
              border: '1px solid var(--c-ink-border)',
              borderRadius: 'var(--r-full)',
              padding: '0.3125rem 0.875rem',
              fontSize: '0.75rem',
              color: '#8a8f98',
              letterSpacing: '0.01em',
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Problem ──────────────────────────────────────────────────────────────────

function Problem() {
  return (
    <section className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container">
        <div style={{ maxWidth: 'var(--max-w-text)' }}>
          <p style={{ ...LABEL, color: '#8a8f98', marginBottom: '1.5rem' }}>
            The Problem
          </p>
          <h2 style={{ ...H2, marginBottom: '2rem' }}>
            Your sales team can&apos;t respond to every lead instantly.{' '}
            <span style={{ ...EDITORIAL, color: '#8a8f98' }}>
              AI can.
            </span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={BODY}>
              Real estate leads lose interest within minutes. Missed calls, delayed follow-ups,
              repetitive customer queries, and scattered sales information slow your team down and
              cost you conversions.
            </p>
            <p style={BODY}>
              Your agents should be closing deals, not answering the same questions all day.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Solution ─────────────────────────────────────────────────────────────────

function FeatureCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>
  title: string
  body: string
}) {
  return (
    <div
      style={{
        backgroundColor: '#0f1011',
        padding: '2rem',
        transition: 'background-color 0.15s',
        cursor: 'default',
        boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px 0px',
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.backgroundColor = '#161718')}
      onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.backgroundColor = '#0f1011')}
    >
      <div
        style={{
          width: '2.25rem',
          height: '2.25rem',
          backgroundColor: '#23252a',
          borderRadius: 'var(--r-sm)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
        }}
      >
        <Icon size={16} style={{ color: '#8a8f98' }} />
      </div>
      <h3
        style={{
          ...GEIST,
          fontWeight: 500,
          color: '#f7f8f8',
          fontSize: '0.9375rem',
          letterSpacing: '-0.01em',
          marginBottom: '0.625rem',
        }}
      >
        {title}
      </h3>
      <p style={{ ...GEIST, color: '#8a8f98', fontSize: '0.9375rem', lineHeight: 1.65 }}>
        {body}
      </p>
    </div>
  )
}

function Solution() {
  return (
    <section className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container">
        <div style={{ maxWidth: 'var(--max-w-text)', marginBottom: '3.5rem' }}>
          <p style={{ ...LABEL, color: '#8a8f98', marginBottom: '1.5rem' }}>
            What ReachReply Does
          </p>
          <h2 style={{ ...H2, marginBottom: '1.5rem' }}>
            An AI sales agent built for{' '}
            <span style={{ ...EDITORIAL }}>real estate teams</span>
          </h2>
          <p style={{ ...BODY, maxWidth: '34rem' }}>
            Upload your brochures, project details, pricing sheets, or CRM data and the AI
            instantly learns your business — then handles conversations like a trained sales executive.
          </p>
        </div>
        <div className="rr-feature-grid">
          {features.map((f, i) => (
            <FeatureCard key={i} icon={f.icon} title={f.title} body={f.body} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section id="how-it-works" className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container">
        <div style={{ maxWidth: 'var(--max-w-text)', marginBottom: '4rem' }}>
          <p style={{ ...LABEL, color: '#8a8f98', marginBottom: '1.5rem' }}>
            How It Works
          </p>
          <h2 style={{ ...H2 }}>
            Set up your AI sales agent{' '}
            <span style={{ ...EDITORIAL }}>in minutes</span>
          </h2>
        </div>
        <div className="rr-steps-grid">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i}>
                <div
                  style={{
                    ...EDITORIAL,
                    color: '#8a8f98',
                    fontSize: '5.5rem',
                    lineHeight: 1,
                    marginBottom: '1.5rem',
                    letterSpacing: '-0.04em',
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    width: '2.25rem',
                    height: '2.25rem',
                    backgroundColor: '#23252a',
                    border: '1px solid #383b3f',
                    borderRadius: 'var(--r-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                  }}
                >
                  <Icon size={16} style={{ color: 'var(--c-ink-text)' }} />
                </div>
                <h3
                  style={{
                    ...GEIST,
                    fontWeight: 500,
                    color: '#f7f8f8',
                    fontSize: '0.9375rem',
                    letterSpacing: '-0.01em',
                    marginBottom: '0.625rem',
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ ...GEIST, color: '#8a8f98', fontSize: '0.9375rem', lineHeight: 1.65 }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

function Demo() {
  return (
    <section id="demo" className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container-narrow" style={{ textAlign: 'center' }}>
        <p style={{ ...LABEL, color: '#8a8f98', marginBottom: '1.5rem' }}>
          Live Demo
        </p>
        <h2 style={{ ...H2_INK, marginBottom: '1.25rem' }}>
          See the AI agent{' '}
          <span style={{ ...EDITORIAL, color: '#8a8f98' }}>in action</span>
        </h2>
        <p
          style={{
            ...GEIST,
            color: '#8a8f98',
            fontSize: '1.0625rem',
            lineHeight: 1.7,
            maxWidth: '30rem',
            margin: '0 auto 3rem',
          }}
        >
          Watch how the AI responds to buyer questions, qualifies leads, and captures sales
          insights in real time.
        </p>

        {/* Chat window */}
        <div
          style={{
            backgroundColor: 'var(--c-ink-2)',
            border: '1px solid var(--c-ink-border)',
            borderRadius: 'var(--r-lg)',
            overflow: 'hidden',
            marginBottom: '2.5rem',
            textAlign: 'left',
            boxShadow: 'rgba(8, 9, 10, 0.6) 0px 4px 32px 0px',
          }}
        >
          {/* Window chrome */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.875rem 1.25rem',
              borderBottom: '1px solid var(--c-ink-border)',
            }}
          >
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#383b3f', flexShrink: 0 }} />
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#23252a', flexShrink: 0 }} />
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#161718', flexShrink: 0 }} />
            <span style={{ ...GEIST, marginLeft: '0.625rem', color: '#8a8f98', fontSize: '0.75rem' }}>
              AI Sales Agent — ReachReply
            </span>
          </div>

          {/* Messages */}
          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div
                style={{
                  ...GEIST,
                  backgroundColor: 'var(--c-accent)',
                  color: 'var(--c-ink)',
                  fontSize: '0.875rem',
                  padding: '0.625rem 1rem',
                  maxWidth: '20rem',
                  borderRadius: '14px 2px 14px 14px',
                  lineHeight: 1.55,
                }}
              >
                Hi, I&apos;m interested in a 2BHK apartment in Pune. What&apos;s the price range?
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div
                style={{
                  ...GEIST,
                  backgroundColor: '#161718',
                  color: 'var(--c-ink-text)',
                  fontSize: '0.875rem',
                  padding: '0.625rem 1rem',
                  maxWidth: '22rem',
                  borderRadius: '2px 14px 14px 14px',
                  lineHeight: 1.55,
                }}
              >
                Hi! Great choice. Our Pune projects start at ₹65L for 2BHK. Would you like details on amenities, location, or payment plans?
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div
                style={{
                  ...GEIST,
                  backgroundColor: 'var(--c-accent)',
                  color: 'var(--c-ink)',
                  fontSize: '0.875rem',
                  padding: '0.625rem 1rem',
                  maxWidth: '20rem',
                  borderRadius: '14px 2px 14px 14px',
                  lineHeight: 1.55,
                }}
              >
                What&apos;s the possession timeline?
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div
                style={{
                  ...GEIST,
                  backgroundColor: '#161718',
                  color: 'var(--c-ink-text)',
                  fontSize: '0.875rem',
                  padding: '0.625rem 1rem',
                  maxWidth: '22rem',
                  borderRadius: '2px 14px 14px 14px',
                  lineHeight: 1.55,
                }}
              >
                Ready possession available for Phase 1. Phase 2 units deliver Q4 2025. Shall I schedule a site visit for you?
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  backgroundColor: 'var(--c-accent)',
                  borderRadius: '50%',
                  animation: 'pulse 1.5s infinite',
                  flexShrink: 0,
                }}
              />
              <span style={{ ...GEIST, color: '#8a8f98', fontSize: '0.75rem' }}>
                AI is typing...
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/demo"
          style={{
            ...GEIST,
            backgroundColor: 'var(--c-accent)',
            color: 'var(--c-ink)',
            fontSize: '0.6875rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            padding: '0.875rem 2.25rem',
            borderRadius: 'var(--r-full)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'background-color 0.15s',
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent-dark)')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent)')}
        >
          Launch Interactive Demo <ArrowRight size={13} />
        </Link>
      </div>
    </section>
  )
}

// ─── Integrations ─────────────────────────────────────────────────────────────

function Integrations() {
  return (
    <section className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container" style={{ textAlign: 'center' }}>
        <p style={{ ...LABEL, color: '#8a8f98', marginBottom: '1.5rem' }}>
          Integrations
        </p>
        <h2 style={{ ...H2, marginBottom: '1.25rem', maxWidth: '32rem', margin: '0 auto 1.25rem' }}>
          Works with your{' '}
          <span style={{ ...EDITORIAL }}>existing sales stack</span>
        </h2>
        <p
          style={{
            ...BODY,
            maxWidth: '28rem',
            margin: '0 auto 3rem',
            textAlign: 'center',
          }}
        >
          Connect your CRM, dialer, and messaging tools to centralize conversations and follow-ups.
        </p>
        <div className="rr-pill-row">
          {integrations.map((name, i) => (
            <div
              key={i}
              style={{
                ...GEIST,
                backgroundColor: '#0f1011',
                border: '1px solid #23252a',
                borderRadius: 'var(--r-sm)',
                padding: '0.625rem 1.375rem',
                fontWeight: 500,
                color: '#d0d6e0',
                fontSize: '0.8125rem',
                letterSpacing: '0.01em',
                cursor: 'default',
                transition: 'border-color 0.15s, background-color 0.15s',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = '#383b3f'
                el.style.backgroundColor = '#161718'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement
                el.style.borderColor = '#23252a'
                el.style.backgroundColor = '#0f1011'
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Use Cases ────────────────────────────────────────────────────────────────

function UseCaseCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }>
  title: string
  body: string
}) {
  const handleEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = '#161718'
    const h3 = e.currentTarget.querySelector('h3') as HTMLElement
    const p  = e.currentTarget.querySelector('p')  as HTMLElement
    const wrap = e.currentTarget.querySelector('.uc-wrap') as HTMLElement
    const ico  = e.currentTarget.querySelector('.uc-icon') as HTMLElement
    if (h3)   h3.style.color   = 'var(--c-ink-text)'
    if (p)    p.style.color    = '#8a8f98'
    if (wrap) wrap.style.backgroundColor = '#383b3f'
    if (ico)  ico.style.color  = 'var(--c-ink-text)'
  }
  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = '#0f1011'
    const h3 = e.currentTarget.querySelector('h3') as HTMLElement
    const p  = e.currentTarget.querySelector('p')  as HTMLElement
    const wrap = e.currentTarget.querySelector('.uc-wrap') as HTMLElement
    const ico  = e.currentTarget.querySelector('.uc-icon') as HTMLElement
    if (h3)   h3.style.color   = '#f7f8f8'
    if (p)    p.style.color    = '#8a8f98'
    if (wrap) wrap.style.backgroundColor = '#23252a'
    if (ico)  ico.style.color  = '#8a8f98'
  }
  return (
    <div
      style={{
        backgroundColor: '#0f1011',
        padding: '2.25rem 2rem',
        transition: 'background-color 0.2s',
        cursor: 'default',
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div
        className="uc-wrap"
        style={{
          width: '2.25rem',
          height: '2.25rem',
          backgroundColor: '#23252a',
          borderRadius: 'var(--r-sm)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
          transition: 'background-color 0.2s',
        }}
      >
        <Icon className="uc-icon" size={16} style={{ color: '#8a8f98', transition: 'color 0.2s' }} />
      </div>
      <h3
        style={{
          ...GEIST,
          fontWeight: 500,
          color: '#f7f8f8',
          fontSize: '0.9375rem',
          letterSpacing: '-0.01em',
          marginBottom: '0.5rem',
          transition: 'color 0.2s',
        }}
      >
        {title}
      </h3>
      <p
        style={{
          ...GEIST,
          color: '#8a8f98',
          fontSize: '0.9375rem',
          lineHeight: 1.65,
          transition: 'color 0.2s',
        }}
      >
        {body}
      </p>
    </div>
  )
}

function UseCases() {
  return (
    <section className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container">
        <div style={{ maxWidth: 'var(--max-w-text)', marginBottom: '3.5rem' }}>
          <p style={{ ...LABEL, color: '#8a8f98', marginBottom: '1.5rem' }}>
            Who It&apos;s For
          </p>
          <h2 style={{ ...H2 }}>
            Built for{' '}
            <span style={{ ...EDITORIAL }}>modern real estate sales teams</span>
          </h2>
        </div>
        <div className="rr-usecase-grid">
          {useCases.map((uc, i) => (
            <UseCaseCard key={i} icon={uc.icon} title={uc.title} body={uc.body} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container">
        <div style={{ maxWidth: 'var(--max-w-text)', marginBottom: '3.5rem' }}>
          <p style={{ ...LABEL, color: '#8a8f98', marginBottom: '1.5rem' }}>
            Customer Stories
          </p>
          <h2 style={{ ...H2 }}>
            Built to help teams{' '}
            <span style={{ ...EDITORIAL }}>respond faster and close smarter</span>
          </h2>
        </div>
        <div className="rr-testimonials-grid">
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{
                backgroundColor: '#0f1011',
                border: '1px solid #23252a',
                borderRadius: 'var(--r-md)',
                padding: '2rem',
                boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 4px 0px',
              }}
            >
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={13} style={{ color: '#f7f8f8', fill: '#f7f8f8' }} />
                ))}
              </div>
              <blockquote
                style={{
                  ...EDITORIAL,
                  color: '#f7f8f8',
                  fontSize: '1.0625rem',
                  lineHeight: 1.7,
                  marginBottom: '1.75rem',
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p
                style={{
                  ...GEIST,
                  fontWeight: 500,
                  color: '#f7f8f8',
                  fontSize: '0.8125rem',
                  letterSpacing: '0.01em',
                  marginBottom: '0.25rem',
                }}
              >
                {t.author}
              </p>
              <p style={{ ...GEIST, color: '#8a8f98', fontSize: '0.8125rem' }}>
                {t.company}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section className="rr-section" style={{ backgroundColor: 'transparent' }}>
      <div className="rr-container-narrow" style={{ textAlign: 'center' }}>
        <h2
          style={{
            ...GEIST,
            fontWeight: 500,
            color: 'var(--c-ink-text)',
            textTransform: 'uppercase',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            fontSize: 'clamp(2.25rem, 6vw, 4.75rem)',
            marginBottom: '0.875rem',
            whiteSpace: 'nowrap',
          }}
        >
          Train Your AI Sales Agent
        </h2>
        <p
          style={{
            ...EDITORIAL,
            color: '#8a8f98',
            fontSize: 'clamp(1.375rem, 3.5vw, 2.5rem)',
            lineHeight: 1.15,
            marginBottom: '2.25rem',
          }}
        >
          and start closing faster, today.
        </p>
        <p
          style={{
            ...GEIST,
            color: '#8a8f98',
            fontSize: '1.0625rem',
            lineHeight: 1.7,
            maxWidth: '28rem',
            margin: '0 auto 2.75rem',
          }}
        >
          Upload your project data, launch your AI assistant, and start engaging leads instantly.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <Link
            href="/demo"
            style={{
              ...GEIST,
              backgroundColor: 'var(--c-accent)',
              color: 'var(--c-ink)',
              fontSize: '0.6875rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              padding: '0.875rem 2.25rem',
              borderRadius: 'var(--r-full)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent-dark)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'var(--c-accent)')}
          >
            Try the Demo <ArrowRight size={13} />
          </Link>
          <a
            href="#"
            style={{
              ...GEIST,
              backgroundColor: 'transparent',
              color: 'var(--c-ink-text)',
              border: '1px solid var(--c-ink-border)',
              fontSize: '0.6875rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              padding: '0.875rem 2.25rem',
              borderRadius: 'var(--r-full)',
              display: 'inline-flex',
              alignItems: 'center',
              transition: 'border-color 0.15s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--c-ink-subtle)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--c-ink-border)')}
          >
            Book a Walkthrough
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--c-ink)',
        borderTop: '1px solid var(--c-ink-border)',
        padding: '2rem var(--section-px)',
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
          marginInline: 'auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <span
          style={{
            ...GEIST,
            fontWeight: 700,
            color: 'var(--c-ink-text)',
            fontSize: '1.125rem',
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
          }}
        >
          ReachReply
        </span>
        <p style={{ ...EDITORIAL, color: '#8a8f98', fontSize: '0.9375rem' }}>
          AI-powered conversations for faster real estate sales.
        </p>
      </div>
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main style={{
      backgroundColor: '#08090a',
      backgroundImage: [
        'linear-gradient(rgba(35, 37, 42, 0.6) 1px, transparent 1px)',
        'linear-gradient(90deg, rgba(35, 37, 42, 0.6) 1px, transparent 1px)',
      ].join(','),
      backgroundSize: '52px 52px',
    }}>
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Demo />
      <Integrations />
      <UseCases />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  )
}
