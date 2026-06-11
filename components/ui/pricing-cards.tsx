'use client'

import { Check, MoveRight, PhoneCall } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const F = 'var(--font-instrument-sans),"Instrument Sans",sans-serif'

type Plan = {
  tier: string
  amount: string
  sub: string
  features: string[]
  cta: string
  featured: boolean
}

interface PricingCardsProps {
  plans: Plan[]
}

export function PricingCards({ plans }: PricingCardsProps) {
  return (
    <div className="w-full">
      {/* ── Header ── */}
      <div style={{ marginBottom: '3.5rem' }}>
        <h2 style={{
          fontFamily: F, fontWeight: 400, color: '#1A2744',
          lineHeight: 1.08, letterSpacing: '-0.03em',
          fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: '1rem',
        }}>
          Transparent pricing.{' '}
          <span style={{ color: '#C9A86C' }}>Real ROI.</span>
        </h2>
        <p style={{
          fontFamily: F, fontSize: '16px', fontWeight: 400,
          lineHeight: 1.6, letterSpacing: '-0.01em', color: '#374766',
          maxWidth: '38rem', margin: 0,
        }}>
          All plans include unlimited AI conversations, CRM sync, and full support. No per-minute call charges. No hidden fees.
        </p>
      </div>

      {/* ── Cards ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <Card
            key={plan.tier}
            className={plan.featured ? 'shadow-xl' : ''}
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(26,39,68,0.09)',
              borderRadius: '20px',
            }}
          >
            <CardHeader style={{ padding: '2rem 2rem 1.25rem' }}>
              {/* Tier label */}
              <span style={{
                fontFamily: F, fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.16em', textTransform: 'uppercase' as const,
                color: '#7A8AA6', display: 'block', marginBottom: '0.875rem',
              }}>
                {plan.tier}
              </span>

              {/* Price */}
              <CardTitle style={{ border: 'none', padding: 0 }}>
                <div className="flex flex-row items-end gap-2">
                  <span style={{
                    fontFamily: F, fontSize: '2.25rem', fontWeight: 700,
                    color: '#1A2744', letterSpacing: '-0.04em', lineHeight: 1,
                  }}>
                    {plan.amount}
                  </span>
                </div>
              </CardTitle>

              {/* Sub-label */}
              <CardDescription style={{
                fontFamily: F, fontSize: '13px',
                color: '#7A8AA6', marginTop: '0.25rem',
              }}>
                {plan.sub}
              </CardDescription>
            </CardHeader>

            <CardContent style={{ padding: '0 2rem 2rem' }}>
              {/* Divider */}
              <div style={{
                height: '1px',
                backgroundColor: 'rgba(26,39,68,0.08)',
                marginBottom: '1.5rem',
              }} />

              <div className="flex flex-col gap-6">
                {/* Features */}
                <ul className="flex flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex flex-row gap-3 items-start">
                      <Check
                        size={14}
                        style={{ color: '#C9A86C', marginTop: '3px', flexShrink: 0 }}
                        strokeWidth={2.5}
                      />
                      <span style={{
                        fontFamily: F, fontSize: '13px', lineHeight: 1.55,
                        color: '#374766',
                      }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                {plan.tier === 'Enterprise' ? (
                  <button
                    style={{
                      fontFamily: F, width: '100%', padding: '0.875rem',
                      borderRadius: '12px', fontSize: '13px', fontWeight: 600,
                      letterSpacing: '0.04em', textTransform: 'uppercase' as const,
                      cursor: 'pointer', transition: 'opacity 0.2s',
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(26,39,68,0.15)',
                      color: '#1A2744',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    }}
                  >
                    {plan.cta}
                    <PhoneCall size={14} />
                  </button>
                ) : (
                  <button
                    style={{
                      fontFamily: F, width: '100%', padding: '0.875rem',
                      borderRadius: '12px', fontSize: '13px', fontWeight: 600,
                      letterSpacing: '0.04em', textTransform: 'uppercase' as const,
                      cursor: 'pointer', transition: 'opacity 0.2s',
                      backgroundColor: plan.featured ? '#1A2744' : 'transparent',
                      border: plan.featured ? 'none' : '1px solid rgba(26,39,68,0.15)',
                      color: plan.featured ? '#FFFFFF' : '#1A2744',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    }}
                  >
                    {plan.cta}
                    <MoveRight size={14} />
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
