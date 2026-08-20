'use client'

import React from 'react'
import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, MotionConfig } from 'framer-motion'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { getCalTriggerProps } from '@/lib/cal-config'

const LumaSpinLazy          = dynamic(() => import('@/components/ui/luma-spin').then(m => ({ default: m.LumaSpin })))
const IntegrationHeroLazy   = dynamic(() => import('@/components/ui/integration-hero'))
const VoiceSectionLazy      = dynamic(() => import('@/components/sections/voice-section'))
const PricingSectionLazy    = dynamic(() => import('@/components/sections/pricing-section'))
const FAQSectionLazy        = dynamic(() => import('@/components/sections/faq-section'))
const ScaleSectionLazy      = dynamic(() => import('@/components/sections/scale-section'))
const HowItWorksSectionLazy = dynamic(() => import('@/components/sections/how-it-works-section'))
const MarketSectionLazy     = dynamic(() => import('@/components/sections/market-section'))
const FooterCTASectionLazy  = dynamic(() => import('@/components/sections/footer-cta-section'))

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

const SOFTWARE_APPLICATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'realcx.ai',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'AI Voice Agent for Real Estate',
  operatingSystem: 'Web',
  description:
    'AI voice agent and AI sales agent for real estate teams. Calls every lead, performs real estate lead qualification, and completes AI appointment booking for site visits, in Hindi, English, Telugu, Kannada, and Arabic, with native CRM sync.',
  url: 'https://realcx.ai',
  featureList: [
    'AI voice calling for inbound and outbound real estate leads',
    'Real estate lead qualification',
    'AI appointment booking for site visits',
    'Multilingual conversations (Hindi, English, Telugu, Kannada, Arabic)',
    'CRM sync with Salesforce, Zoho CRM, LeadSquared, HubSpot, and Sell.do',
  ],
}

// ─── Loader ───────────────────────────────────────────────────────────────────

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        backgroundColor: '#000',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '1.75rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        style={{ fontFamily: F, fontSize: 30, fontWeight: 400, letterSpacing: '-0.04em' }}
      >
        <span style={{ color: '#fff' }}>realcx</span>
        <span style={{ color: '#bc7155' }}>.ai</span>
      </motion.div>
      <LumaSpinLazy color="rgba(255,255,255,0.75)" />
    </motion.div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Capability',   href: '#capability'    },
  { label: 'Pricing',      href: '#pricing'       },
  { label: 'FAQ',          href: '#faq'           },
  { label: 'Contact',      href: '#contact'       },
]

function Nav() {
  const [light, setLight] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setLight(window.scrollY > window.innerHeight * 2.6)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 767) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const solid = light || mobileOpen
  const ink = solid ? '#000d10' : '#ffffff'
  const inkMuted = solid ? 'rgba(0,13,16,0.5)' : 'rgba(255,255,255,0.6)'

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 40,
      backgroundColor: solid ? 'rgba(255,255,255,0.96)' : 'transparent',
      borderBottom: solid ? '1px solid rgba(0,13,16,0.08)' : 'none',
      transition: 'background-color 0.35s ease, border-color 0.35s ease',
    }}>
      <nav aria-label="Primary" style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 2rem',
        height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Image
          src={solid ? '/logo-nav.png' : '/logo-nav-white.png'}
          alt="realcx.ai"
          width={831}
          height={217}
          priority
          style={{ height: 28, width: 'auto' }}
        />

        <div className="rr-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href}
              style={{ fontFamily: F, fontSize: 17, fontWeight: 400, textDecoration: 'none', color: inkMuted, transition: 'color 0.2s', letterSpacing: '0.01em' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = ink }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = inkMuted }}
            >{label}</a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            {...getCalTriggerProps('nav')}
            style={{
              fontFamily: F, fontSize: 17, fontWeight: 700,
              backgroundColor: light ? '#000d10' : '#ffffff',
              color: light ? '#ffffff' : '#000d10',
              padding: '11px 22px', borderRadius: 1000, textDecoration: 'none',
              border: 'none', cursor: 'pointer',
              transition: 'background-color 0.35s, color 0.35s',
              letterSpacing: '0.01em',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.85' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}
          >Book a Demo</button>

          <button
            type="button"
            className="rr-nav-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="rr-mobile-menu"
            onClick={() => setMobileOpen(v => !v)}
            style={{
              display: 'none',
              flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
              gap: 5, width: 36, height: 36, flexShrink: 0,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            }}
          >
            <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 6 : 0 }} transition={{ duration: 0.2 }} style={{ width: 20, height: 2, backgroundColor: ink, borderRadius: 1, display: 'block' }} />
            <motion.span animate={{ opacity: mobileOpen ? 0 : 1 }} transition={{ duration: 0.2 }} style={{ width: 20, height: 2, backgroundColor: ink, borderRadius: 1, display: 'block' }} />
            <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -6 : 0 }} transition={{ duration: 0.2 }} style={{ width: 20, height: 2, backgroundColor: ink, borderRadius: 1, display: 'block' }} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="rr-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
            style={{ overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.98)', borderBottom: '1px solid rgba(0,13,16,0.08)' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', padding: '8px 2rem 24px' }}>
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  style={{ fontFamily: F, fontSize: 18, fontWeight: 500, color: '#000d10', textDecoration: 'none', padding: '14px 0', borderBottom: '1px solid rgba(0,13,16,0.06)' }}
                >{label}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Phone ────────────────────────────────────────────────────────────────────

const CHAT_SCRIPT: { role: 'AI' | 'LEAD'; text: string }[] = [
  { role: 'AI',   text: 'Hi, this is Priya calling from RealCX. Am I speaking with Rahul?' },
  { role: 'LEAD', text: 'Yes, this is Rahul speaking.' },
  { role: 'AI',   text: 'Hi Rahul! You recently enquired about a 3BHK apartment in Whitefield, Bangalore. Is this a good time to talk?' },
  { role: 'LEAD', text: 'Yes, go ahead.' },
  { role: 'AI',   text: 'Are you buying for self-use or as an investment?' },
  { role: 'LEAD', text: "Self-use. It's for my family." },
  { role: 'AI',   text: "Got it. And roughly what's your budget range?" },
  { role: 'LEAD', text: 'Somewhere between 80 and 90 lakhs.' },
  { role: 'AI',   text: 'Perfect. We have two projects that match: Prestige Sunrise and Sobha Neopolis. Both are in Whitefield with ready possession. Can I book a site visit for you this weekend?' },
  { role: 'LEAD', text: 'Saturday works for me.' },
  { role: 'AI',   text: "Done! Site visit confirmed for Saturday at 11 AM. You'll receive a confirmation SMS shortly. Anything else I can help with?" },
  { role: 'LEAD', text: "No, that's all. Thank you." },
  { role: 'AI',   text: 'Thank you, Rahul. Our team will be there to receive you. Have a great day!' },
]

// Cue points (seconds) for each line in the stitched multi-speaker audio
const CHAT_CUES = [0.0, 3.4, 5.8, 12.0, 13.0, 15.5, 17.8, 20.1, 22.7, 30.9, 32.4, 39.4, 41.7]

const HERO_WAVEFORM = Array.from({ length: 28 }, (_, i) => ({
  h: 4 + Math.sin(i * 0.7) * 6 + ((i * 7 + 3) % 5) * 0.8,
  scaleRange: 0.4 + ((i * 13 + 7) % 10) * 0.12,
  dur: 0.3 + ((i * 11 + 2) % 7) * 0.043,
}))

function CallPlayer({ playing, onToggle, visibleMessages }: {
  playing: boolean; onToggle: () => void; visibleMessages: number
}) {
  const CALL_META = [
    { label: 'Caller', value: '+91 98765 43210' },
    { label: 'Time', value: '11:51 PM · Thu' },
    { label: 'Duration', value: '3m 42s' },
    { label: 'Outcome', value: 'Booked', accent: true },
  ]

  const transcriptRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (transcriptRef.current) transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight
  }, [visibleMessages])

  const hasMessages = visibleMessages > 0

  return (
    <div
      className="rr-hero-phone"
      style={{
        width: '100%', maxWidth: 820,
        backgroundColor: 'rgba(245,243,240,0.97)',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 60px 120px rgba(0,0,0,0.45), 0 20px 50px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.12)',
      }}
    >
      {/* Top bar — waveform + tabs + play button */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 24px',
        borderBottom: '1px solid rgba(0,13,16,0.08)',
        gap: 20,
      }}>
        {/* Waveform viz */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0, height: 24 }}>
          <motion.div
            animate={{ opacity: playing ? 1 : 0.4 }}
            style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: playing ? '#bc7155' : '#8e8e95', flexShrink: 0, marginRight: 4 }}
          />
          {HERO_WAVEFORM.map((bar, i) => (
            <motion.div
              key={i}
              animate={playing ? { scaleY: [1, bar.scaleRange, 1] } : { scaleY: 1 }}
              transition={playing ? { duration: bar.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.02 } : {}}
              style={{
                width: 2, height: bar.h, borderRadius: 1,
                backgroundColor: playing ? '#bc7155' : 'rgba(0,13,16,0.2)',
                transformOrigin: 'center',
                transition: 'background-color 0.3s',
              }}
            />
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1 }}>
          <span style={{
            fontFamily: F, fontSize: 13, fontWeight: 600, color: '#000d10',
            backgroundColor: 'rgba(0,13,16,0.08)', padding: '6px 14px', borderRadius: 6,
            whiteSpace: 'nowrap',
          }}>
            Buyer enquiry · 3BHK Whitefield
          </span>
          <span style={{
            fontFamily: F, fontSize: 13, fontWeight: 400, color: '#8e8e95',
            padding: '6px 14px', whiteSpace: 'nowrap',
          }}>
            Site visit booking
          </span>
        </div>

        {/* Play call button */}
        <button
          onClick={onToggle}
          aria-label={playing ? 'Pause call demo' : 'Play call demo'}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: F, fontSize: 14, fontWeight: 700, color: '#000d10',
            backgroundColor: 'transparent',
            border: '1.5px solid rgba(0,13,16,0.15)',
            borderRadius: 1000, padding: '10px 22px 10px 18px',
            cursor: 'pointer', flexShrink: 0,
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#bc7155'; e.currentTarget.style.color = '#bc7155' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,13,16,0.15)'; e.currentTarget.style.color = '#000d10' }}
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <rect x="2" y="1" width="4" height="12" rx="1" />
              <rect x="8" y="1" width="4" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <polygon points="3,1 12,7 3,13" />
            </svg>
          )}
          {playing ? 'Pause' : 'Play call'}
        </button>
      </div>

      {/* Call metadata row */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        padding: '20px 24px',
        borderBottom: '1px solid rgba(0,13,16,0.06)',
      }}>
        {CALL_META.map(m => (
          <div key={m.label}>
            <p style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, color: 'rgba(0,13,16,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 6px' }}>
              {m.label}
            </p>
            <p style={{
              fontFamily: F, fontSize: 15, fontWeight: 600,
              color: m.accent ? '#bc7155' : '#000d10',
              margin: 0, lineHeight: 1.3,
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              {m.value}
              {m.accent && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7l2.5 2.5L11 4" stroke="#bc7155" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Main area — transcript or idle state */}
      <div style={{ position: 'relative', minHeight: 320 }}>
        <AnimatePresence mode="wait">
          {!hasMessages ? (
            <motion.div
              key="idle"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                padding: '72px 24px 80px', gap: 20,
              }}
            >
              <button
                onClick={onToggle}
                aria-label={playing ? 'Pause call' : 'Play call'}
                style={{
                  width: 72, height: 72,
                  borderRadius: '50%',
                  backgroundColor: 'transparent',
                  border: '1.5px solid rgba(0,13,16,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.25s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#bc7155'; e.currentTarget.style.backgroundColor = 'rgba(188,113,85,0.06)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,13,16,0.15)'; e.currentTarget.style.backgroundColor = 'transparent' }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="rgba(0,13,16,0.65)">
                  <polygon points="7,3 19,11 7,19" />
                </svg>
              </button>
              <p style={{
                fontFamily: 'monospace', fontSize: 11, fontWeight: 600,
                color: 'rgba(0,13,16,0.3)',
                letterSpacing: '0.22em', textTransform: 'uppercase', margin: 0,
              }}>
                Hit play to hear a real conversation
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="transcript"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              style={{ display: 'flex', flexDirection: 'column', height: 320 }}
            >
              {/* Transcript scroll area */}
              <div
                ref={transcriptRef}
                className="chat-scroll"
                style={{
                  flex: 1, overflowY: 'auto', scrollbarWidth: 'none',
                  padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 6,
                }}
              >
                {CHAT_SCRIPT.slice(0, visibleMessages).map((msg, i) => {
                  const isAI = msg.role === 'AI'
                  const isLast = i === visibleMessages - 1
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                      style={{
                        display: 'flex', gap: 10, alignItems: 'flex-start',
                        padding: '8px 0',
                      }}
                    >
                      {/* Speaker label */}
                      <span style={{
                        fontFamily: F, fontSize: 11, fontWeight: 700,
                        color: isAI ? '#bc7155' : 'rgba(0,13,16,0.35)',
                        flexShrink: 0, width: 44, paddingTop: 1,
                        textTransform: 'uppercase', letterSpacing: '0.04em',
                      }}>
                        {isAI ? 'Priya' : 'Lead'}
                      </span>
                      <span style={{
                        fontFamily: F, fontSize: 14, lineHeight: 1.55,
                        color: isAI ? '#000d10' : 'rgba(0,13,16,0.55)',
                        fontWeight: isAI ? 500 : 400,
                      }}>
                        {msg.text}
                        {isLast && playing && (
                          <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.9, repeat: Infinity }}
                            style={{ display: 'inline-block', marginLeft: 2, width: 2, height: 14, backgroundColor: '#bc7155', verticalAlign: 'text-bottom', borderRadius: 1 }}
                          />
                        )}
                      </span>
                    </motion.div>
                  )
                })}
              </div>

              {/* Bottom control bar */}
              <div style={{
                padding: '12px 24px', borderTop: '1px solid rgba(0,13,16,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                flexShrink: 0,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {playing && (
                    <motion.div
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
                    >
                      {[3, 5, 7, 5, 3].map((h, j) => (
                        <motion.span key={j}
                          animate={{ scaleY: [1, 2, 1] }}
                          transition={{ duration: 0.35 + j * 0.05, repeat: Infinity, ease: 'easeInOut', delay: j * 0.06 }}
                          style={{ display: 'block', width: 2, height: h, backgroundColor: '#bc7155', borderRadius: 1, transformOrigin: 'center' }}
                        />
                      ))}
                    </motion.div>
                  )}
                  <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(0,13,16,0.35)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    {playing ? 'Live transcript · Priya AI Agent' : 'Paused'}
                  </span>
                </div>
                <button
                  onClick={onToggle}
                  aria-label={playing ? 'Pause' : 'Resume'}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontFamily: F, fontSize: 12, fontWeight: 600, color: playing ? '#bc7155' : 'rgba(0,13,16,0.5)',
                    background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0',
                    transition: 'color 0.2s',
                  }}
                >
                  {playing ? (
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor">
                      <rect x="2" y="1" width="4" height="12" rx="1" />
                      <rect x="8" y="1" width="4" height="12" rx="1" />
                    </svg>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor">
                      <polygon points="3,1 12,7 3,13" />
                    </svg>
                  )}
                  {playing ? 'Pause' : 'Resume'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ─── Hero section ─────────────────────────────────────────────────────────────

function HeroSection({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll()
  const prefersReducedMotion = useReducedMotion()
  const [callPlaying, setCallPlaying] = useState(false)
  const [visibleMessages, setVisibleMessages] = useState(0)
  const heroAudioRef = useRef<HTMLAudioElement | null>(null)

  const getAudio = useCallback(() => {
    if (!heroAudioRef.current) {
      const audio = new Audio('/audio/multi-speaker.wav')
      audio.addEventListener('timeupdate', () => {
        const t = audio.currentTime
        let count = 0
        for (let i = 0; i < CHAT_CUES.length; i++) {
          if (t >= CHAT_CUES[i]) count = i + 1
        }
        setVisibleMessages(count)
      })
      audio.addEventListener('ended', () => {
        setCallPlaying(false)
        setVisibleMessages(CHAT_SCRIPT.length)
      })
      heroAudioRef.current = audio
    }
    return heroAudioRef.current
  }, [])

  const toggleCall = useCallback(() => {
    const audio = getAudio()
    if (callPlaying) {
      audio.pause()
      setCallPlaying(false)
    } else {
      if (visibleMessages >= CHAT_SCRIPT.length) {
        audio.currentTime = 0
        setVisibleMessages(0)
      }
      audio.play().catch(() => {})
      setCallPlaying(true)
    }
  }, [callPlaying, visibleMessages, getAudio])

  useEffect(() => { return () => { heroAudioRef.current?.pause() } }, [])

  const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3)
  const vh = () => (typeof window !== 'undefined' ? window.innerHeight : 800)

  const headingOp = useTransform(scrollY, (v: number) => {
    const s = vh() * 0.06, e = vh() * 0.22
    return Math.max(0, Math.min(1, 1 - (v - s) / (e - s)))
  })
  const headingY = useTransform(scrollY, (v: number) => {
    const s = vh() * 0.06, e = vh() * 0.22
    return -32 * Math.max(0, Math.min(1, (v - s) / (e - s)))
  })
  const hintOp = useTransform(scrollY, (v: number) =>
    Math.max(0, 1 - v / (vh() * 0.08))
  )
  const playerY = useTransform(scrollY, (v: number) => {
    const p = easeOutCubic(Math.max(0, Math.min(1, v / (vh() * 0.92))))
    return `${52 * (1 - p)}vh`
  })
  const playerScale = useTransform(scrollY, (v: number) => {
    const p = easeOutCubic(Math.max(0, Math.min(1, v / (vh() * 0.92))))
    return 0.72 + 0.28 * p
  })
  const playerOp = useTransform(scrollY, (v: number) => {
    const p = Math.max(0, Math.min(1, v / (vh() * 0.5)))
    return p
  })

  return (
    <div style={{ height: '300vh', position: 'relative' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', backgroundColor: '#000d10',
      }}>
        {/* Hero background — video, falling back to the static frame for
            prefers-reduced-motion users */}
        {prefersReducedMotion ? (
          <Image
            src="/Hero image 1.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            fetchPriority="high"
            quality={60}
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
        ) : (
          <video
            aria-hidden="true"
            autoPlay
            muted
            loop
            playsInline
            poster="/Hero image 1.png"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center',
            }}
          >
            <source src="/Hero Image video.mp4" type="video/mp4" />
          </video>
        )}

        {/* Heading — entrance on ready, then fades on scroll */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 2rem' }}>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}
          >
            {/* Label pill */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 8 }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '7px 16px', borderRadius: 1000, marginBottom: 28,
                border: '1px solid rgba(255,255,255,0.28)',
                backgroundColor: 'rgba(0,13,16,0.55)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155', flexShrink: 0 }} />
              <span style={{ fontFamily: F, fontSize: 14, fontWeight: 400, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>AI Voice Agent for Real Estate</span>
            </motion.div>

            {/* Scroll-driven fade */}
            <motion.div style={{ opacity: headingOp, y: headingY, textAlign: 'center' }}>
              <h1 style={{
                fontFamily: F, fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)', fontWeight: 700,
                letterSpacing: '-0.03em', lineHeight: 1.06, margin: 0, color: '#ffffff',
                textShadow: '0 2px 28px rgba(0,0,0,0.5), 0 1px 6px rgba(0,0,0,0.55)',
              }}>
                <span style={{ display: 'block' }}>Your team calls 15.</span>
                <span style={{ display: 'block', marginBottom: 36 }}>realcx.ai calls all 500.</span>
              </h1>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
                transition={{ delay: 0.45, duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}
              >
                <button
                  {...getCalTriggerProps('hero')}
                  style={{
                    fontFamily: F, fontSize: 17, fontWeight: 700,
                    color: '#000d10', backgroundColor: '#ffffff',
                    padding: '14px 26px', borderRadius: 1000,
                    textDecoration: 'none', display: 'inline-block',
                    border: 'none', cursor: 'pointer',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.85' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}
                >
                  Book a Demo
                </button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 6 }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            style={{ position: 'absolute', bottom: '2.5rem' }}
          >
            <motion.div style={{ opacity: hintOp }}>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}
              >
                <span style={{ fontFamily: F, fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Call player — eased scroll entrance */}
        <motion.div
          className="rr-hero-phone"
          style={{
            position: 'absolute', inset: 0, zIndex: 3,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '0 2rem',
            y: playerY,
            scale: playerScale,
            opacity: playerOp,
          }}
        >
          <CallPlayer playing={callPlaying} onToggle={toggleCall} visibleMessages={visibleMessages} />
        </motion.div>

      </div>
    </div>
  )
}



// ─── Footer ───────────────────────────────────────────────────────────────────

const FOOTER_NAV = [
  {
    heading: 'Product',
    links: [
      { label: 'Capability',    href: '#capability'   },
      { label: 'How It Works',  href: '#how-it-works' },
      { label: 'Built for Scale', href: '#scale'      },
      { label: 'Pricing',       href: '#pricing'      },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Markets',  href: '#markets' },
      { label: 'FAQ',      href: '#faq'     },
      { label: 'Contact',  href: '#contact' },
    ],
  },
]

function Footer() {
  return (
    <footer style={{ backgroundColor: '#000d10', padding: '80px 2rem 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Top grid */}
        <div className="rr-footer-cols" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, paddingBottom: 64, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Brand col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <span style={{ fontFamily: F, fontSize: 20, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em' }}>
                realcx<span style={{ color: '#bc7155' }}>.ai</span>
              </span>
            </div>
            <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: 0, maxWidth: 280 }}>
              AI voice agents that call, qualify, and convert real estate leads, in the languages they actually speak.
            </p>
          </div>

          {/* Nav cols */}
          {FOOTER_NAV.map(col => (
            <div key={col.heading}>
              <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 20px' }}>
                {col.heading}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {col.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#8e8e95' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 0 32px', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ fontFamily: F, fontSize: 14, color: '#8e8e95', margin: 0 }}>
            © {new Date().getFullYear()} realcx.ai. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms of Service', href: '/terms' },
              { label: 'Cookie Policy', href: '/cookies' },
            ].map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{ fontFamily: F, fontSize: 14, color: '#8e8e95', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#8e8e95' }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  const [timeElapsed, setTimeElapsed] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      setTimeElapsed(true)
      return
    }

    let cancelled = false
    // Hold the branded loader just long enough for its own entrance to play
    // and for fonts to be ready, capped low so real readiness — not a fixed
    // clock — decides when the hero can paint.
    const minDisplay = new Promise<void>(resolve => setTimeout(resolve, 500))
    const fontsReady = typeof document !== 'undefined' && 'fonts' in document
      ? document.fonts.ready.catch(() => undefined)
      : Promise.resolve()
    const maxWait = new Promise<void>(resolve => setTimeout(resolve, 1200))

    Promise.all([minDisplay, Promise.race([fontsReady, maxWait])]).then(() => {
      if (!cancelled) setTimeElapsed(true)
    })

    return () => { cancelled = true }
  }, [prefersReducedMotion])

  const loaderVisible = !timeElapsed

  return (
    <MotionConfig reducedMotion="user">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_APPLICATION_JSON_LD) }}
      />

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.3; transform: scale(0.7); }
        }
        .chat-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      <AnimatePresence mode="wait">
        {loaderVisible && <Loader key="loader" />}
      </AnimatePresence>

      <Nav />

      <main id="main-content">
        <HeroSection ready={!loaderVisible} />
        <ScaleSectionLazy />
        <HowItWorksSectionLazy />
        <VoiceSectionLazy />
        <IntegrationHeroLazy />
        <PricingSectionLazy />
        <FAQSectionLazy />
        <MarketSectionLazy />
        <FooterCTASectionLazy />
        <Footer />

        {/* Happening.design credit strip */}
        <div style={{
          backgroundColor: '#2D54E8',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          padding: '7px 0',
          userSelect: 'none',
        }}>
          <div className="happening-marquee" style={{ display: 'inline-flex', gap: 0 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: '14px',
                paddingRight: 14,
                fontFamily: F, fontSize: 12, color: 'rgba(255,255,255,0.82)',
              }}>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 5 }}>●</span>
                {'Made with ♥ by '}
                <a
                  href="https://happening.design/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: F, fontSize: 12, fontWeight: 700,
                    color: '#ffffff', textDecoration: 'none',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
                >
                  happening.design
                </a>
              </span>
            ))}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes happening-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .happening-marquee {
          animation: happening-scroll 22s linear infinite;
        }
        .happening-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </MotionConfig>
  )
}
