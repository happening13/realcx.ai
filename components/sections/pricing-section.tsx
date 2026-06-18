'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const F = 'HelveticaNowDisplay, var(--font-inter), ui-sans-serif, system-ui, sans-serif'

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

const QUIZ: { q: string; opts: string[]; weights: number[] }[] = [
  { q: 'How many units do you sell per month?', opts: ['Under 50', '50 – 200', '200+'], weights: [0, 1, 2] },
  { q: 'How many sales agents on your team?',   opts: ['1 – 5', '5 – 20', '20+'],       weights: [0, 1, 2] },
  { q: 'How many inbound leads per month?',     opts: ['Under 500', '500 – 2,000', '2,000+'], weights: [0, 1, 2] },
]

const TRUST_BADGES = [
  { label: 'TRAI Compliant',  icon: '✓' },
  { label: 'DND Verified',    icon: '✓' },
  { label: 'SOC 2 Type II',   icon: '✓' },
  { label: 'ISO 27001',       icon: '✓' },
  { label: 'SSL Encrypted',   icon: '✓' },
]

function CheckIcon({ color = '#C9A86C' }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="7" cy="7" r="6.5" stroke={color} strokeOpacity="0.3"/>
      <path d="M4 7l2 2 4-4" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default function PricingSection() {
  const [region, setRegion] = useState<Region>('IND')
  const [quizOpen, setQuizOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [recommended, setRecommended] = useState<number | null>(null)

  const plans = PRICING[region]
  const sym = CURRENCY_SYMBOL[region]

  const handleAnswer = (weight: number) => {
    const next = [...answers, weight]
    if (step < QUIZ.length - 1) {
      setAnswers(next)
      setStep(s => s + 1)
    } else {
      const total = next.reduce((a, b) => a + b, 0)
      const rec = total <= 1 ? 0 : total <= 4 ? 1 : 2
      setRecommended(rec)
      setAnswers(next)
      setStep(QUIZ.length)
    }
  }

  const resetQuiz = () => { setStep(0); setAnswers([]); setRecommended(null); setQuizOpen(false) }

  return (
    <section id="pricing" style={{ backgroundColor: '#0f0f1c', padding: '120px 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <div style={{ marginBottom: 48 }}>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 16px' }}>
            Pricing
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 16px' }}>
            Simple, transparent pricing.
          </h2>
          <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 32px' }}>
            7-day free trial on every plan. No credit card required.
          </p>

          {/* Region switcher */}
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 1000, padding: 4,
            gap: 2, border: '1px solid rgba(255,255,255,0.1)',
          }}>
            {(['IND', 'UAE', 'USA'] as Region[]).map(r => (
              <button
                key={r}
                onClick={() => { setRegion(r); setRecommended(null) }}
                style={{
                  fontFamily: F, fontSize: 17, fontWeight: region === r ? 700 : 400,
                  padding: '11px 22px', borderRadius: 1000, border: 'none', cursor: 'pointer',
                  backgroundColor: region === r ? '#ffffff' : 'transparent',
                  color: region === r ? '#000d10' : '#8e8e95',
                  transition: 'all 0.2s',
                }}
              >
                {r === 'IND' ? '🇮🇳 India' : r === 'UAE' ? '🇦🇪 UAE' : '🇺🇸 USA'}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, marginBottom: 32 }}>
          {plans.map((plan, i) => {
            const isRec = recommended === i
            const isPopular = plan.popular
            const highlighted = isRec || (recommended === null && isPopular)
            return (
              <div
                key={plan.id}
                style={{
                  borderRadius: 0,
                  border: `1px solid ${highlighted ? '#bc7155' : 'rgba(255,255,255,0.08)'}`,
                  backgroundColor: highlighted ? '#151623' : '#0f0f1c',
                  padding: '32px 28px',
                  display: 'flex', flexDirection: 'column',
                  position: 'relative',
                  transition: 'all 0.3s',
                }}
              >
                {(isRec || isPopular) && (
                  <div style={{
                    position: 'absolute', top: -14, left: 28,
                    backgroundColor: '#bc7155', color: '#ffffff',
                    fontFamily: F, fontSize: 13, fontWeight: 700,
                    letterSpacing: '0.06em', textTransform: 'uppercase',
                    padding: '4px 14px', borderRadius: 1000,
                    whiteSpace: 'nowrap',
                  }}>
                    {isRec ? '★ Recommended' : 'Most Popular'}
                  </div>
                )}

                <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 6px' }}>
                  {plan.name}
                </p>
                <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 24px' }}>
                  {plan.tagline}
                </p>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                  <span style={{ fontFamily: F, fontSize: 17, color: '#d5d3d4' }}>{sym}</span>
                  <span style={{ fontFamily: F, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1 }}>
                    {plan.price}
                  </span>
                  <span style={{ fontFamily: F, fontSize: 17, color: '#8e8e95' }}>{plan.period}</span>
                </div>
                <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: '0 0 24px' }}>
                  + {plan.setupFee}
                </p>

                <div style={{
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 0, padding: '12px 16px', marginBottom: 24,
                }}>
                  <p style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#ffffff', margin: '0 0 4px' }}>
                    {plan.minutes.toLocaleString()} minutes / month included
                  </p>
                  <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: 0, lineHeight: 1.61 }}>
                    Overage: {plan.overage} · {plan.bookingFee}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: plan.extras.length ? 20 : 0 }}>
                  {COMMON_FEATURES.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <CheckIcon color="#d5d3d4" />
                      <span style={{ fontFamily: F, fontSize: 17, color: '#d5d3d4', lineHeight: 1.61 }}>{f}</span>
                    </div>
                  ))}
                </div>

                {plan.extras.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.07)', marginBottom: 0 }}>
                    {plan.extras.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <CheckIcon color="#bc7155" />
                        <span style={{ fontFamily: F, fontSize: 17, color: '#d5d3d4', lineHeight: 1.61 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                )}

                <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: '20px 0 24px' }}>
                  {plan.contract}
                </p>

                <a
                  href={plan.enterprise ? '#contact' : '/demo'}
                  style={{
                    fontFamily: F, fontSize: 17, fontWeight: 700,
                    textDecoration: 'none', textAlign: 'center',
                    padding: '15px 22px', borderRadius: 1000,
                    display: 'block', marginTop: 'auto',
                    backgroundColor: highlighted ? '#bc7155' : 'transparent',
                    color: '#ffffff',
                    border: highlighted ? 'none' : '1px solid rgba(255,255,255,0.25)',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.82' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
                >
                  {plan.enterprise ? 'Talk to sales' : 'Start free trial'}
                </a>
              </div>
            )
          })}
        </div>

        {/* Plan recommender */}
        <div style={{
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 0, overflow: 'hidden',
          marginBottom: 64,
        }}>
          <button
            onClick={() => { setQuizOpen(o => !o); if (!quizOpen) resetQuiz(); setQuizOpen(true) }}
            aria-expanded={quizOpen}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '18px 24px', backgroundColor: '#151623',
              border: 'none', cursor: 'pointer', gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#bc7155" strokeWidth="1.5"/>
                <path d="M12 8v5M12 16v.5" stroke="#bc7155" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#ffffff' }}>
                Not sure which plan fits? Answer 3 quick questions.
              </span>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
              style={{ transform: quizOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.25s', flexShrink: 0 }}>
              <path d="M4 6l4 4 4-4" stroke="#8e8e95" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <AnimatePresence initial={false}>
            {quizOpen && (
              /* scaleY from top — GPU-compositable, no layout thrash */
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                exit={{ opacity: 0, scaleY: 0 }}
                transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
                style={{ overflow: 'hidden', transformOrigin: 'top' }}
              >
                <div style={{ padding: '28px 24px', backgroundColor: '#0f0f1c' }}>
                  {step < QUIZ.length ? (
                    <div>
                      <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: '0 0 12px' }}>
                        Question {step + 1} of {QUIZ.length}
                      </p>
                      <p style={{ fontFamily: F, fontSize: 23, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', margin: '0 0 20px', lineHeight: 1.2 }}>
                        {QUIZ[step].q}
                      </p>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        {QUIZ[step].opts.map((opt, oi) => (
                          <button
                            key={opt}
                            onClick={() => handleAnswer(QUIZ[step].weights[oi])}
                            style={{
                              fontFamily: F, fontSize: 17, color: '#ffffff',
                              backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.2)',
                              borderRadius: 1000, padding: '11px 22px', cursor: 'pointer',
                              transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#ffffff'; (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#ffffff'; (e.currentTarget as HTMLButtonElement).style.color = '#000d10' }}
                            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.2)'; (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = '#ffffff' }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                      <div>
                        <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: '0 0 6px' }}>Based on your answers</p>
                        <p style={{ fontFamily: F, fontSize: 23, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', margin: 0, lineHeight: 1.2 }}>
                          We recommend the <span style={{ color: '#bc7155' }}>
                            {recommended !== null ? plans[recommended].name : ''} plan
                          </span> for you.
                        </p>
                      </div>
                      <button onClick={resetQuiz}
                        style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 1000, padding: '11px 22px', cursor: 'pointer' }}>
                        Retake quiz
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 80 }}>
          {TRUST_BADGES.map(b => (
            <div key={b.label} style={{
              display: 'flex', alignItems: 'center', gap: 7,
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 1000, padding: '9px 18px',
            }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l2.5 2.5L10 3.5" stroke="#bc7155" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#d5d3d4' }}>{b.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
