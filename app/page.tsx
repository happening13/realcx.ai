'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlowyWavesHero } from '@/components/ui/glowy-waves-hero-shadcnui'
import { NavTabs } from '@/components/ui/nav-header'
import { PricingCards } from '@/components/ui/pricing-cards'
import { UseCasesSimple } from '@/components/ui/use-cases-simple'
import {
  Zap, Brain, Link2, Target, Clock,
  MessageSquare, Users, Building2,
  ArrowRight, Star, Mic, Calendar, RotateCcw,
  TrendingUp, Radio, Check,
  PhoneCall, Inbox,
} from 'lucide-react'

// ─── Scroll reveal ────────────────────────────────────────────────────────────

function RevealDiv({
  style, children, delay = 0, className,
}: {
  style?: React.CSSProperties; children: React.ReactNode; delay?: number; className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(28px)'
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = `opacity 0.72s ${delay}ms cubic-bezier(0.32,0.72,0,1), transform 0.72s ${delay}ms cubic-bezier(0.32,0.72,0,1)`
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
        obs.disconnect()
      }
    }, { threshold: 0.10 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} style={style} className={className}>{children}</div>
}

// ─── Design tokens ────────────────────────────────────────────────────────────

const COSMOS: React.CSSProperties = { fontFamily: 'var(--font-instrument-sans), "Instrument Sans", sans-serif' }

const H2: React.CSSProperties = {
  ...COSMOS, fontWeight: 400, color: '#1A2744',
  lineHeight: 1.08, letterSpacing: '-0.03em',
  fontSize: 'clamp(2rem, 3.5vw, 2.875rem)',
}

const LABEL: React.CSSProperties = {
  ...COSMOS, fontSize: '11px', fontWeight: 600,
  letterSpacing: '0.12em', textTransform: 'uppercase' as const, color: '#C9A86C',
}

const BODY: React.CSSProperties = {
  ...COSMOS, fontSize: '16px', fontWeight: 400,
  lineHeight: 1.6, letterSpacing: '-0.01em', color: '#374766',
}

function IconBox({ icon: Icon }: { icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }> }) {
  return (
    <div style={{
      width: '36px', height: '36px',
      backgroundColor: 'rgba(26,39,68,0.06)', border: '1px solid rgba(26,39,68,0.09)',
      borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <Icon size={16} style={{ color: '#1A2744' }} />
    </div>
  )
}

function ArrowCircle({ onDark = false }: { onDark?: boolean }) {
  return (
    <span style={{
      width: '30px', height: '30px', borderRadius: '50%',
      backgroundColor: onDark ? 'rgba(26,39,68,0.12)' : 'rgba(255,255,255,0.20)',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <ArrowRight size={13} />
    </span>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const capabilities = [
  { icon: Zap,        title: 'Sub-60 Second Response',     body: 'realcx.ai calls every new lead within 60 seconds of registration, including weekends, 2 AM, and peak campaign spikes. First mover advantage, guaranteed.' },
  { icon: Mic,        title: 'Natural Voice Conversations', body: 'Our AI speaks Hindi, English, and regional languages with low latency and human-like cadence. No robotic prompts. No IVR trees. Real conversations that build trust.' },
  { icon: Brain,      title: 'Intelligent Lead Scoring',   body: 'Every call extracts intent signals (budget, timeline, decision authority) and generates a qualification score that tells your team exactly who to call back first.' },
  { icon: Link2,      title: 'Seamless CRM Integration',   body: 'Bi-directional sync with Salesforce, Zoho, LeadSquared, and custom stacks. Call notes, scores, transcripts, and action items auto-populate. Zero manual entry.' },
  { icon: Calendar,   title: 'Automated Appointment Booking', body: "The AI books site visits, video calls, and phone consultations directly into your agents' calendars, with confirmation messages sent via WhatsApp or SMS." },
  { icon: RotateCcw,  title: 'Smart Follow-Up Sequences',  body: 'Leads not ready today are entered into intelligent nurture flows: scheduled callbacks, drip messages, and re-engagement triggers based on behaviour signals.' },
  { icon: Users,      title: 'Warm Human Handoff',         body: 'When a prospect needs a human, realcx.ai transfers the call with full context (conversation summary, lead score, and key facts) so your agent never starts from scratch.' },
  { icon: TrendingUp, title: 'Analytics & Call Disposition', body: 'Real-time dashboards show call volumes, qualification rates, response times, and conversion funnels. Optimise campaigns based on what the data actually shows.' },
  { icon: Radio,      title: 'Outbound Campaign Dialler',  body: 'Run high-volume outbound calling campaigns for new launches, re-engagement, and portfolio upsell, with smart retry logic and DND compliance built in.' },
]

const howSteps = [
  { num: '01', title: 'Lead Arrives from Any Source', body: 'Whether from your website, property portal, Facebook ad, or CRM import: realcx.ai detects the new lead and triggers an outbound call within 60 seconds, day or night.' },
  { num: '02', title: 'AI Conducts a Full Conversation', body: 'The voice agent holds a natural, human-like call in Hindi, English, or regional languages, asking about budget, timeline, configuration preferences, and buying intent with no script rigidity.' },
  { num: '03', title: 'Data Captured, CRM Updated', body: 'Every data point from the call (lead score, budget range, intent signal, preferred contact time) is extracted and synced automatically into your CRM. No manual entry.' },
  { num: '04', title: 'Hot Leads Routed to Your Team', body: 'High-intent prospects are flagged, appointments are booked directly into agent calendars, and warm handoffs to human agents happen with full call context preserved.' },
  { num: '05', title: 'Nurture Sequences Continue Automatically', body: 'For leads not yet ready, realcx.ai schedules follow-up calls, sends property links via WhatsApp, and re-engages based on behavior signals, so no opportunity is ever lost.' },
]

const pricingPlans = [
  {
    tier: 'Starter', amount: '₹18,000', sub: 'per month · billed annually',
    features: ['Up to 500 AI calls / month', 'Hindi + English voice agents', 'Lead qualification & scoring', '1 CRM integration', 'Appointment booking', 'Call transcripts & summaries', 'Email support'],
    cta: 'Get Started', featured: false,
  },
  {
    tier: 'Growth', amount: '₹42,000', sub: 'per month · billed annually',
    features: ['Up to 2,500 AI calls / month', 'Hindi, English + 3 regional languages', 'Advanced lead scoring + intent detection', '3 CRM integrations + WhatsApp', 'Outbound campaign dialler', 'Warm human handoff', 'Analytics dashboard', 'Dedicated onboarding manager'],
    cta: 'Book a Demo', featured: true,
  },
  {
    tier: 'Enterprise', amount: 'Custom', sub: 'tailored to your volume & stack',
    features: ['Unlimited AI calls', 'All languages including Indic scripts', 'Custom conversation flows & personas', 'Unlimited CRM & API integrations', 'On-premise deployment option', 'SLA-backed uptime guarantee', 'Dedicated success team'],
    cta: 'Talk to Sales', featured: false,
  },
]

const faqItems = [
  { q: 'How human does the AI voice actually sound?', a: 'realcx.ai uses state-of-the-art neural text-to-speech with sub-300ms response latency, making conversations feel genuinely natural. The AI handles interruptions, silence, topic changes, and nuanced responses, not just a scripted IVR. Most leads don\'t realise they\'re speaking to an AI unless told.' },
  { q: 'Which languages does realcx.ai support?', a: 'We support Hindi, English, Marathi, Tamil, Telugu, Kannada, and Bengali, with more Indic languages in development. Growth and Enterprise plans support multilingual switching mid-conversation, so agents can meet leads in their preferred language automatically.' },
  { q: 'How does it integrate with our existing CRM?', a: 'We have native integrations with Salesforce, Zoho CRM, LeadSquared, HubSpot, and several real-estate specific platforms. For custom stacks, we provide a robust REST API and Zapier-compatible webhooks. Setup typically takes 2–3 days with our onboarding team.' },
  { q: 'What happens when a lead wants to speak to a human?', a: 'realcx.ai detects escalation intent (whether explicit or implicit) and performs a warm transfer to the next available agent with a full context summary. The human agent sees the call history, lead score, and all captured data before they say hello.' },
  { q: 'Is realcx.ai TRAI and DND compliant?', a: 'Yes. All outbound calling campaigns are built with TRAI regulatory compliance, DND scrubbing, and consent management. Enterprise plans include additional audit logging and compliance reporting for regulated entities.' },
  { q: 'How quickly can we go live?', a: 'Starter and Growth plans typically go live within 5–7 business days, including CRM setup and voice agent configuration. Enterprise plans with custom flows take 2–4 weeks. We handle all the technical heavy lifting: you provide your use case, we deliver a ready-to-run agent.' },
]

const integrations = [
  { label: 'Salesforce',  desc: 'Sync leads and call data',     logo: '/logos/salesforce.svg', bg: 'rgba(0,161,224,0.08)'    },
  { label: 'Zoho CRM',    desc: 'Auto-update contact records',  logo: '/logos/zoho.svg',        bg: 'rgba(228,37,39,0.06)'    },
  { label: 'LeadSquared', desc: 'Track and nurture leads',      logo: '/logos/leadsquared.svg', bg: 'rgba(13,110,253,0.06)'   },
  { label: 'HubSpot',     desc: 'Capture and sync new leads',   logo: '/logos/hubspot.svg',     bg: 'rgba(255,122,89,0.08)'   },
  { label: 'Custom API',  desc: 'Build custom voice workflows', logo: '/logos/api.svg',         bg: 'rgba(26,39,68,0.06)'     },
  { label: 'WhatsApp',    desc: 'Send follow-ups instantly',    logo: '/logos/whatsapp.svg',    bg: 'rgba(37,211,102,0.08)'   },
  { label: 'Email',       desc: 'Auto-send call summaries',     logo: '/logos/email.svg',       bg: 'rgba(55,71,102,0.06)'    },
  { label: 'Zapier',      desc: 'Automate any workflow',        logo: '/logos/zapier.svg',      bg: 'rgba(255,74,0,0.06)'     },
]

// ─── Stat strip ───────────────────────────────────────────────────────────────

const statItems = [
  { value: '< 60s',   label: 'Lead Response Time',       icon: Zap },
  { value: '24/7',    label: 'Always On',                icon: Clock },
  { value: '3× More', label: 'Conversations Per Agent',  icon: MessageSquare },
  { value: '80%',     label: 'Ops Cost Reduction',       icon: TrendingUp },
]

function StatStrip() {
  return (
    <section style={{ backgroundColor: '#FFFFFF' }}>
      <div className="rr-stat-strip-inner" style={{ maxWidth: 'var(--max-w)', marginInline: 'auto', paddingInline: 'var(--section-px)', display: 'flex' }}>
        {statItems.map(({ value, label, icon: Icon }, i) => (
          <div
            key={label}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '2rem 2.25rem',
              borderLeft: i > 0 ? '1px solid rgba(26,39,68,0.07)' : 'none',
            }}
          >
            <div style={{
              width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0,
              backgroundColor: 'rgba(201,168,108,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={20} style={{ color: '#C9A86C' }} />
            </div>
            <div>
              <div style={{ ...COSMOS, fontSize: '1.75rem', fontWeight: 500, color: '#1A2744', lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '0.375rem' }}>
                {value}
              </div>
              <div style={{ ...COSMOS, fontSize: '13px', fontWeight: 400, color: '#7A8AA6', lineHeight: 1.3 }}>
                {label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogIn = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav
      className="rr-nav"
      style={{ boxShadow: scrolled ? '0 2px 24px rgba(26,39,68,0.08)' : 'none', transition: 'box-shadow 0.3s var(--ease-out-quart)' }}
    >
      <div className="rr-nav-inner">
        <span style={{ ...COSMOS, fontWeight: 700, color: '#1A2744', fontSize: '1rem', letterSpacing: '-0.04em', flexShrink: 0 }}>realcx.ai</span>
        <div className="hidden lg:block" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          <NavTabs />
        </div>
        <div style={{ marginLeft: 'auto', flexShrink: 0 }}>
          <Link href="/demo" style={{ ...COSMOS, display: 'inline-flex', alignItems: 'center', backgroundColor: '#1A2744', color: '#FFFFFF', fontSize: '13px', fontWeight: 600, padding: '0.875rem 1.5rem', borderRadius: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', transition: 'opacity 0.2s, transform 0.2s cubic-bezier(0.25,1,0.5,1)' }}
            onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '0.88'; a.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '1'; a.style.transform = 'translateY(0)' }}>
            Book a Demo
          </Link>
        </div>
      </div>
    </nav>
  )
}

// ─── Logos strip ──────────────────────────────────────────────────────────────

const logoNames = ['Lodha Group', 'Godrej Properties', 'Brigade', 'Prestige Estates', 'Mahindra Lifespaces', 'DLF']

function LogosStrip() {
  return (
    <section style={{ backgroundColor: '#FFFFFF', paddingBlock: '2.5rem', borderBottom: '1px solid rgba(26,39,68,0.07)' }}>
      <div style={{ maxWidth: 'var(--max-w)', marginInline: 'auto', paddingInline: 'var(--section-px)' }}>
        <p style={{ ...COSMOS, textAlign: 'center', fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#7A8AA6', marginBottom: '1.5rem' }}>
          Trusted by real estate teams across India
        </p>
        <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
          {logoNames.map(name => (
            <span key={name} style={{ ...COSMOS, fontSize: '1rem', fontWeight: 600, color: '#1A2744', opacity: 0.22, letterSpacing: '-0.02em' }}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Problem ──────────────────────────────────────────────────────────────────

const problemCards = [
  { num: '01', title: 'Leads Go Cold in Minutes', body: 'The average real estate inquiry is responded to 47 hours after submission. By then, the prospect has already spoken to three competitors. Speed is the only metric that matters.', stat: '78% of leads go to the first responder' },
  { num: '02', title: '70–80% of Calls Are Unqualified', body: 'Sales teams spend most of their time on leads who aren\'t ready to buy or sell, wasting capacity that should go to high-intent prospects ready to close.', stat: '₹40,000+ cost per unqualified call hour' },
  { num: '03', title: 'Follow-Up Is Inconsistent', body: 'During peak campaigns or after hours, follow-up simply doesn\'t happen. Leads go cold, referral opportunities are missed, and your marketing spend evaporates silently.', stat: '60% of leads need 5+ touchpoints to convert' },
]

function Problem() {
  const iconMap = [Clock, Target, RotateCcw]
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  return (
    <section style={{ backgroundColor: '#FFFFFF', paddingBlock: '5rem' }}>
      <div style={{ maxWidth: 'var(--max-w)', marginInline: 'auto', paddingInline: 'var(--section-px)' }}>
        <RevealDiv>
          <p style={{ ...LABEL, color: '#C9A86C', marginBottom: '1.5rem' }}>The Problem</p>
          <h2 style={{ ...H2, marginBottom: '1.5rem', maxWidth: '34rem' }}>
            The leads are there.<br />
            <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', color: '#C9A86C' }}>The response</span>
            {' '}isn&apos;t.
          </h2>
          <p style={{ ...BODY, maxWidth: '34rem', marginBottom: '3.5rem' }}>
            Real estate teams spend millions generating leads, then lose them in the first 10 minutes. Slow response, inconsistent follow-up, and manual qualification kill conversions before the conversation even begins.
          </p>
        </RevealDiv>

        <RevealDiv delay={100}>
          <div className="rr-problem-grid">
            {problemCards.map((card, i) => {
              const Icon = iconMap[i]
              return (
                <div
                  key={card.num}
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: `1px solid ${hoveredCard === i ? 'rgba(26,39,68,0.18)' : 'rgba(26,39,68,0.09)'}`,
                    borderRadius: '16px',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    transform: hoveredCard === i ? 'translateY(-4px)' : 'translateY(0)',
                    transition: 'transform 0.25s cubic-bezier(0.25,1,0.5,1), border-color 0.25s cubic-bezier(0.25,1,0.5,1)',
                  }}
                >
                  {/* Icon pill */}
                  <div style={{
                    width: '48px', height: '48px',
                    backgroundColor: '#1A2744',
                    borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={20} style={{ color: '#FFFFFF' }} />
                  </div>

                  <h3 style={{
                    ...COSMOS,
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#1A2744',
                    lineHeight: 1.3,
                    letterSpacing: '-0.02em',
                  }}>
                    {card.title}
                  </h3>

                  <p style={{
                    ...BODY,
                    lineHeight: 1.65,
                  }}>
                    {card.body}
                  </p>
                </div>
              )
            })}
          </div>
        </RevealDiv>
      </div>
    </section>
  )
}

// ─── How It Works — step previews ────────────────────────────────────────────

const stepIcons = [Inbox, Mic, Link2, PhoneCall, RotateCcw]

const stepHeaders = [
  { left: 'realcx.ai · Lead Capture', right: 'Live', rightColor: '#2D5A3D', rightBg: 'rgba(255,255,255,0.08)', rightTextColor: '#4ADE80' },
  { left: 'realcx.ai · AI Voice Agent', right: '01:24', rightColor: '#C9A86C', rightBg: 'rgba(255,255,255,0.08)', rightTextColor: '#C9A86C' },
  { left: 'realcx.ai · CRM Record', right: 'Auto-Populated · Just Now', rightColor: '#C9A86C', rightBg: 'transparent', rightTextColor: '#C9A86C' },
  { left: 'realcx.ai · Lead Routing', right: 'Score: 87 (Hot)', rightColor: '#4ADE80', rightBg: 'rgba(255,255,255,0.08)', rightTextColor: '#4ADE80' },
  { left: 'realcx.ai · Nurture Flow', right: 'Active', rightColor: '#C9A86C', rightBg: 'rgba(255,255,255,0.08)', rightTextColor: '#C9A86C' },
]

function StepPreview({ step }: { step: number }) {
  const MONO: React.CSSProperties = { fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase' as const }
  const header = stepHeaders[step]

  const panels = [
    /* Step 1 — Lead Arrives */
    <div key={0}>
      {[
        { label: 'Name', val: 'Priya Sharma' },
        { label: 'Source', val: 'MagicBricks' },
        { label: 'Project', val: 'Lodha Palava' },
        { label: 'Phone', val: '+91 98200 44312' },
      ].map(f => (
        <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid rgba(26,39,68,0.06)' }}>
          <span style={{ ...COSMOS, fontSize: '12px', color: '#7A8AA6', fontFamily: 'monospace', letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>{f.label}</span>
          <span style={{ ...COSMOS, fontSize: '13px', fontWeight: 500, color: '#1A2744' }}>{f.val}</span>
        </div>
      ))}
      <div style={{ marginTop: '1.25rem', padding: '0.75rem 1rem', backgroundColor: 'rgba(26,39,68,0.04)', border: '1px solid rgba(26,39,68,0.07)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
        <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#C9A86C', flexShrink: 0, animation: 'pulse 1.4s infinite' }} />
        <span style={{ ...COSMOS, fontSize: '12px', color: '#374766' }}>Triggering outbound call in 48 seconds…</span>
      </div>
    </div>,

    /* Step 2 — AI Conversation */
    <div key={1} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {[
        { role: 'AI', text: 'Hi Priya! You enquired about Palava Phase 4. Are you buying for self-use or as an investment?' },
        { role: 'Lead', text: 'Self-use. Budget around ₹85 lakhs, moving within 3 months.' },
        { role: 'AI', text: 'Perfect. We have east-facing units on floors 12 and 18. Shall I book a Saturday site visit?' },
      ].map((msg, i) => (
        <div key={i} style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
          <span style={{ ...MONO, color: msg.role === 'AI' ? '#1A2744' : '#C9A86C', backgroundColor: msg.role === 'AI' ? 'rgba(26,39,68,0.07)' : 'rgba(201,168,108,0.12)', padding: '2px 6px', borderRadius: '4px', flexShrink: 0, marginTop: '2px' }}>{msg.role}</span>
          <span style={{ ...COSMOS, fontSize: '12px', color: '#374766', lineHeight: 1.55 }}>{msg.text}</span>
        </div>
      ))}
    </div>,

    /* Step 3 — Data Captured */
    <div key={2}>
      {/* Lead row mirroring CRM card */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(26,39,68,0.07)' }}>
        <div style={{ width: '36px', height: '36px', backgroundColor: '#E8DFCA', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ ...COSMOS, fontSize: '11px', fontWeight: 700, color: '#1A2744' }}>PS</span>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...COSMOS, fontSize: '13px', fontWeight: 600, color: '#1A2744', marginBottom: '0.1rem' }}>Priya Sharma</div>
          <div style={{ fontFamily: 'monospace', fontSize: '10px', color: '#7A8AA6' }}>+91 98200 44312 · Inbound · MagicBricks</div>
        </div>
        <div style={{ backgroundColor: 'rgba(45,90,61,0.08)', border: '1px solid rgba(45,90,61,0.2)', color: '#2D5A3D', fontFamily: 'monospace', fontSize: '9px', letterSpacing: '0.08em', textTransform: 'uppercase' as const, padding: '3px 8px', borderRadius: '5px', flexShrink: 0, whiteSpace: 'nowrap' as const }}>Score: 87 (Hot)</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
        {[
          { label: 'Budget', val: '₹80L – ₹90L' },
          { label: 'Timeline', val: '< 3 months' },
          { label: 'Config', val: '2BHK East' },
          { label: 'Intent', val: 'High' },
          { label: 'City', val: 'Pune' },
          { label: 'Score', val: '87 (Hot)' },
        ].map(f => (
          <div key={f.label} style={{ padding: '0.5rem 0.75rem', backgroundColor: '#FFFFFF', border: '1px solid rgba(26,39,68,0.07)', borderRadius: '8px' }}>
            <div style={{ ...MONO, color: '#7A8AA6', marginBottom: '2px' }}>{f.label}</div>
            <div style={{ ...COSMOS, fontSize: '12px', fontWeight: 600, color: '#1A2744' }}>{f.val}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: '0.75rem', backgroundColor: 'rgba(201,168,108,0.06)', border: '1px solid rgba(201,168,108,0.15)', borderRadius: '8px' }}>
        <div style={{ ...MONO, color: '#C9A86C', marginBottom: '0.3rem', fontWeight: 600 }}>AI Call Summary</div>
        <p style={{ ...COSMOS, fontSize: '11px', color: '#374766', lineHeight: 1.55, margin: 0 }}>Priya is relocating from Pune within 90 days. Strongly prefers east-facing units. Site visit confirmed for Saturday 10:30 AM.</p>
      </div>
    </div>,

    /* Step 4 — Hot Lead Routed */
    <div key={3}>
      <div style={{ padding: '0.875rem 1rem', backgroundColor: 'rgba(26,39,68,0.03)', border: '1px solid rgba(26,39,68,0.07)', borderRadius: '10px', marginBottom: '0.625rem' }}>
        <div style={{ ...MONO, color: '#7A8AA6', marginBottom: '0.375rem' }}>Assigned to</div>
        <div style={{ ...COSMOS, fontSize: '14px', fontWeight: 600, color: '#1A2744' }}>Rahul Mehta, Sr. Sales Advisor</div>
      </div>
      <div style={{ padding: '0.875rem 1rem', backgroundColor: 'rgba(201,168,108,0.06)', border: '1px solid rgba(201,168,108,0.18)', borderRadius: '10px', marginBottom: '0.625rem' }}>
        <div style={{ ...MONO, color: '#C9A86C', marginBottom: '0.375rem', fontWeight: 600 }}>Site Visit Confirmed</div>
        <div style={{ ...COSMOS, fontSize: '13px', color: '#374766' }}>Saturday, 10:30 AM · Lodha Palava</div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.875rem' }}>
        {['Assign Agent', 'View Transcript', 'Schedule Follow-Up'].map((btn, i) => (
          <button key={btn} style={{ ...COSMOS, flex: 1, padding: '0.5rem 0.25rem', borderRadius: '7px', fontSize: '10px', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' as const, border: '1px solid rgba(26,39,68,0.12)', cursor: 'pointer', backgroundColor: i === 0 ? '#1A2744' : 'transparent', color: i === 0 ? '#FFFFFF' : '#374766' }}>{btn}</button>
        ))}
      </div>
    </div>,

    /* Step 5 — Nurture Sequences */
    <div key={4}>
      {[
        { day: 'Day 1',  action: 'Initial call completed',        done: true },
        { day: 'Day 3',  action: 'WhatsApp follow-up sent',       done: true },
        { day: 'Day 7',  action: 'Re-engagement call scheduled',  done: false },
        { day: 'Day 14', action: 'New inventory update message',  done: false },
      ].map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', padding: '0.625rem 0', borderBottom: i < 3 ? '1px solid rgba(26,39,68,0.06)' : 'none' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: item.done ? '#1A2744' : 'rgba(26,39,68,0.08)', border: `1px solid ${item.done ? '#1A2744' : 'rgba(26,39,68,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {item.done && <Check size={11} style={{ color: '#FFFFFF' }} />}
          </div>
          <div style={{ flex: 1 }}>
            <span style={{ ...COSMOS, fontSize: '12px', color: item.done ? '#374766' : '#7A8AA6' }}>{item.action}</span>
          </div>
          <span style={{ ...MONO, color: '#7A8AA6' }}>{item.day}</span>
        </div>
      ))}
    </div>,
  ]

  return (
    <div className="rr-sticky-preview" style={{
      position: 'sticky', top: '90px',
      background: 'rgba(26,39,68,0.04)',
      border: '1px solid rgba(26,39,68,0.08)',
      borderRadius: '24px',
      padding: '5px',
    }}>
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '20px', overflow: 'hidden', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)' }}>
        {/* Dark navy header bar — matches CRM Record card */}
        <div style={{ backgroundColor: '#1A2744', padding: '0.875rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ ...COSMOS, fontSize: '11px', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>
            {header.left}
          </span>
          <span style={{ ...COSMOS, fontSize: '11px', color: header.rightTextColor, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' as const }}>
            {header.right}
          </span>
        </div>
        {/* Content */}
        <div style={{ padding: '1.25rem', overflow: 'hidden' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
            >
              {panels[step]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────────

function HowItWorks() {
  const [active, setActive] = useState(0)

  return (
    <section id="how-it-works" className="rr-section" style={{ backgroundColor: 'transparent', paddingBlock: '5rem' }}>
      <div className="rr-container">
        <RevealDiv style={{ maxWidth: 'var(--max-w-text)', marginBottom: '3.5rem' }}>
          <h2 style={{ ...H2 }}>
            From first enquiry to{' '}
            <span style={{ color: '#C9A86C' }}>qualified appointment</span>
            {': fully automated.'}
          </h2>
        </RevealDiv>
        <div className="rr-two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: '5rem', alignItems: 'start' }}>

          {/* Left — accordion list */}
          <RevealDiv>
            {howSteps.map((step, i) => {
              const isActive = i === active
              const Icon = stepIcons[i]
              return (
                <div
                  key={i}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  onClick={() => setActive(i)}
                  onKeyDown={(e: React.KeyboardEvent) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i) }
                  }}
                  style={{
                    display: 'flex',
                    padding: '1.125rem 1rem 1.125rem 1.25rem',
                    borderLeft: `2px solid ${isActive ? '#1A2744' : 'transparent'}`,
                    borderRadius: '0 12px 12px 0',
                    cursor: 'pointer',
                    backgroundColor: isActive ? 'rgba(26,39,68,0.03)' : 'transparent',
                    transition: 'background-color 0.25s cubic-bezier(0.25,1,0.5,1), border-color 0.25s cubic-bezier(0.25,1,0.5,1)',
                    marginBottom: '4px',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {/* Icon + title row — always centered together */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                        backgroundColor: isActive ? '#1A2744' : 'rgba(26,39,68,0.06)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'background 0.25s',
                      }}>
                        <Icon size={16} style={{ color: isActive ? '#FFFFFF' : '#7A8AA6' }} />
                      </div>
                      <div style={{
                        ...COSMOS,
                        fontSize: '1.125rem',
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? '#1A2744' : '#7A8AA6',
                        lineHeight: 1.35,
                        transition: 'color 0.2s, font-weight 0.2s',
                      }}>
                        {step.title}
                      </div>
                    </div>
                    {isActive && (
                      <p style={{ ...BODY, lineHeight: 1.65, margin: '0.625rem 0 0 52px' }}>{step.body}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </RevealDiv>

          {/* Right — step preview panel */}
          <RevealDiv delay={80}>
            <StepPreview step={active} />
          </RevealDiv>

        </div>
      </div>
    </section>
  )
}

// ─── Capabilities ─────────────────────────────────────────────────────────────

function Capabilities() {
  const left  = capabilities.slice(0, 3)
  const right = capabilities.slice(3, 6)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handlePriya = () => {
    if (playing) {
      audioRef.current?.pause()
      audioRef.current = null
      setPlaying(false)
    } else {
      const audio = new Audio('/audio/priya audio note.mp3')
      audioRef.current = audio
      audio.play()
      setPlaying(true)
      audio.onended = () => { setPlaying(false); audioRef.current = null }
    }
  }

  function FeatureItem({ cap, align }: { cap: typeof capabilities[0]; align: 'left' | 'right' }) {
    const Icon = cap.icon
    const isRight = align === 'right'
    return (
      <div className="rr-cap-feature-item" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isRight ? 'flex-end' : 'flex-start',
        gap: '0.75rem',
        textAlign: isRight ? 'right' : 'left',
      }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
          backgroundColor: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.14)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} style={{ color: 'rgba(255,255,255,0.85)' }} />
        </div>
        <div>
          <h3 style={{ ...COSMOS, fontWeight: 600, fontSize: '1.25rem', color: '#FFFFFF', lineHeight: 1.3, marginBottom: '0.375rem', letterSpacing: '-0.02em' }}>
            {cap.title}
          </h3>
          <p style={{ ...COSMOS, fontSize: '1rem', color: 'rgba(255,255,255,0.48)', lineHeight: 1.6 }}>
            {cap.body}
          </p>
        </div>
      </div>
    )
  }

  return (
    <section id="capabilities" style={{ backgroundColor: '#1A2744', paddingBlock: '5rem' }}>
      <div style={{ maxWidth: 'var(--max-w)', marginInline: 'auto', paddingInline: 'var(--section-px)' }}>

        {/* Header */}
        <RevealDiv style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <h2 style={{ ...H2, color: '#FFFFFF' }}>
            Everything your best caller can do.{' '}
            <span style={{ color: '#C9A86C' }}>At infinite scale.</span>
          </h2>
        </RevealDiv>

        {/* 3-column: features | circle | features */}
        <RevealDiv delay={80}>
          <div className="rr-capabilities-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 280px 1fr', gap: '3.5rem', alignItems: 'center' }}>

            {/* Left — right-aligned */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.75rem' }}>
              {left.map((cap, i) => <FeatureItem key={i} cap={cap} align="right" />)}
            </div>

            {/* Center */}
            <div className="rr-capabilities-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
              {/* Rings + mic — rings rotate, mic stays static */}
              <div style={{ width: '280px', height: '280px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

                {/* Outer ring — clockwise 72s */}
                <div className="ring-rotate" style={{
                  position: 'absolute', inset: 0,
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.18)',
                }}>
                  {[0,45,90,135,180,225,270,315].map(deg => (
                    <div key={deg} style={{
                      position: 'absolute', width: '8px', height: '1.5px',
                      backgroundColor: 'rgba(255,255,255,0.30)',
                      left: '50%', top: '50%',
                      transform: `rotate(${deg}deg) translateX(136px)`,
                    }} />
                  ))}
                </div>

                {/* Mid ring — counter-clockwise 48s */}
                <div className="ring-rotate-mid" style={{
                  position: 'absolute',
                  width: '210px', height: '210px', borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.22)',
                }} />

                {/* Inner glow + mic — completely static */}
                <div style={{
                  width: '130px', height: '130px', borderRadius: '50%',
                  backgroundColor: 'rgba(201,168,108,0.10)',
                  border: '1px solid rgba(201,168,108,0.22)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 40px rgba(201,168,108,0.12)',
                }}>
                  <Mic size={40} style={{ color: '#C9A86C' }} />
                </div>

              </div>

              {/* Name badge — click to play audio */}
              <button
                onClick={handlePriya}
                style={{
                  padding: '0.875rem 1.5rem',
                  backgroundColor: playing ? 'rgba(201,168,108,0.10)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${playing ? 'rgba(201,168,108,0.30)' : 'rgba(255,255,255,0.10)'}`,
                  borderRadius: '14px',
                  textAlign: 'center',
                  width: '100%',
                  cursor: 'pointer',
                  transition: 'background 0.2s, border-color 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.2rem',
                }}
                onMouseEnter={e => { const b = e.currentTarget; b.style.backgroundColor = 'rgba(201,168,108,0.10)'; b.style.borderColor = 'rgba(201,168,108,0.30)' }}
                onMouseLeave={e => { if (!playing) { const b = e.currentTarget; b.style.backgroundColor = 'rgba(255,255,255,0.05)'; b.style.borderColor = 'rgba(255,255,255,0.10)' } }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{
                    width: '7px', height: '7px', borderRadius: '50%',
                    backgroundColor: '#C9A86C', flexShrink: 0,
                    animation: playing ? 'pulse 1s infinite' : 'none',
                  }} />
                  <span style={{ ...COSMOS, fontWeight: 600, color: '#FFFFFF', fontSize: '0.9375rem' }}>
                    {playing ? 'Stop Listening' : 'Meet Priya'}
                  </span>
                </div>
                <div style={{ ...COSMOS, fontSize: '11px', color: 'rgba(255,255,255,0.40)', letterSpacing: '0.02em' }}>
                  {playing ? 'Click to stop ↓' : 'Tap to hear her voice ↑'}
                </div>
              </button>
            </div>

            {/* Right — left-aligned */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.75rem' }}>
              {right.map((cap, i) => <FeatureItem key={i} cap={cap} align="left" />)}
            </div>

          </div>
        </RevealDiv>
      </div>
    </section>
  )
}

// ─── Languages ───────────────────────────────────────────────────────────────

const languages = [
  { script: 'த',  name: 'Tamil',       scriptBg: 'rgba(201,168,108,0.12)', scriptColor: '#9A6F30', audio: '/audio/Tamil.mp3'    },
  { script: 'తె', name: 'Telugu',      scriptBg: 'rgba(45,90,61,0.10)',   scriptColor: '#2D5A3D', audio: '/audio/Telugu.mp3'   },
  { script: 'ಕ',  name: 'Kannada',     scriptBg: 'rgba(180,50,50,0.09)',  scriptColor: '#9B2020', audio: '/audio/Kannada.mp3'  },
  { script: 'മ',  name: 'Malayalam',   scriptBg: 'rgba(26,99,140,0.10)',  scriptColor: '#1A638C', audio: '/audio/Malyalam.mp3' },
  { script: 'ह',  name: 'Hindi',       scriptBg: 'rgba(26,39,68,0.08)',   scriptColor: '#1A2744', audio: '/audio/Hindi.mp3'    },
  { script: 'म',  name: 'Marathi',     scriptBg: 'rgba(140,80,26,0.10)',  scriptColor: '#8C501A', audio: '/audio/Marathi.mp3'  },
  { script: 'ব',  name: 'Bengali',     scriptBg: 'rgba(45,90,61,0.10)',   scriptColor: '#2D5A3D', audio: '/audio/Bengali.mp3'  },
  { script: 'ગ',  name: 'Gujarati',    scriptBg: 'rgba(100,50,150,0.09)', scriptColor: '#643296', audio: '/audio/Gujarati.mp3' },
  { script: 'ع',  name: 'Arabic',      scriptBg: 'rgba(201,168,108,0.14)', scriptColor: '#9A6F30', audio: '/audio/Arabic.mp3'  },
  { script: 'En', name: 'English',     scriptBg: 'rgba(26,39,68,0.07)',   scriptColor: '#374766', audio: '/audio/English.mp3'  },
]

function Languages() {
  const [playingLang, setPlayingLang] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handleToggle = (lang: typeof languages[0]) => {
    if (!lang.audio) return

    if (playingLang === lang.name) {
      audioRef.current?.pause()
      audioRef.current = null
      setPlayingLang(null)
      return
    }

    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }

    const audio = new Audio(lang.audio)
    audioRef.current = audio
    audio.play()
    setPlayingLang(lang.name)
    audio.onended = () => { setPlayingLang(null); audioRef.current = null }
  }

  return (
    <section style={{ backgroundColor: '#FFFFFF', paddingBlock: '5rem' }}>
      <div style={{ maxWidth: 'var(--max-w)', marginInline: 'auto', paddingInline: 'var(--section-px)' }}>
        <RevealDiv style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ ...H2, maxWidth: '40rem', marginInline: 'auto' }}>
            One AI Agent.<br />
            <span style={{ color: '#C9A86C' }}>Conversations in multiple languages.</span>
          </h2>
        </RevealDiv>

        <RevealDiv delay={80}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', justifyContent: 'center' }}>
            {languages.map(lang => (
              <LanguageCard
                key={lang.name}
                lang={lang}
                isPlaying={playingLang === lang.name}
                onToggle={() => handleToggle(lang)}
              />
            ))}
          </div>
          {playingLang && (
            <p style={{ ...COSMOS, textAlign: 'center', fontSize: '12px', color: '#7A8AA6', marginTop: '1.5rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#C9A86C', display: 'inline-block', animation: 'pulse 1s infinite' }} />
                Listening to {playingLang}. Click the card to stop.
              </span>
            </p>
          )}
        </RevealDiv>
      </div>
    </section>
  )
}

function LanguageCard({
  lang, isPlaying, onToggle,
}: {
  lang: typeof languages[0]
  isPlaying: boolean
  onToggle: () => void
}) {
  const hasAudio = !!lang.audio

  const Tag = hasAudio ? 'button' : 'div'

  return (
    <Tag
      onClick={hasAudio ? onToggle : undefined}
      aria-pressed={hasAudio ? isPlaying : undefined}
      aria-label={hasAudio ? `${lang.name}: ${isPlaying ? 'Stop listening' : 'Tap to listen'}` : undefined}
      style={{
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        padding: '0.75rem 1rem',
        minHeight: '44px',
        backgroundColor: isPlaying ? '#1A2744' : '#FFFFFF',
        border: `1px solid ${isPlaying ? '#1A2744' : 'rgba(26,39,68,0.09)'}`,
        borderRadius: '12px',
        cursor: hasAudio ? 'pointer' : 'default',
        transition: 'background-color 0.22s cubic-bezier(0.32,0.72,0,1), border-color 0.22s',
        position: 'relative' as const,
        textAlign: 'left' as const,
      } as React.CSSProperties}
      onMouseEnter={e => {
        if (isPlaying || !hasAudio) return
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'rgba(201,168,108,0.4)'
      }}
      onMouseLeave={e => {
        if (isPlaying || !hasAudio) return
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'rgba(26,39,68,0.09)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Script icon */}
      <div style={{
        width: '36px', height: '36px', borderRadius: '9px', flexShrink: 0,
        backgroundColor: isPlaying ? 'rgba(201,168,108,0.18)' : lang.scriptBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background 0.22s',
      }}>
        {isPlaying ? (
          <span style={{ display: 'flex', gap: '2.5px', alignItems: 'flex-end', height: '16px' }}>
            {[1, 1.6, 0.8, 1.4, 1].map((h, i) => (
              <span key={i} style={{
                width: '3px', borderRadius: '2px',
                backgroundColor: '#C9A86C',
                height: `${h * 10}px`,
                animation: `wave-bar 0.9s ease-in-out ${i * 0.12}s infinite alternate`,
              }} />
            ))}
          </span>
        ) : (
          <span style={{
            fontFamily: 'serif',
            fontSize: lang.script.length > 1 ? '12px' : '17px',
            fontWeight: 700,
            color: lang.scriptColor,
            lineHeight: 1,
            letterSpacing: lang.script.length > 1 ? '0.03em' : 0,
          }}>
            {lang.script}
          </span>
        )}
      </div>

      {/* Name + state */}
      <div style={{ minWidth: 0 }}>
        <span style={{
          ...COSMOS, fontSize: '14px', fontWeight: 600,
          color: isPlaying ? '#FFFFFF' : '#1A2744',
          whiteSpace: 'nowrap' as const,
          display: 'block',
          transition: 'color 0.22s',
        }}>
          {lang.name}
        </span>
        {hasAudio && !isPlaying && (
          <span style={{ ...COSMOS, fontSize: '10px', color: '#C9A86C', letterSpacing: '0.04em' }}>
            Tap to listen
          </span>
        )}
        {isPlaying && (
          <span style={{ ...COSMOS, fontSize: '10px', color: 'rgba(201,168,108,0.8)', letterSpacing: '0.04em' }}>
            Stop listening
          </span>
        )}
        {!hasAudio && (
          <span style={{ ...COSMOS, fontSize: '10px', color: '#7A8AA6', letterSpacing: '0.04em' }}>
            Coming soon
          </span>
        )}
      </div>
    </Tag>
  )
}

// ─── CRM Intelligence ─────────────────────────────────────────────────────────

function CRMIntelligence() {
  return (
    <section id="crm" className="rr-section" style={{ backgroundColor: 'transparent', paddingBlock: '5rem' }}>
      <div className="rr-container">
        <div className="rr-two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          {/* Left */}
          <RevealDiv>
            <h2 style={{ ...H2, marginBottom: '1.25rem' }}>
              Every call becomes{' '}
              <span style={{ color: '#C9A86C' }}>structured data</span>
              {' '}your team can act on.
            </h2>
            <p style={{ ...BODY, maxWidth: '36rem', marginBottom: '2.5rem' }}>
              realcx.ai doesn&apos;t just talk to leads: it listens, extracts, and delivers a complete data profile for every conversation. Your CRM becomes a source of truth, not a graveyard of stale contacts.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {integrations.map(({ label, desc, logo, bg }) => (
                <div key={label} className="rr-integration-tile" style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(26,39,68,0.08)',
                  borderRadius: '12px',
                }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                    backgroundColor: bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden',
                  }}>
                    <img src={logo} alt={label} width={26} height={26} style={{ objectFit: 'contain' }} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ ...COSMOS, fontSize: '13px', fontWeight: 600, color: '#1A2744', lineHeight: 1.2, marginBottom: '2px', whiteSpace: 'nowrap' as const, overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</div>
                    <div style={{ ...COSMOS, fontSize: '11px', color: '#7A8AA6', lineHeight: 1.4 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </RevealDiv>

          {/* CRM Record card */}
          <RevealDiv delay={100}>
            <div style={{ background: 'rgba(26,39,68,0.04)', border: '1px solid rgba(26,39,68,0.08)', borderRadius: '24px', padding: '5px' }}>
              <div style={{ backgroundColor: '#FFFFFF', borderRadius: '20px', overflow: 'hidden', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)' }}>
                {/* Top bar */}
                <div style={{ backgroundColor: '#1A2744', padding: '0.875rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ ...COSMOS, fontSize: '11px', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>realcx.ai · CRM Record</span>
                  <span style={{ ...COSMOS, fontSize: '11px', color: '#C9A86C', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Auto-populated · Just Now</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  {/* Lead row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(26,39,68,0.07)' }}>
                    <div style={{ width: '44px', height: '44px', backgroundColor: '#E8DFCA', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ ...COSMOS, fontSize: '1rem', fontWeight: 700, color: '#1A2744' }}>PS</span>
                    </div>
                    <div>
                      <div style={{ ...COSMOS, fontSize: '0.9375rem', fontWeight: 600, color: '#1A2744', marginBottom: '0.15rem' }}>Priya Sharma</div>
                      <div style={{ ...COSMOS, fontSize: '11px', color: '#7A8AA6', fontFamily: 'monospace' }}>+91 98200 44312 · Inbound · MagicBricks</div>
                    </div>
                    <div style={{ marginLeft: 'auto', backgroundColor: 'rgba(45,90,61,0.08)', border: '1px solid rgba(45,90,61,0.2)', color: '#2D5A3D', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '6px', flexShrink: 0 }}>Score: 87 (Hot)</div>
                  </div>
                  {/* Fields */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
                    {[
                      { label: 'Project Interest', val: 'Lodha Palava Phase 4' },
                      { label: 'Configuration', val: '2BHK, East Facing' },
                      { label: 'Budget', val: '₹80L – ₹90L' },
                      { label: 'Timeline', val: 'Under 3 Months' },
                      { label: 'Current City', val: 'Pune (Relocating)' },
                      { label: 'Decision Maker', val: 'Self + Spouse' },
                    ].map(f => (
                      <div key={f.label} style={{ padding: '0.625rem 0.75rem', backgroundColor: '#FFFFFF', border: '1px solid rgba(26,39,68,0.07)', borderRadius: '8px' }}>
                        <span style={{ ...COSMOS, fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#7A8AA6', display: 'block', marginBottom: '0.2rem', fontFamily: 'monospace' }}>{f.label}</span>
                        <span style={{ ...COSMOS, fontSize: '13px', fontWeight: 500, color: '#1A2744' }}>{f.val}</span>
                      </div>
                    ))}
                  </div>
                  {/* Summary */}
                  <div style={{ padding: '0.875rem', backgroundColor: 'rgba(201,168,108,0.06)', border: '1px solid rgba(201,168,108,0.15)', borderRadius: '10px', marginBottom: '1rem' }}>
                    <div style={{ ...COSMOS, fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A86C', marginBottom: '0.4rem', fontFamily: 'monospace', fontWeight: 600 }}>AI Call Summary</div>
                    <p style={{ ...COSMOS, fontSize: '12px', color: '#374766', lineHeight: 1.6 }}>Priya is relocating from Pune within 90 days. Strongly prefers east-facing units. Mentioned a sister who bought in the same project (warm referral). Site visit confirmed for Saturday 10:30 AM. High urgency. Assign senior advisor.</p>
                  </div>
                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['Assign Agent', 'View Transcript', 'Schedule Follow-up'].map((btn, i) => (
                      <button key={btn} style={{ ...COSMOS, flex: 1, padding: '0.5rem 0.25rem', borderRadius: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', border: '1px solid rgba(26,39,68,0.12)', cursor: 'pointer', backgroundColor: i === 0 ? '#1A2744' : 'transparent', color: i === 0 ? '#FFFFFF' : '#374766', transition: 'background-color 0.2s, color 0.2s' }}>{btn}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealDiv>
        </div>
      </div>
    </section>
  )
}

// ─── Use Cases ────────────────────────────────────────────────────────────────

function UseCases() {
  return (
    <section id="use-cases" className="rr-section" style={{ backgroundColor: 'transparent', paddingBlock: '5rem' }}>
      <div className="rr-container">
        <RevealDiv style={{ maxWidth: 'var(--max-w-text)', marginBottom: '3rem' }}>
          <h2 style={{ ...H2 }}>
            Built for every stage of the{' '}
            <span style={{ color: '#C9A86C' }}>real estate funnel.</span>
          </h2>
        </RevealDiv>
        <RevealDiv delay={80}>
          <UseCasesSimple />
        </RevealDiv>
      </div>
    </section>
  )
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

function Pricing() {
  return (
    <section id="pricing" className="rr-section" style={{ backgroundColor: 'transparent', paddingBlock: '5rem' }}>
      <div className="rr-container">
        <RevealDiv>
          <PricingCards plans={pricingPlans} />
        </RevealDiv>
      </div>
    </section>
  )
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  return (
    <section id="faq" className="rr-section" style={{ backgroundColor: 'transparent', paddingBlock: '5rem' }}>
      <div className="rr-container">
        <div className="rr-faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '6rem', alignItems: 'start' }}>

          {/* ── Left: heading ── */}
          <RevealDiv className="rr-sticky-heading" style={{ position: 'sticky', top: '7rem' }}>
            <h2 style={{ ...H2, marginBottom: '1.25rem' }}>
              Common questions,{' '}
              <span style={{ color: '#C9A86C' }}>answered honestly.</span>
            </h2>
            <p style={{ ...BODY, marginBottom: '1.75rem', maxWidth: '26rem' }}>
              Everything you need to know about realcx.ai, from setup to scale. Can&apos;t find what you&apos;re looking for? Talk to our team.
            </p>
          </RevealDiv>

          {/* ── Right: accordion ── */}
          <RevealDiv delay={80}>
            {faqItems.map((item, i) => (
              <div key={i} style={{ borderBottom: '1px solid rgba(26,39,68,0.08)' }}>
                <button
                  id={`faq-q-${i}`}
                  aria-expanded={openIdx === i}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  style={{ ...COSMOS, width: '100%', background: 'none', border: 'none', padding: '1.375rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left', gap: '1.5rem', minHeight: '44px' }}
                >
                  <span style={{ ...COSMOS, fontSize: '1.125rem', fontWeight: openIdx === i ? 600 : 400, color: '#1A2744', lineHeight: 1.4 }}>
                    {item.q}
                  </span>
                  <span style={{
                    ...COSMOS, flexShrink: 0,
                    fontSize: '1.25rem', fontWeight: 300, lineHeight: 1,
                    color: openIdx === i ? '#1A2744' : '#7A8AA6',
                    transition: 'color 0.2s',
                    width: '20px', textAlign: 'center',
                  }}>
                    {openIdx === i ? '−' : '+'}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {openIdx === i && (
                    <motion.div
                      key="answer"
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.25, 1, 0.5, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{ ...BODY, lineHeight: 1.75, paddingBottom: '1.375rem' }}>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </RevealDiv>

        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

const testimonials = [
  { quote: 'The AI handled repetitive buyer questions instantly and helped our sales team focus on serious prospects.', author: 'Sales Director', company: 'Real Estate Group' },
  { quote: 'We reduced lead response times dramatically without increasing operational workload.', author: 'Operations Head', company: 'Property Developer' },
  { quote: 'Setting up the AI was surprisingly simple. Our team started using it the same day.', author: 'VP Sales', company: 'Realty Firm' },
]

function Testimonials() {
  return (
    <section className="rr-section" style={{ backgroundColor: 'transparent', paddingBlock: '5rem' }}>
      <div className="rr-container">
        <RevealDiv style={{ maxWidth: 'var(--max-w-text)', marginBottom: '3.5rem' }}>
          <p style={{ ...LABEL, marginBottom: '1.25rem' }}>Customer Stories</p>
          <h2 style={{ ...H2 }}>Built to help teams{' '}<span style={{ color: '#C9A86C' }}>respond faster and close smarter</span></h2>
        </RevealDiv>
        <div className="rr-testimonials-grid">
          {testimonials.map((t, i) => (
            <RevealDiv key={i} delay={i * 80} style={{ height: '100%' }}>
              <div style={{ background: 'rgba(26,39,68,0.04)', border: '1px solid rgba(26,39,68,0.08)', borderRadius: '24px', padding: '5px', height: '100%' }}>
                <div style={{ background: '#FFFFFF', borderRadius: '20px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)', padding: '2.25rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
                    {[...Array(5)].map((_, j) => <Star key={j} size={13} style={{ color: '#C9A86C', fill: '#C9A86C' }} />)}
                  </div>
                  <blockquote style={{ ...COSMOS, fontWeight: 400, color: '#1A2744', fontSize: '1.0625rem', lineHeight: 1.65, marginBottom: '2rem', flex: 1 }}>&ldquo;{t.quote}&rdquo;</blockquote>
                  <div>
                    <p style={{ ...COSMOS, fontWeight: 600, color: '#1A2744', fontSize: '0.875rem', marginBottom: '0.2rem' }}>{t.author}</p>
                    <p style={{ ...COSMOS, color: '#7A8AA6', fontSize: '0.8125rem' }}>{t.company}</p>
                  </div>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function CTAWave() {
  const canvasRef      = useRef<HTMLCanvasElement>(null)
  const mouseRef       = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const targetMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let animId: number
    let time = 0

    const waves = [
      { offset: 0,              amplitude: 90, frequency: 0.003,  color: 'rgba(255,255,255,0.22)',  opacity: 0.85 },
      { offset: Math.PI / 2,    amplitude: 120, frequency: 0.0026, color: 'rgba(255,255,255,0.14)', opacity: 0.70 },
      { offset: Math.PI,        amplitude: 75, frequency: 0.0034, color: 'rgba(201,168,108,0.45)',  opacity: 0.80 },
      { offset: Math.PI * 1.5,  amplitude: 100, frequency: 0.0022, color: 'rgba(201,168,108,0.28)', opacity: 0.60 },
      { offset: Math.PI * 2,    amplitude: 60, frequency: 0.004,  color: 'rgba(255,255,255,0.10)',  opacity: 0.50 },
    ]

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    const recenter = () => {
      const c = { x: canvas.width / 2, y: canvas.height / 2 }
      mouseRef.current = { ...c }; targetMouseRef.current = { ...c }
    }
    resize(); recenter()
    window.addEventListener('resize', () => { resize(); recenter() })

    const drawWave = (w: typeof waves[0]) => {
      ctx.save(); ctx.beginPath()
      for (let x = 0; x <= canvas.width; x += 4) {
        const dx = x - mouseRef.current.x
        const dy = canvas.height / 2 - mouseRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const inf = Math.max(0, 1 - dist / 300) * 50
        const me = inf * Math.sin(time * 0.001 + x * 0.01 + w.offset)
        const y = canvas.height / 2
          + Math.sin(x * w.frequency + time * 0.002 + w.offset) * w.amplitude
          + Math.sin(x * w.frequency * 0.4 + time * 0.003) * (w.amplitude * 0.45)
          + me
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.lineWidth = 2.5; ctx.strokeStyle = w.color
      ctx.globalAlpha = w.opacity; ctx.stroke(); ctx.restore()
    }

    const animate = () => {
      time += 1
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.08
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.08
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = 1; waves.forEach(drawWave)
      animId = requestAnimationFrame(animate)
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      targetMouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    canvas.addEventListener('mousemove', onMove)
    animId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animId)
      canvas.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: '32px' }}
    />
  )
}

function FinalCTA() {
  return (
    <section id="contact" style={{ paddingBlock: '5rem', backgroundColor: '#FFFFFF' }}>
      <span id="pricing-anchor" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden />
      <div style={{ maxWidth: 'var(--max-w)', marginInline: 'auto', paddingInline: 'var(--section-px)' }}>
        <div style={{ background: '#1A2744', borderRadius: '32px', padding: 'clamp(3rem, 6vw, 5.5rem) clamp(2rem, 5vw, 5rem)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <CTAWave />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)' }} />
          <RevealDiv style={{ position: 'relative' }}>
            <h2 style={{ ...H2, color: '#FFFFFF', marginBottom: '1.25rem' }}>
              Your next qualified lead is{' '}
              <span style={{ color: '#C9A86C' }}>one conversation away.</span>
            </h2>
            <p style={{ ...BODY, color: 'rgba(255,255,255,0.45)', fontSize: '1rem', maxWidth: '28rem', margin: '0 auto 3rem' }}>
              See realcx.ai in action with a live demo tailored to your project, team size, and CRM stack. No commitments. Just results.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
              <Link href="/demo" style={{ ...COSMOS, display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#FFFFFF', color: '#1A2744', fontSize: '13px', fontWeight: 600, padding: '0.875rem 1.5rem', borderRadius: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', transition: 'opacity 0.2s, transform 0.2s cubic-bezier(0.25,1,0.5,1)' }}
                onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '0.92'; a.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '1'; a.style.transform = 'translateY(0)' }}>
                Book a Live Demo
              </Link>
              <a href="#contact" style={{ ...COSMOS, display: 'inline-flex', alignItems: 'center', backgroundColor: 'transparent', color: '#FFFFFF', fontSize: '13px', fontWeight: 600, padding: '0.875rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.25)', letterSpacing: '0.04em', textTransform: 'uppercase', transition: 'border-color 0.2s' }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.55)')}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.25)')}>
                Talk to Sales
              </a>
            </div>
          </RevealDiv>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

const footerCols = [
  { heading: 'Product', links: [
    { label: 'How It Works',  href: '#how-it-works' },
    { label: 'Capabilities',  href: '#capabilities' },
    { label: 'Integrations',  href: '#crm' },
    { label: 'Pricing',       href: '#pricing' },
    { label: 'API Docs',      href: '/docs' },
  ]},
  { heading: 'Use Cases', links: [
    { label: 'New Launch Campaigns', href: '#use-cases' },
    { label: 'Portal Lead Response', href: '#use-cases' },
    { label: 'Investor Nurture',     href: '#use-cases' },
    { label: 'Property Management',  href: '#use-cases' },
    { label: 'Outbound Dialling',    href: '#use-cases' },
  ]},
  { heading: 'Company', links: [
    { label: 'About',            href: '/about' },
    { label: 'Case Studies',     href: '/case-studies' },
    { label: 'Blog',             href: '/blog' },
    { label: 'Privacy Policy',   href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ]},
]

function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A2744', paddingBlock: '0 2.5rem', borderTop: '1px solid rgba(255,255,255,0.10)' }}>
      <div style={{ maxWidth: 'var(--max-w)', marginInline: 'auto', paddingInline: 'var(--section-px)' }}>

        {/* ── Nav columns ── */}
        <div className="rr-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '3rem', paddingTop: '3rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.10)', marginBottom: '2.5rem' }}>
          {/* Brand + CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Brand info */}
            <div>
              <span style={{ ...COSMOS, fontWeight: 700, color: '#FFFFFF', fontSize: '1rem', letterSpacing: '-0.04em', display: 'block', marginBottom: '1rem' }}>realcx.ai</span>
              <p style={{ ...COSMOS, fontSize: '1rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.7 }}>
                AI voice agents built for real estate and proptech teams. Qualify leads. Book site visits. Never miss a conversation, at any hour, at any scale.
              </p>
            </div>
            {/* Book a Demo CTA */}
            <div>
                <Link
                  href="/demo"
                  style={{
                    ...COSMOS,
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    backgroundColor: '#C9A86C', color: '#1A2744',
                    fontSize: '13px', fontWeight: 600,
                    padding: '0.75rem 1.375rem', borderRadius: '10px',
                    letterSpacing: '0.04em', textTransform: 'uppercase',
                    transition: 'opacity 0.2s, transform 0.2s cubic-bezier(0.25,1,0.5,1)',
                  }}
                  onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '0.88'; a.style.transform = 'translateY(-1px)' }}
                  onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '1'; a.style.transform = 'translateY(0)' }}
                >
                  Book a Live Demo
                </Link>
            </div>
          </div>
          {footerCols.map(col => (
            <div key={col.heading}>
              <h5 style={{ ...COSMOS, fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C9A86C', marginBottom: '1.25rem', fontWeight: 600 }}>{col.heading}</h5>
              {col.links.map(({ label, href }) => (
                <a key={label} href={href} style={{ ...COSMOS, display: 'block', fontSize: '13px', color: 'rgba(255,255,255,0.68)', marginBottom: '0.625rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#C9A86C')}
                  onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.68)')}>
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* ── Offices ── */}
        <div style={{ paddingBottom: '2.5rem', borderBottom: '1px solid rgba(255,255,255,0.10)', marginBottom: '2rem' }}>
          <h5 style={{ ...COSMOS, fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C9A86C', marginBottom: '1.25rem', fontWeight: 600 }}>Offices</h5>
          <div className="rr-offices-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            <div>
              <p style={{ ...COSMOS, fontSize: '12px', color: 'rgba(255,255,255,0.62)', lineHeight: 2 }}>
                🇺🇸 Remington Dr, Edison, NJ 08820{' '}
                <span style={{ ...COSMOS, fontSize: '10px', color: '#C9A86C', letterSpacing: '0.06em', textTransform: 'uppercase' as const, fontWeight: 600 }}>Global HQ</span><br />
                🇺🇸 450 Lexington Ave, New York, NY 10017<br />
                🇺🇸 Boston, MA · San Antonio, TX · San Francisco, CA
              </p>
            </div>
            <div>
              <p style={{ ...COSMOS, fontSize: '12px', color: 'rgba(255,255,255,0.62)', lineHeight: 2 }}>
                🇮🇳 #826–827, Meenakshi Tech Park, Gachibowli, Hyderabad{' '}
                <span style={{ ...COSMOS, fontSize: '10px', color: '#C9A86C', letterSpacing: '0.06em', textTransform: 'uppercase' as const, fontWeight: 600 }}>India HQ</span><br />
                🇮🇳 20th Cross, 20th Main, Sahakar Nagar, Bengaluru
              </p>
            </div>
            <div>
              <p style={{ ...COSMOS, fontSize: '12px', color: 'rgba(255,255,255,0.62)', lineHeight: 2 }}>
                🇦🇪 The Offices 4, One Central<br />
                Dubai World Trade Center
              </p>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <p style={{ ...COSMOS, fontSize: '12px', color: 'rgba(255,255,255,0.42)', letterSpacing: '0.02em' }}>© 2026 realcx.ai. All rights reserved.</p>
          <p style={{ ...COSMOS, fontSize: '12px', color: 'rgba(255,255,255,0.42)', letterSpacing: '0.02em' }}>Edison · New York · Hyderabad · Dubai</p>
        </div>

      </div>
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main id="main-content" style={{ backgroundColor: '#FFFFFF' }}>
      <Nav />
      <GlowyWavesHero />
      <StatStrip />
      <HowItWorks />
      <Capabilities />
      <Languages />
      <CRMIntelligence />
      <UseCases />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
      <MarqueeStrip />
    </main>
  )
}

function MarqueeStrip() {
  const item = (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '1.25rem', paddingInline: '1.25rem' }}>
      <span style={{ ...COSMOS, fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.01em', whiteSpace: 'nowrap' as const }}>
        Made with <span style={{ color: 'rgba(255,255,255,0.8)' }}>♥</span> by{' '}
        <a href="https://happening.design/" target="_blank" rel="noopener noreferrer" style={{ color: '#FFFFFF', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px', textDecorationColor: 'rgba(255,255,255,0.4)' }}>happening.design</a>
      </span>
      <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.25)', flexShrink: 0 }} />
    </span>
  )

  return (
    <div style={{ backgroundColor: '#007AFF', overflow: 'hidden', paddingBlock: '0.75rem' }}>
      <div style={{ display: 'flex', animation: 'marquee 60s linear infinite', width: 'max-content' }}>
        {Array.from({ length: 16 }).map((_, i) => <span key={i}>{item}</span>)}
      </div>
    </div>
  )
}
