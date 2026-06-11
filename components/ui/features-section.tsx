'use client'

import { Card } from '@/components/ui/card'
import { Zap, Radio, RotateCcw, Building2, Check, PhoneCall, MessageSquare, Calendar } from 'lucide-react'

const F = 'var(--font-instrument-sans),"Instrument Sans",sans-serif'

/* ─── Illustrations ───────────────────────────────────────────────────────── */

function LeadCaptureIllustration() {
  return (
    <Card className="mt-8 p-4 border-[rgba(26,39,68,0.09)]">
      {/* header */}
      <div className="flex items-center justify-between mb-3">
        <span style={{ fontFamily: F, fontSize: '11px', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.08em', textTransform: 'uppercase', backgroundColor: '#1A2744', padding: '3px 8px', borderRadius: '6px' }}>
          New Lead
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: F, fontSize: '10px', color: '#2D5A3D', backgroundColor: 'rgba(45,90,61,0.08)', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2D5A3D', display: 'inline-block', animation: 'pulse 1.4s infinite' }} />
          Live
        </span>
      </div>
      {/* fields */}
      {[
        { label: 'Name',    val: 'Priya Sharma'    },
        { label: 'Source',  val: 'MagicBricks'     },
        { label: 'Project', val: 'Lodha Palava'    },
        { label: 'Phone',   val: '+91 98200 44312' },
      ].map(f => (
        <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(26,39,68,0.06)' }}>
          <span style={{ fontFamily: F, fontSize: '11px', color: '#7A8AA6' }}>{f.label}</span>
          <span style={{ fontFamily: F, fontSize: '11px', fontWeight: 600, color: '#1A2744' }}>{f.val}</span>
        </div>
      ))}
      {/* trigger */}
      <div style={{ marginTop: '10px', padding: '8px 10px', backgroundColor: 'rgba(201,168,108,0.08)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <PhoneCall size={11} style={{ color: '#C9A86C', flexShrink: 0 }} />
        <span style={{ fontFamily: F, fontSize: '11px', color: '#374766' }}>Calling in 48 seconds…</span>
      </div>
    </Card>
  )
}

function LaunchCampaignIllustration() {
  return (
    <div aria-hidden className="relative mt-8">
      <Card className="p-4 border-[rgba(26,39,68,0.09)]">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontFamily: F, fontSize: '12px', fontWeight: 600, color: '#1A2744' }}>Launch Campaign</span>
          <span style={{ fontFamily: F, fontSize: '10px', color: '#2D5A3D', backgroundColor: 'rgba(45,90,61,0.08)', padding: '3px 8px', borderRadius: '6px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>Active</span>
        </div>
        {/* call bars */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '44px', marginBottom: '12px' }}>
          {[60, 80, 50, 100, 70, 90, 55, 85, 65, 75].map((h, i) => (
            <div key={i} style={{ flex: 1, borderRadius: '3px', backgroundColor: i % 3 === 0 ? '#1A2744' : 'rgba(26,39,68,0.12)', height: `${h}%` }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {[{ val: '∞', label: 'Concurrent' }, { val: '100%', label: 'Coverage' }, { val: '< 60s', label: 'Response' }].map(m => (
            <div key={m.label} style={{ textAlign: 'center' as const }}>
              <p style={{ fontFamily: F, fontSize: '14px', fontWeight: 700, color: '#1A2744', letterSpacing: '-0.03em', lineHeight: 1 }}>{m.val}</p>
              <p style={{ fontFamily: F, fontSize: '10px', color: '#7A8AA6', marginTop: '2px' }}>{m.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function NurtureIllustration() {
  return (
    <div aria-hidden className="mt-8">
      <Card className="p-4 border-[rgba(26,39,68,0.09)]">
        <div style={{ fontFamily: F, fontSize: '11px', fontWeight: 600, color: '#7A8AA6', letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: '10px' }}>Nurture Sequence</div>
        {[
          { day: 'Day 1',  label: 'Initial call completed',    done: true  },
          { day: 'Day 3',  label: 'WhatsApp follow-up sent',   done: true  },
          { day: 'Day 7',  label: 'Re-engagement call',        done: false },
          { day: 'Day 14', label: 'New inventory update',      done: false },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 0', borderBottom: i < 3 ? '1px solid rgba(26,39,68,0.06)' : 'none' }}>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0, backgroundColor: item.done ? '#1A2744' : 'rgba(26,39,68,0.07)', border: `1.5px solid ${item.done ? '#1A2744' : 'rgba(26,39,68,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {item.done && <Check size={9} style={{ color: '#fff' }} />}
            </div>
            <span style={{ flex: 1, fontFamily: F, fontSize: '11px', color: item.done ? '#374766' : '#7A8AA6' }}>{item.label}</span>
            <span style={{ fontFamily: 'monospace', fontSize: '10px', color: '#7A8AA6', letterSpacing: '0.06em' }}>{item.day}</span>
          </div>
        ))}
      </Card>
    </div>
  )
}

function PropertyMgmtIllustration() {
  return (
    <div aria-hidden className="mt-8">
      <Card className="p-4 border-[rgba(26,39,68,0.09)]">
        <div style={{ fontFamily: F, fontSize: '11px', fontWeight: 600, color: '#7A8AA6', letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: '10px' }}>Query Resolution</div>
        {/* chat bubbles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
          <div style={{ alignSelf: 'flex-start', backgroundColor: 'rgba(26,39,68,0.05)', borderRadius: '10px 10px 10px 2px', padding: '8px 12px', maxWidth: '80%' }}>
            <p style={{ fontFamily: F, fontSize: '11px', color: '#1A2744' }}>Maintenance request — AC not working</p>
          </div>
          <div style={{ alignSelf: 'flex-end', backgroundColor: '#1A2744', borderRadius: '10px 10px 2px 10px', padding: '8px 12px', maxWidth: '80%' }}>
            <p style={{ fontFamily: F, fontSize: '11px', color: '#fff' }}>Logged & technician scheduled for tomorrow 10 AM</p>
          </div>
        </div>
        {/* stats */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {[{ val: '24/7', label: 'Available' }, { val: '80%', label: 'Auto-Resolved' }].map(m => (
            <div key={m.label} style={{ flex: 1, padding: '8px', backgroundColor: 'rgba(201,168,108,0.07)', borderRadius: '8px', textAlign: 'center' as const }}>
              <p style={{ fontFamily: F, fontSize: '16px', fontWeight: 700, color: '#1A2744', letterSpacing: '-0.03em', lineHeight: 1 }}>{m.val}</p>
              <p style={{ fontFamily: F, fontSize: '10px', color: '#7A8AA6', marginTop: '2px' }}>{m.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

/* ─── Use cases data ──────────────────────────────────────────────────────── */

const useCases = [
  {
    icon: Zap,
    tag: 'Inbound Qualification',
    title: 'Portal & Website Lead Response',
    body: 'Auto-call every inquiry from MagicBricks, 99acres, Housing.com, or your website within 60 seconds. Qualify intent, capture preferences, and book site visits before the lead calls your competitor.',
    illustration: <LeadCaptureIllustration />,
  },
  {
    icon: Radio,
    tag: 'New Launch Campaigns',
    title: 'High-Volume Launch Calling',
    body: 'When you release a new project and leads flood in, realcx.ai scales instantly — handling thousands of simultaneous calls with perfect consistency and capturing complete data from every conversation.',
    illustration: <LaunchCampaignIllustration />,
  },
  {
    icon: RotateCcw,
    tag: 'Lead Nurture',
    title: 'Long-Cycle Investor Follow-Up',
    body: 'Real estate decisions take months. realcx.ai runs intelligent nurture sequences — checking in, sharing new inventory, and re-qualifying prospects as their situation evolves — so your team only calls when the timing is right.',
    illustration: <NurtureIllustration />,
  },
  {
    icon: Building2,
    tag: 'Resale & Rental',
    title: 'Property Management & Tenant Queries',
    body: 'Handle inbound tenant inquiries, maintenance requests, lease renewal conversations, and rental property tours — with automated scheduling and full documentation of every interaction.',
    illustration: <PropertyMgmtIllustration />,
  },
]

/* ─── Section ─────────────────────────────────────────────────────────────── */

export function UseCasesSection() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {useCases.map((uc) => {
        const Icon = uc.icon
        return (
          <Card key={uc.tag} variant="soft" className="p-6">
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(26,39,68,0.06)', border: '1px solid rgba(26,39,68,0.09)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon size={16} style={{ color: '#1A2744' }} strokeWidth={1.75} />
            </div>
            <p style={{ fontFamily: F, fontSize: '10px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A86C', marginTop: '1.25rem', marginBottom: '0.375rem' }}>
              {uc.tag}
            </p>
            <h3 style={{ fontFamily: F, fontSize: '1.0625rem', fontWeight: 600, color: '#1A2744', letterSpacing: '-0.02em', lineHeight: 1.3, marginBottom: '0.5rem' }}>
              {uc.title}
            </h3>
            <p style={{ fontFamily: F, fontSize: '13px', color: '#7A8AA6', lineHeight: 1.65 }}>
              {uc.body}
            </p>
            {uc.illustration}
          </Card>
        )
      })}
    </div>
  )
}
