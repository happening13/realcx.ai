'use client'

import { useRef, useState, useCallback } from 'react'
import { Zap, Radio, RotateCcw, Building2, Calendar, Target, CalendarCheck, ArrowLeft, ArrowRight } from 'lucide-react'

const F = 'var(--font-instrument-sans),"Instrument Sans",sans-serif'

const CARD_W = 300 // px — snap unit width
const GAP    = 16  // px — gap between cards

const items = [
  {
    icon: Zap,
    title: 'Portal & Website Lead Response',
    body: 'Auto-call every inquiry from MagicBricks, 99acres, Housing.com, or your website within 60 seconds. Qualify intent, capture preferences, and book site visits before the lead calls your competitor.',
  },
  {
    icon: Radio,
    title: 'High-Volume Launch Calling',
    body: 'When you release a new project and leads flood in, realcx.ai scales instantly, handling thousands of simultaneous calls with perfect consistency and capturing complete data from every conversation.',
  },
  {
    icon: RotateCcw,
    title: 'Long-Cycle Investor Follow-Up',
    body: 'Real estate decisions take months. realcx.ai runs intelligent nurture sequences: checking in, sharing new inventory, and re-qualifying prospects as their situation evolves.',
  },
  {
    icon: Building2,
    title: 'Property Management & Tenant Queries',
    body: 'Handle inbound tenant inquiries, maintenance requests, lease renewal conversations, and rental property tours, with automated scheduling and full documentation of every interaction.',
  },
  {
    icon: Calendar,
    title: 'Site Visit Scheduling & Follow-Up',
    body: 'Convert interested prospects into booked site visits without manual coordination. RealCX.ai schedules appointments, sends reminders, answers pre-visit questions, and follows up automatically to maximize attendance.',
  },
  {
    icon: Target,
    title: 'Missed Lead Recovery',
    body: 'Thousands of leads go cold simply because nobody followed up. RealCX.ai automatically reconnects with dormant prospects, re-qualifies interest, and surfaces opportunities your team would otherwise miss.',
  },
  {
    icon: CalendarCheck,
    title: 'Site Visit Booking & Confirmation',
    body: 'From qualification to appointment, RealCX.ai handles scheduling, reminders, confirmations, and rescheduling automatically, ensuring your sales team spends less time coordinating and more time closing.',
  },
]

export function UseCasesSimple() {
  const [hovered, setHovered]   = useState<number | null>(null)
  const [current, setCurrent]   = useState(0)
  const scrollRef                = useRef<HTMLDivElement>(null)

  const onScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const idx = Math.round(el.scrollLeft / (CARD_W + GAP))
    setCurrent(Math.min(idx, items.length - 1))
  }, [])

  const scrollTo = (idx: number) => {
    scrollRef.current?.scrollTo({
      left: idx * (CARD_W + GAP),
      behavior: 'smooth',
    })
    setCurrent(idx)
  }

  return (
    <div>
      {/* ── Pagination row ── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        gap: '0.5rem', marginBottom: '1.25rem',
      }}>
        {[
          { dir: -1, Icon: ArrowLeft,  disabled: current === 0 },
          { dir:  1, Icon: ArrowRight, disabled: current === items.length - 1 },
        ].map(({ dir, Icon, disabled }) => (
          <button
            key={dir}
            onClick={() => !disabled && scrollTo(current + dir)}
            style={{
              width: '40px', height: '40px',
              borderRadius: '10px',
              backgroundColor: '#1A2744',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: disabled ? 'default' : 'pointer',
              opacity: disabled ? 0.35 : 1,
              transition: 'opacity 0.2s',
              flexShrink: 0,
            }}
          >
            <Icon size={16} style={{ color: '#FFFFFF' }} />
          </button>
        ))}
      </div>

      {/* ── Scroll container ── */}
      <div
        ref={scrollRef}
        onScroll={onScroll}
        style={{
          display: 'flex',
          gap: `${GAP}px`,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch',
          paddingTop: '8px',
          paddingBottom: '8px',
          marginTop: '-8px',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        } as React.CSSProperties}
      >
        {items.map(({ icon: Icon, title, body }, i) => {
          const isHovered = hovered === i
          return (
            <div
              key={title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                flexShrink: 0,
                width: `${CARD_W}px`,
                scrollSnapAlign: 'start',
                backgroundColor: '#FFFFFF',
                border: `1px solid ${isHovered ? 'rgba(26,39,68,0.20)' : 'rgba(26,39,68,0.09)'}`,
                borderRadius: '16px',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                cursor: 'default',
                transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                transition: 'border-color 0.25s cubic-bezier(0.25,1,0.5,1), transform 0.25s cubic-bezier(0.25,1,0.5,1)',
              }}
            >
              {/* Icon */}
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                backgroundColor: isHovered ? '#1A2744' : 'rgba(26,39,68,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.25s',
              }}>
                <Icon
                  size={16}
                  style={{ color: isHovered ? '#FFFFFF' : '#7A8AA6', transition: 'color 0.25s' }}
                  strokeWidth={1.75}
                />
              </div>

              {/* Text */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h3 style={{
                  fontFamily: F, fontSize: '1rem', fontWeight: 600,
                  color: '#1A2744', lineHeight: 1.5, letterSpacing: '-0.011em', margin: 0,
                }}>
                  {title}
                </h3>
                <p style={{
                  fontFamily: F, fontSize: '14px', fontWeight: 400,
                  color: '#374766', lineHeight: 1.5, margin: 0,
                }}>
                  {body}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
