'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

const FAQ_ITEMS = [
  {
    q: 'How human does the AI voice actually sound?',
    a: 'realcx.ai uses neural text-to-speech with sub-300ms response latency, making conversations feel genuinely natural. The AI handles interruptions, pauses, topic changes, and nuanced real estate questions, not just a scripted call tree. The goal is not for the AI to deceive anyone, but for the conversation to feel effortless and unhurried for the lead.',
  },
  {
    q: 'Which languages does realcx.ai support?',
    a: 'We support Hindi, English, Telugu, Kannada, and Arabic, with more languages in development. Growth and Enterprise plans support mid-conversation language switching, so the AI meets the lead in their preferred language automatically, without the lead having to ask.',
  },
  {
    q: 'How does it integrate with our existing CRM?',
    a: 'We have native integrations with Salesforce, Zoho CRM, LeadSquared, HubSpot, and several real-estate specific platforms. For custom stacks, we provide a robust REST API and Zapier-compatible webhooks. Setup typically takes 2–3 days with our onboarding team.',
  },
  {
    q: 'What happens when a lead wants to speak to a human?',
    a: 'realcx.ai detects escalation intent, whether explicit or through frustration signals, and performs a warm transfer to the next available agent with a full context summary. The agent sees the lead score, conversation notes, and key data before they say a word. No cold handoffs.',
  },
  {
    q: 'Is realcx.ai TRAI and DND compliant?',
    a: 'Yes. All outbound campaigns are built with TRAI regulatory compliance, DND scrubbing, and consent management as defaults. Enterprise plans include additional audit logging and compliance reporting.',
  },
  {
    q: 'How quickly can we go live?',
    a: 'Starter and Growth plans are typically live within 5–7 business days, including CRM setup and voice agent configuration. Enterprise plans with custom flows take 2–4 weeks. We handle all technical setup. You provide your use case, project brief, and CRM access. We deliver a running agent.',
  },
  {
    q: 'Can realcx.ai work with our existing Sell.do setup?',
    a: 'Yes, and this is one of the most common configurations. realcx.ai plugs in as the first-call layer upstream of Sell.do. We call the lead within 60 seconds of portal registration, qualify them, and push structured data into your Sell.do CRM record automatically. Your telecalling team then picks up from a pre-qualified pipeline rather than starting cold.',
  },
]

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)
  const chatBodyRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  const handleToggle = (i: number) => {
    const next = open === i ? null : i
    setOpen(next)
    if (next !== null) {
      setTimeout(() => {
        itemRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }, 160)
    }
  }

  return (
    <section id="faq" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 16px' }}>
          FAQ
        </p>
        <h2 style={{
          fontFamily: F,
          fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
          fontWeight: 700,
          color: '#000d10',
          letterSpacing: '-0.02em',
          margin: '0 0 68px',
          lineHeight: 1.09,
          maxWidth: 640,
        }}>
          Common questions, answered honestly.
        </h2>
      </div>

      <div style={{
        backgroundColor: '#f5f5f5',
        borderRadius: 0,
        padding: '64px 48px 72px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 40,
      }}>
        <div style={{
          width: '100%', maxWidth: 720,
          backgroundColor: '#ffffff',
          borderRadius: 0,
          overflow: 'hidden',
          border: '1px solid rgba(0,13,16,0.1)',
          display: 'flex',
          flexDirection: 'column',
        }}>
          {/* Chat header bar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 20px',
            backgroundColor: '#ffffff',
            borderBottom: '1px solid rgba(0,13,16,0.08)',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {['#FF5F57','#FEBC2E','#28C840'].map(c => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: c }} />
              ))}
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <div style={{
                width: 24, height: 24, borderRadius: '50%', backgroundColor: '#000d10',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="white">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
                </svg>
              </div>
              <span style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#000d10' }}>
                realcx.ai: Common Questions
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E', display: 'block' }}
              />
              <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.04em' }}>LIVE</span>
            </div>
          </div>

          {/* Scrollable chat body */}
          <div
            ref={chatBodyRef}
            style={{
              backgroundColor: '#f5f5f5',
              padding: '20px 20px',
              display: 'flex', flexDirection: 'column', gap: 10,
              maxHeight: 520, overflowY: 'auto', scrollbarWidth: 'none',
            }}
          >
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = open === i
              return (
                <div
                  key={i}
                  ref={el => { itemRefs.current[i] = el }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => handleToggle(i)}
                      aria-expanded={isOpen}
                      style={{
                        maxWidth: '78%', textAlign: 'left',
                        backgroundColor: isOpen ? '#000d10' : '#e8e8e8',
                        border: 'none',
                        borderRadius: 0,
                        padding: '11px 16px',
                        cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                        transition: 'background-color 0.22s',
                      }}
                    >
                      <span style={{
                        fontFamily: F, fontSize: 17, fontWeight: 400,
                        color: isOpen ? '#ffffff' : '#000d10',
                        lineHeight: 1.61,
                        transition: 'color 0.22s',
                      }}>
                        {item.q}
                      </span>
                      <span style={{
                        flexShrink: 0, width: 28, height: 28, borderRadius: '50%',
                        border: `1px solid ${isOpen ? 'rgba(255,255,255,0.3)' : 'rgba(0,13,16,0.2)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'border-color 0.22s',
                      }}>
                        {isOpen ? (
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <line x1="1" y1="1" x2="9" y2="9" stroke="rgba(255,255,255,0.8)" strokeWidth="1.3" strokeLinecap="round"/>
                            <line x1="9" y1="1" x2="1" y2="9" stroke="rgba(255,255,255,0.8)" strokeWidth="1.3" strokeLinecap="round"/>
                          </svg>
                        ) : (
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <line x1="5" y1="1" x2="5" y2="9" stroke="#000d10" strokeWidth="1.2" strokeLinecap="round"/>
                            <line x1="1" y1="5" x2="9" y2="5" stroke="#000d10" strokeWidth="1.2" strokeLinecap="round"/>
                          </svg>
                        )}
                      </span>
                    </button>
                  </div>

                  {/* Answer — opacity-only fade; height resolves instantly so no layout thrash */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="ans"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, paddingTop: 2 }}>
                          <span style={{ fontFamily: F, fontSize: 10, color: '#9AA2B4', paddingLeft: 4 }}>Priya · AI Agent</span>
                          <div style={{
                            maxWidth: '78%',
                            backgroundColor: '#ffffff',
                            borderRadius: 0,
                            padding: '12px 16px',
                            border: '1px solid rgba(0,13,16,0.08)',
                          }}>
                            <p style={{
                              fontFamily: F, fontSize: 17, color: '#8e8e95',
                              lineHeight: 1.61, margin: 0,
                            }}>
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Fake input bar */}
          <div style={{
            padding: '12px 16px',
            backgroundColor: '#ffffff',
            borderTop: '1px solid rgba(0,13,16,0.08)',
            display: 'flex', alignItems: 'center', gap: 10,
            flexShrink: 0,
          }}>
            <div style={{
              flex: 1,
              backgroundColor: '#f5f5f5',
              border: '1px solid rgba(0,13,16,0.08)',
              borderRadius: 0,
              padding: '9px 16px',
            }}>
              <span style={{ fontFamily: F, fontSize: 17, color: '#8e8e95' }}>Ask a question…</span>
            </div>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              backgroundColor: '#000d10',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
