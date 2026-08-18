'use client'

import { useState, useEffect, useRef, useCallback, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getCalTriggerProps } from '@/lib/cal-config'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

// ─── Pricing tiers ─────────────────────────────────────────────────────────────

type Region = 'IND' | 'UAE' | 'USA'

interface PlanData {
  id: string
  name: string
  tagline: string
  price: string
  period: string
  setupFee: string
  minutes: number
  overage: string
  bookingFee: string
  contract: string
  popular: boolean
  enterprise: boolean
  extras: string[]
}

const PRICING: Record<Region, PlanData[]> = {
  IND: [
    {
      id: 'starter', name: 'Starter', tagline: 'Single-project developer or small brokerage',
      price: '35,000', period: '/mo', setupFee: '₹50,000 one-time',
      minutes: 500, overage: '₹15 / min', bookingFee: '₹500 / confirmed site visit',
      contract: 'Month-to-month, 3-mo minimum', popular: false, enterprise: false,
      extras: [],
    },
    {
      id: 'growth', name: 'Growth', tagline: 'Multi-project developer or 30+ unit/mo brokerage',
      price: '1,25,000', period: '/mo', setupFee: '₹1,00,000 one-time',
      minutes: 2500, overage: '₹12 / min', bookingFee: '₹400 / confirmed site visit',
      contract: '12-month annual', popular: true, enterprise: false,
      extras: ['Smart follow-up sequences', 'Mid-call language switching', 'Real-time analytics', 'Priority support'],
    },
    {
      id: 'enterprise', name: 'Enterprise', tagline: 'Large developer (1000+ units/year) or branded brokerage',
      price: '3,00,000+', period: '/mo', setupFee: '₹2,50,000 one-time',
      minutes: 8000, overage: '₹10 / min', bookingFee: 'Negotiated',
      contract: '24-mo + custom SLA', popular: false, enterprise: true,
      extras: ['Custom AI voice & persona', 'Dedicated account manager', 'Custom SLA & audit logging', 'White-label option'],
    },
  ],
  UAE: [
    {
      id: 'starter', name: 'Starter', tagline: 'Single-project developer or boutique agency',
      price: '1,800', period: '/mo', setupFee: 'AED 3,000 one-time',
      minutes: 600, overage: 'AED 0.65 / min', bookingFee: 'AED 25 / confirmed visit',
      contract: 'Month-to-month', popular: false, enterprise: false,
      extras: [],
    },
    {
      id: 'growth', name: 'Growth', tagline: 'Multi-project developer or growing sales team',
      price: '6,500', period: '/mo', setupFee: 'AED 6,500 one-time',
      minutes: 2500, overage: 'AED 0.55 / min', bookingFee: 'AED 20 / confirmed visit',
      contract: '12-month annual', popular: true, enterprise: false,
      extras: ['Smart follow-up sequences', 'Mid-call language switching', 'Real-time analytics', 'Priority support'],
    },
    {
      id: 'enterprise', name: 'Enterprise', tagline: 'Large developer or branded international brokerage',
      price: '18,000+', period: '/mo', setupFee: 'AED 18,000 one-time',
      minutes: 7500, overage: 'AED 0.45 / min', bookingFee: 'Negotiable',
      contract: '24-mo + custom SLA', popular: false, enterprise: true,
      extras: ['Custom AI voice & persona', 'Dedicated account manager', 'Custom SLA & audit logging', 'White-label option'],
    },
  ],
  USA: [
    {
      id: 'starter', name: 'Starter', tagline: 'Independent broker or small real estate team',
      price: '499', period: '/mo', setupFee: '$799 one-time',
      minutes: 600, overage: '$0.18 / min', bookingFee: '$6 / confirmed visit',
      contract: 'Month-to-month', popular: false, enterprise: false,
      extras: [],
    },
    {
      id: 'growth', name: 'Growth', tagline: 'Mid-size brokerage or multi-office team',
      price: '1,799', period: '/mo', setupFee: '$1,799 one-time',
      minutes: 2500, overage: '$0.15 / min', bookingFee: '$5 / confirmed visit',
      contract: '12-month annual', popular: true, enterprise: false,
      extras: ['Smart follow-up sequences', 'Mid-call language switching', 'Real-time analytics', 'Priority support'],
    },
    {
      id: 'enterprise', name: 'Enterprise', tagline: 'Large developer or national brokerage',
      price: '4,999+', period: '/mo', setupFee: '$4,999 one-time',
      minutes: 7500, overage: '$0.12 / min', bookingFee: 'Negotiable',
      contract: '24-mo + custom SLA', popular: false, enterprise: true,
      extras: ['Custom AI voice & persona', 'Dedicated account manager', 'Custom SLA & audit logging', 'White-label option'],
    },
  ],
}

const CURRENCY_SYMBOL: Record<Region, string> = { IND: '₹', UAE: 'AED ', USA: '$' }

const COMMON_FEATURES = [
  'Unlimited user seats',
  'Multi-agent creation',
  'Sub-60 second lead response',
  'Native CRM integrations',
  'Automated appointment booking',
  'TRAI & DND compliant',
  'WhatsApp & SMS confirmations',
]

function TierCheckIcon({ color = 'rgba(0,13,16,0.35)' }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="7" cy="7" r="6.5" stroke={color} strokeOpacity="0.4"/>
      <path d="M4 7l2 2 4-4" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function PricingTiers() {
  const [region, setRegion] = useState<Region>('IND')
  const plans = PRICING[region]
  const sym = CURRENCY_SYMBOL[region]

  return (
    <div style={{ marginBottom: 88 }}>
      <div style={{ marginBottom: 48 }}>
        <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 16px' }}>
          Pricing
        </p>
        <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 16px' }}>
          Simple, transparent pricing.
        </h2>
        <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 32px' }}>
          7-day free trial on every plan. No credit card required.
        </p>

        {/* Region switcher */}
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          backgroundColor: 'rgba(0,13,16,0.04)', borderRadius: 1000, padding: 4,
          gap: 2, border: '1px solid rgba(0,13,16,0.08)',
        }}>
          {(['IND', 'UAE', 'USA'] as Region[]).map(r => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              style={{
                fontFamily: F, fontSize: 17, fontWeight: region === r ? 700 : 400,
                padding: '11px 22px', borderRadius: 1000, border: 'none', cursor: 'pointer',
                backgroundColor: region === r ? '#000d10' : 'transparent',
                color: region === r ? '#ffffff' : 'rgba(0,13,16,0.5)',
                transition: 'all 0.2s',
              }}
            >
              {r === 'IND' ? '🇮🇳 India' : r === 'UAE' ? '🇦🇪 UAE' : '🇺🇸 USA'}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="rr-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {plans.map(plan => {
          const highlighted = plan.popular
          return (
            <div
              key={plan.id}
              style={{
                borderRadius: 0,
                border: `1px solid ${highlighted ? '#bc7155' : 'rgba(0,13,16,0.08)'}`,
                backgroundColor: highlighted ? 'rgba(188,113,85,0.04)' : '#ffffff',
                padding: '32px 28px',
                display: 'flex', flexDirection: 'column',
                position: 'relative',
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: -14, left: 28,
                  backgroundColor: '#bc7155', color: '#ffffff',
                  fontFamily: F, fontSize: 13, fontWeight: 700,
                  letterSpacing: '0.06em', textTransform: 'uppercase',
                  padding: '4px 14px', borderRadius: 1000,
                  whiteSpace: 'nowrap',
                }}>
                  Most Popular
                </div>
              )}

              <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 6px' }}>
                {plan.name}
              </p>
              <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 24px' }}>
                {plan.tagline}
              </p>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                <span style={{ fontFamily: F, fontSize: 17, color: 'rgba(0,13,16,0.4)' }}>{sym}</span>
                <span style={{ fontFamily: F, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1 }}>
                  {plan.price}
                </span>
                <span style={{ fontFamily: F, fontSize: 17, color: '#8e8e95' }}>{plan.period}</span>
              </div>
              <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: '0 0 24px' }}>
                + {plan.setupFee}
              </p>

              <div style={{
                backgroundColor: 'rgba(0,13,16,0.03)',
                border: '1px solid rgba(0,13,16,0.08)',
                borderRadius: 0, padding: '12px 16px', marginBottom: 24,
              }}>
                <p style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#000d10', margin: '0 0 4px' }}>
                  {plan.minutes.toLocaleString()} minutes / month included
                </p>
                <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: 0, lineHeight: 1.61 }}>
                  Overage: {plan.overage} · {plan.bookingFee}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: plan.extras.length ? 20 : 0 }}>
                {COMMON_FEATURES.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <TierCheckIcon color="rgba(0,13,16,0.35)" />
                    <span style={{ fontFamily: F, fontSize: 17, color: 'rgba(0,13,16,0.75)', lineHeight: 1.61 }}>{f}</span>
                  </div>
                ))}
              </div>

              {plan.extras.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16, borderTop: '1px solid rgba(0,13,16,0.07)', marginBottom: 0 }}>
                  {plan.extras.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <TierCheckIcon color="#bc7155" />
                      <span style={{ fontFamily: F, fontSize: 17, color: 'rgba(0,13,16,0.75)', lineHeight: 1.61 }}>{f}</span>
                    </div>
                  ))}
                </div>
              )}

              <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: '20px 0 24px' }}>
                {plan.contract}
              </p>

              <button
                {...getCalTriggerProps(`pricing_${plan.id}_${region.toLowerCase()}`)}
                style={{
                  fontFamily: F, fontSize: 17, fontWeight: 700,
                  textAlign: 'center',
                  padding: '15px 22px', borderRadius: 1000,
                  display: 'block', marginTop: 'auto', width: '100%',
                  backgroundColor: highlighted ? '#bc7155' : 'transparent',
                  color: highlighted ? '#ffffff' : '#000d10',
                  border: highlighted ? 'none' : '1.5px solid rgba(0,13,16,0.15)',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.82' }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}
              >
                {plan.enterprise ? 'Talk to sales' : 'Start free trial'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const TOTAL_STEPS = 4

const STEPS = [
  {
    question: 'How many property enquiries do you receive each month?',
    insight: '',
    options: ['Less than 100', '100–300', '300–1,000', '1,000+'],
  },
  {
    question: 'How many sales reps currently handle inbound enquiries?',
    insight: 'More leads and larger teams often create follow-up gaps that reduce conversion rates.',
    options: ['1–3 Sales Reps', '4–10 Sales Reps', '11–25 Sales Reps', '25+ Sales Reps'],
  },
  {
    question: 'How quickly does your team typically respond to new enquiries?',
    insight: 'The first few minutes after an enquiry are often the most important for conversion.',
    options: ['Under 15 Minutes', '15–60 Minutes', '1–4 Hours', 'More Than 4 Hours'],
  },
  {
    question: 'What would create the biggest impact for your business?',
    insight: 'We’ll use your answers to recommend the most suitable realcx.ai deployment strategy.',
    options: ['More Site Visits', 'Better Lead Qualification', 'Reduce Sales Team Workload', '24/7 Lead Coverage'],
  },
]

type Phase = 'quiz' | 'computing' | 'results'

function computeMetrics(answers: (number | null)[]) {
  const a0 = answers[0] ?? 1
  const a1 = answers[1] ?? 1
  const a2 = answers[2] ?? 1

  const siteVisitLift  = [22, 31, 37, 48][a0]
  const qualifiedLift  = [18, 24, 28, 35][a0]
  const convMultiplier = [2, 3, 5, 8][a1]
  const savingsPct = [18, 28, 35, 45][a2] + [0, 5, 8, 12][a1]

  return [
    { prefix: '+',  target: siteVisitLift, suffix: '%', label: 'More Site Visits' },
    { prefix: '+',  target: qualifiedLift, suffix: '%', label: 'More Qualified Buyers' },
    { prefix: '',   target: convMultiplier, suffix: 'x', label: 'More Conversations Handled' },
    { prefix: '',   target: savingsPct,    suffix: '%', label: 'Potential Sales Cost Savings' },
  ]
}

// ─── Count-up hook ────────────────────────────────────────────────────────────

function useCountUp(target: number, duration: number, delay: number, active: boolean) {
  const [value, setValue] = useState(0)
  const rafRef = useRef(0)

  useEffect(() => {
    if (!active) { setValue(0); return }

    let start: number | null = null
    const delayMs = delay * 1000
    const durMs   = duration * 1000

    const tick = (ts: number) => {
      if (start === null) start = ts
      const elapsed = ts - start - delayMs
      if (elapsed < 0) { rafRef.current = requestAnimationFrame(tick); return }
      const t = Math.min(elapsed / durMs, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration, delay, active])

  return value
}

// ─── Shared input style ───────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  fontFamily: F,
  fontSize: 17,
  fontWeight: 400,
  color: '#000d10',
  backgroundColor: 'rgba(0,13,16,0.03)',
  border: '1px solid rgba(0,13,16,0.08)',
  borderRadius: 0,
  padding: '16px 18px',
  width: '100%',
  outline: 'none',
  transition: 'border-color 0.2s, background-color 0.2s',
}

function handleInputFocus(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = 'rgba(188,113,85,0.5)'
  e.currentTarget.style.backgroundColor = 'rgba(0,13,16,0.06)'
}
function handleInputBlur(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = 'rgba(0,13,16,0.08)'
  e.currentTarget.style.backgroundColor = 'rgba(0,13,16,0.03)'
}

// ─── Results screen ───────────────────────────────────────────────────────────

type MetricData = { prefix: string; target: number; suffix: string; label: string }

const DELIVERABLES = [
  'Recommended realcx.ai package',
  'Estimated monthly investment',
  'ROI projection',
  'Implementation roadmap',
  'AI calling capacity recommendations',
]

function ResultsScreen({ onRestart, metrics }: { onRestart: () => void; metrics: MetricData[] }) {
  const [countsActive, setCountsActive] = useState(false)
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setCountsActive(true), 100)
    return () => clearTimeout(t)
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !name.trim()) return
    setFormState('submitting')
    setTimeout(() => setFormState('success'), 1600)
  }

  function CountUp({ prefix, target, suffix, delay }: { prefix: string; target: number; suffix: string; delay: number }) {
    const count = useCountUp(target, 1.4, delay, countsActive)
    return <>{prefix}{count}{suffix}</>
  }

  return (
    <motion.div
      key="results"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        style={{ marginBottom: 20 }}
      >
        <p style={{
          fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95',
          letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px',
        }}>
          Your custom realcx.ai plan is ready
        </p>
        <h2 style={{
          fontFamily: F, fontSize: 'clamp(2rem, 3.6vw, 3rem)', fontWeight: 700,
          color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.08,
          margin: '0 0 24px',
        }}>
          Based on your responses, <span style={{ color: '#bc7155' }}>here is the projected impact.</span>
        </h2>
        <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: 0, maxWidth: 640 }}>
          A personalized ROI estimate and pricing recommendation based on your lead volume and sales process.
        </p>
      </motion.div>

      {/* Metrics row — matching Business Impact section style */}
      <div style={{ marginBottom: 56 }}>
        <div className="rr-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1], delay: 0.15 + i * 0.09 }}
              style={{
                padding: '44px 28px 40px',
                borderRight: i < 3 ? '1px solid rgba(0,13,16,0.08)' : 'none',
              }}
            >
              <p style={{
                fontFamily: F,
                fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                fontWeight: 700,
                color: '#bc7155',
                letterSpacing: '-0.04em',
                lineHeight: 1,
                margin: '0 0 14px',
                fontVariantNumeric: 'tabular-nums',
              }}>
                <CountUp prefix={m.prefix} target={m.target} suffix={m.suffix} delay={0.2 + i * 0.1} />
              </p>
              <p style={{
                fontFamily: F,
                fontSize: 13,
                fontWeight: 600,
                color: '#000d10',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                margin: 0,
                lineHeight: 1.5,
              }}>
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lead capture — full width */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      >
        <AnimatePresence mode="wait">
          {formState !== 'success' ? (
            <motion.div
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="rr-grid-2">
                {/* Left — what you get */}
                <div>
                  <h3 style={{
                    fontFamily: F, fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', fontWeight: 700,
                    color: '#000d10', letterSpacing: '-0.015em', lineHeight: 1.2,
                    margin: '0 0 12px',
                  }}>
                    Get Your Detailed Pricing Plan
                  </h3>
                  <p style={{
                    fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61,
                    margin: '0 0 28px',
                  }}>
                    Enter your work email and we'll send:
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {DELIVERABLES.map((d, i) => (
                      <motion.div
                        key={d}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + i * 0.06, duration: 0.3 }}
                        style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                          <path d="M3 7l2.5 2.5L11 4" stroke="#bc7155" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span style={{ fontFamily: F, fontSize: 17, color: 'rgba(0,13,16,0.6)', lineHeight: 1.5 }}>
                          {d}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <button
                    onClick={onRestart}
                    aria-label="Retake assessment"
                    style={{
                      fontFamily: F, fontSize: 15, fontWeight: 500, color: 'rgba(0,13,16,0.3)',
                      background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                      display: 'flex', alignItems: 'center', gap: 6,
                      transition: 'color 0.2s', marginTop: 32,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#000d10' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(0,13,16,0.3)' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M8.5 3L4.5 7L8.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Retake assessment
                  </button>
                </div>

                {/* Right — form */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <label htmlFor="pricing-email" style={{
                      fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(0,13,16,0.35)',
                      letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8,
                    }}>
                      Work Email <span style={{ color: '#bc7155' }}>*</span>
                    </label>
                    <input
                      id="pricing-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      style={{ ...inputStyle }}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <div>
                      <label htmlFor="pricing-name" style={{
                        fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(0,13,16,0.35)',
                        letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8,
                      }}>
                        Name <span style={{ color: '#bc7155' }}>*</span>
                      </label>
                      <input
                        id="pricing-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        style={{ ...inputStyle }}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                      />
                    </div>
                    <div>
                      <label htmlFor="pricing-company" style={{
                        fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(0,13,16,0.35)',
                        letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8,
                      }}>
                        Company
                      </label>
                      <input
                        id="pricing-company"
                        type="text"
                        placeholder="Company name"
                        value={company}
                        onChange={e => setCompany(e.target.value)}
                        style={{ ...inputStyle }}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pricing-phone" style={{
                      fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(0,13,16,0.35)',
                      letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8,
                    }}>
                      Phone Number
                    </label>
                    <input
                      id="pricing-phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      style={{ ...inputStyle }}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    style={{
                      fontFamily: F, fontSize: 17, fontWeight: 700,
                      backgroundColor: '#bc7155', color: '#ffffff',
                      padding: '18px 32px', borderRadius: 1000,
                      border: 'none', cursor: formState === 'submitting' ? 'wait' : 'pointer',
                      marginTop: 8,
                      transition: 'opacity 0.2s',
                      opacity: formState === 'submitting' ? 0.7 : 1,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                    }}
                    onMouseEnter={e => { if (formState !== 'submitting') e.currentTarget.style.opacity = '0.85' }}
                    onMouseLeave={e => { if (formState !== 'submitting') e.currentTarget.style.opacity = '1' }}
                  >
                    {formState === 'submitting' ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                          style={{
                            width: 18, height: 18, borderRadius: '50%',
                            border: '2px solid transparent', borderTopColor: '#ffffff',
                          }}
                        />
                        Preparing your plan...
                      </>
                    ) : (
                      'Send My Custom Plan'
                    )}
                  </button>

                  <p style={{
                    fontFamily: F, fontSize: 13, color: 'rgba(0,13,16,0.22)', lineHeight: 1.5,
                    margin: '4px 0 0',
                  }}>
                    No spam. Unsubscribe anytime.
                  </p>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', textAlign: 'center',
                padding: '64px 0', gap: 20,
              }}
            >
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                backgroundColor: 'rgba(34,197,94,0.1)',
                border: '1.5px solid rgba(34,197,94,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <motion.svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <motion.path
                    d="M6 14.5L11.5 20L22 8"
                    stroke="#22C55E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.3, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  />
                </motion.svg>
              </div>

              <div>
                <h3 style={{
                  fontFamily: F, fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', fontWeight: 700,
                  color: '#000d10', letterSpacing: '-0.015em', lineHeight: 1.2,
                  margin: '0 0 10px',
                }}>
                  Pricing Plan On The Way
                </h3>
                <p style={{
                  fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.6,
                  margin: 0, maxWidth: 400,
                }}>
                  Check your inbox for your personalized recommendation and ROI breakdown.
                </p>
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginTop: 8,
                padding: '10px 20px',
                backgroundColor: 'rgba(0,13,16,0.03)',
                border: '1px solid rgba(0,13,16,0.06)',
                borderRadius: 1000,
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="3" width="12" height="9" rx="1.5" stroke="rgba(0,13,16,0.3)" strokeWidth="1.2"/>
                  <path d="M1 4.5L7 8.5L13 4.5" stroke="rgba(0,13,16,0.3)" strokeWidth="1.2"/>
                </svg>
                <span style={{ fontFamily: F, fontSize: 14, color: 'rgba(0,13,16,0.4)' }}>
                  Sent to {email}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function PricingSection() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(Array(TOTAL_STEPS).fill(null))
  const [phase, setPhase] = useState<Phase>('quiz')
  const finalAnswersRef = useRef<(number | null)[]>(Array(TOTAL_STEPS).fill(null))

  const current = STEPS[step]
  const selected = answers[step]

  const selectOption = useCallback((i: number) => {
    const next = [...answers]
    next[step] = i
    setAnswers(next)
    finalAnswersRef.current = next

    if (step < TOTAL_STEPS - 1) {
      setTimeout(() => setStep(s => s + 1), 380)
    } else {
      setTimeout(() => {
        setPhase('computing')
        setTimeout(() => setPhase('results'), 2400)
      }, 420)
    }
  }, [step, answers])

  const goBack = useCallback(() => {
    if (step > 0) setStep(s => s - 1)
  }, [step])

  const restart = useCallback(() => {
    setStep(0)
    setAnswers(Array(TOTAL_STEPS).fill(null))
    finalAnswersRef.current = Array(TOTAL_STEPS).fill(null)
    setPhase('quiz')
  }, [])

  return (
    <section id="pricing" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <PricingTiers />

        <div style={{ borderTop: '1px solid rgba(0,13,16,0.08)', paddingTop: 80 }}>
          <AnimatePresence mode="wait">
          {phase === 'quiz' && (
            <motion.div
              key="quiz-wrapper"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.36, ease: [0.25, 1, 0.5, 1] }}
            >
              <div style={{ marginBottom: 56 }}>
                <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 16px' }}>
                  Custom Pricing
                </p>
                <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 16px' }}>
                  See what realcx.ai could do{' '}
                  <span style={{ color: '#bc7155' }}>for your sales team.</span>
                </h2>
                <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: 0 }}>
                  Answer a few questions and receive a personalized ROI estimate based on your lead volume and sales process.
                </p>
              </div>

              {/* Progress indicator */}
              <div style={{ marginBottom: 48 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <p style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: 'rgba(0,13,16,0.5)', margin: 0, letterSpacing: '0.01em' }}>
                    Step {step + 1} of {TOTAL_STEPS}
                  </p>
                  {step > 0 && (
                    <button
                      onClick={goBack}
                      aria-label="Go back to previous step"
                      style={{
                        fontFamily: F, fontSize: 15, fontWeight: 500, color: 'rgba(0,13,16,0.4)',
                        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                        display: 'flex', alignItems: 'center', gap: 6,
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#000d10' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(0,13,16,0.4)' }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M8.5 3L4.5 7L8.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Back
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {Array.from({ length: TOTAL_STEPS }, (_, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 3,
                        borderRadius: 2,
                        backgroundColor: i <= step ? '#bc7155' : 'rgba(0,13,16,0.08)',
                        transition: 'background-color 0.4s ease',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Question */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: [0.25, 1, 0.5, 1] }}
                >
                  <h3 style={{
                    fontFamily: F, fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', fontWeight: 600,
                    color: '#000d10', letterSpacing: '-0.015em', lineHeight: 1.2,
                    margin: current.insight ? '0 0 14px' : '0 0 36px',
                  }}>
                    {current.question}
                  </h3>

                  {current.insight && (
                    <p style={{
                      fontFamily: F, fontSize: 17, color: 'rgba(0,13,16,0.38)', lineHeight: 1.61,
                      margin: '0 0 36px', maxWidth: 620,
                    }}>
                      {current.insight}
                    </p>
                  )}

                  {/* Option cards */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }} className="rr-grid-4">
                    {current.options.map((opt, i) => {
                      const isSelected = selected === i
                      return (
                        <button
                          key={opt}
                          onClick={() => selectOption(i)}
                          aria-label={opt}
                          aria-pressed={isSelected}
                          style={{
                            position: 'relative',
                            fontFamily: F,
                            fontSize: 18,
                            fontWeight: 600,
                            color: isSelected ? '#000d10' : 'rgba(0,13,16,0.65)',
                            backgroundColor: isSelected ? 'rgba(188,113,85,0.06)' : '#ffffff',
                            border: `1.5px solid ${isSelected ? '#bc7155' : 'rgba(0,13,16,0.1)'}`,
                            borderRadius: 0,
                            padding: '40px 28px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'all 0.22s cubic-bezier(0.25, 1, 0.5, 1)',
                            outline: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 14,
                            boxShadow: isSelected ? 'none' : '0 1px 4px rgba(0,13,16,0.04)',
                          }}
                          onMouseEnter={e => {
                            if (!isSelected) {
                              e.currentTarget.style.borderColor = 'rgba(188,113,85,0.4)'
                              e.currentTarget.style.backgroundColor = 'rgba(188,113,85,0.03)'
                              e.currentTarget.style.color = '#000d10'
                            }
                          }}
                          onMouseLeave={e => {
                            if (!isSelected) {
                              e.currentTarget.style.borderColor = 'rgba(0,13,16,0.1)'
                              e.currentTarget.style.backgroundColor = '#ffffff'
                              e.currentTarget.style.color = 'rgba(0,13,16,0.65)'
                            }
                          }}
                          onFocus={e => { e.currentTarget.style.borderColor = 'rgba(188,113,85,0.5)' }}
                          onBlur={e => { if (!isSelected) e.currentTarget.style.borderColor = 'rgba(0,13,16,0.08)' }}
                        >
                          <span style={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            border: `1.5px solid ${isSelected ? '#bc7155' : 'rgba(0,13,16,0.12)'}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            transition: 'border-color 0.22s ease',
                          }}>
                            <span style={{
                              width: 10,
                              height: 10,
                              borderRadius: '50%',
                              backgroundColor: '#bc7155',
                              transform: isSelected ? 'scale(1)' : 'scale(0)',
                              transition: 'transform 0.22s cubic-bezier(0.25, 1, 0.5, 1)',
                            }} />
                          </span>

                          <span style={{ letterSpacing: '-0.01em' }}>{opt}</span>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {phase === 'computing' && (
            <motion.div
              key="computing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 420, gap: 32 }}
            >
              <div style={{ position: 'relative', width: 72, height: 72 }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute', inset: 0,
                    borderRadius: '50%',
                    border: '2px solid transparent',
                    borderTopColor: '#bc7155',
                  }}
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute', inset: 8,
                    borderRadius: '50%',
                    border: '1.5px solid transparent',
                    borderTopColor: 'rgba(188,113,85,0.4)',
                  }}
                />
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute', inset: 20,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(188,113,85,0.12)',
                  }}
                />
              </div>

              <div style={{ textAlign: 'center' }}>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  style={{ fontFamily: F, fontSize: 'clamp(1.25rem, 2vw, 1.5rem)', fontWeight: 600, color: '#000d10', letterSpacing: '-0.015em', margin: '0 0 10px' }}
                >
                  Calculating your ROI estimate
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  style={{ fontFamily: F, fontSize: 17, color: 'rgba(0,13,16,0.38)', margin: 0 }}
                >
                  Analyzing lead volume, team capacity, and response patterns
                </motion.p>
              </div>

              <div style={{ width: 240, height: 3, borderRadius: 2, backgroundColor: 'rgba(0,13,16,0.06)', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.1, ease: [0.25, 1, 0.5, 1] }}
                  style={{ height: '100%', backgroundColor: '#bc7155', borderRadius: 2 }}
                />
              </div>
            </motion.div>
          )}

          {phase === 'results' && (
            <ResultsScreen onRestart={restart} metrics={computeMetrics(finalAnswersRef.current)} />
          )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
