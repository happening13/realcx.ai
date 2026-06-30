'use client'

import React from 'react'
import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { LumaSpin } from '@/components/ui/luma-spin'
import IntegrationHero from '@/components/ui/integration-hero'
import { WorldMap } from '@/components/ui/map'
import { AIAgentViz } from '@/components/ui/ai-agent-viz'
import { StorySection, PunchlineScrub } from '@/components/ui/gsap-story'

const VoiceSectionLazy      = dynamic(() => import('@/components/sections/voice-section'))
const PricingSectionLazy    = dynamic(() => import('@/components/sections/pricing-section'))
const FAQSectionLazy        = dynamic(() => import('@/components/sections/faq-section'))

const F = 'HelveticaNowDisplay, var(--font-inter), ui-sans-serif, system-ui, sans-serif'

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
      <LumaSpin color="rgba(255,255,255,0.75)" />
    </motion.div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Features',     href: '#features'     },
  { label: 'Pricing',      href: '#pricing'       },
  { label: 'FAQ',          href: '#faq'           },
  { label: 'Contact',      href: '#contact'       },
]

function Nav() {
  const [light, setLight] = useState(false)

  useEffect(() => {
    const onScroll = () => setLight(window.scrollY > window.innerHeight * 2.6)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const ink = light ? '#000d10' : '#ffffff'
  const inkMuted = light ? 'rgba(0,13,16,0.5)' : 'rgba(255,255,255,0.6)'

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 40,
      backgroundColor: light ? 'rgba(255,255,255,0.96)' : 'transparent',
      borderBottom: light ? '1px solid rgba(0,13,16,0.08)' : 'none',
      transition: 'background-color 0.35s ease, border-color 0.35s ease',
    }}>
      <nav style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 2rem',
        height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: F, fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', color: ink, transition: 'color 0.35s' }}>
          realcx.ai
        </span>

        <div className="rr-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href}
              style={{ fontFamily: F, fontSize: 17, fontWeight: 400, textDecoration: 'none', color: inkMuted, transition: 'color 0.2s', letterSpacing: '0.01em' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = ink }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = inkMuted }}
            >{label}</a>
          ))}
        </div>

        <a href="/demo" style={{
          fontFamily: F, fontSize: 17, fontWeight: 700,
          backgroundColor: light ? '#000d10' : '#ffffff',
          color: light ? '#ffffff' : '#000d10',
          padding: '11px 22px', borderRadius: 1000, textDecoration: 'none',
          transition: 'background-color 0.35s, color 0.35s',
          letterSpacing: '0.01em',
        }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.85' }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
        >Book a Demo</a>
      </nav>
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
    return 0.15 + 0.85 * p
  })

  return (
    <div style={{ height: '300vh', position: 'relative' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', backgroundColor: '#000d10',
      }}>
        {/* Hero background image */}
        <Image
          src="/Hero image 1.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center', opacity: 0.55 }}
        />

        {/* Dark vignette overlay */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'radial-gradient(ellipse at center, rgba(0,13,16,0.1) 0%, rgba(0,13,16,0.65) 100%)',
        }} />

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
                border: '1px solid rgba(255,255,255,0.18)',
                backgroundColor: 'rgba(255,255,255,0.06)',
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155', flexShrink: 0 }} />
              <span style={{ fontFamily: F, fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>AI Voice Agent for Real Estate</span>
            </motion.div>

            {/* Scroll-driven fade */}
            <motion.div style={{ opacity: headingOp, y: headingY, textAlign: 'center' }}>
              <h1 style={{ fontFamily: F, fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.06, margin: 0 }}>
                <span style={{ display: 'block', color: '#ffffff' }}>Every enquiry deserves a conversation.</span>
                <span style={{ display: 'block', color: '#ffffff', marginBottom: 36 }}><span style={{ color: '#bc7155' }}>realcx.ai</span> starts all of them.</span>
              </h1>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
                transition={{ delay: 0.45, duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}
              >
                <a
                  href="/demo"
                  style={{
                    fontFamily: F, fontSize: 17, fontWeight: 700,
                    color: '#000d10', backgroundColor: '#ffffff',
                    padding: '14px 26px', borderRadius: 1000,
                    textDecoration: 'none', display: 'inline-block',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.88' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
                >
                  Book a Demo
                </a>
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

// ─── Scale visualization section ─────────────────────────────────────────────

const CALL_FEED_DATA = [
  { name: 'Rahul M.', location: 'Whitefield, BLR', duration: '2:34', outcome: 'Site visit booked', outcomeColor: '#22C55E' },
  { name: 'Priya S.', location: 'Banjara Hills, HYD', duration: '3:12', outcome: 'Qualified', outcomeColor: '#bc7155' },
  { name: 'Amit K.', location: 'Koramangala, BLR', duration: '1:48', outcome: 'Site visit booked', outcomeColor: '#22C55E' },
  { name: 'Sneha R.', location: 'Electronic City', duration: '2:05', outcome: 'Follow-up scheduled', outcomeColor: '#8e8e95' },
  { name: 'Vikram D.', location: 'Gachibowli, HYD', duration: '3:41', outcome: 'Site visit booked', outcomeColor: '#22C55E' },
  { name: 'Meera P.', location: 'Jubilee Hills, HYD', duration: '1:22', outcome: 'Qualified', outcomeColor: '#bc7155' },
  { name: 'Arjun T.', location: 'Sarjapur Road', duration: '2:56', outcome: 'Site visit booked', outcomeColor: '#22C55E' },
  { name: 'Kavita N.', location: 'Kondapur, HYD', duration: '1:55', outcome: 'Follow-up scheduled', outcomeColor: '#8e8e95' },
]

const CALL_WAVE = Array.from({ length: 24 }, (_, i) => ({
  h: 3 + Math.sin(i * 0.8) * 4 + ((i * 7 + 2) % 5) * 0.8,
  phase: ((i * 11 + 3) % 8) * 0.05,
  dur: 0.3 + ((i * 13 + 5) % 7) * 0.04,
}))

function CallCard({ data, index, isActive }: { data: typeof CALL_FEED_DATA[0]; index: number; isActive: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.12, ease: [0.25, 1, 0.5, 1] }}
      style={{
        padding: '14px 16px',
        backgroundColor: isActive ? 'rgba(188,113,85,0.06)' : 'transparent',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex', alignItems: 'center', gap: 12,
        transition: 'background-color 0.4s',
      }}
    >
      {/* Status dot */}
      <div style={{ flexShrink: 0, position: 'relative' }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%',
          backgroundColor: isActive ? '#bc7155' : data.outcomeColor,
          transition: 'background-color 0.4s',
        }} />
        {isActive && (
          <motion.div
            animate={{ scale: [1, 2, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', inset: -3, borderRadius: '50%', border: '1px solid #bc7155' }}
          />
        )}
      </div>

      {/* Name + location */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#ffffff', margin: 0, lineHeight: 1.2 }}>
          {data.name}
        </p>
        <p style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.35)', margin: '2px 0 0', lineHeight: 1 }}>
          {data.location}
        </p>
      </div>

      {/* Waveform or outcome */}
      {isActive ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0, height: 16 }}>
          {CALL_WAVE.slice(0, 12).map((bar, j) => (
            <motion.div
              key={j}
              animate={{ scaleY: [1, bar.h / 3, 1] }}
              transition={{ duration: bar.dur, repeat: Infinity, ease: 'easeInOut', delay: bar.phase }}
              style={{
                width: 1.5, height: bar.h, borderRadius: 1,
                backgroundColor: '#bc7155', transformOrigin: 'center',
              }}
            />
          ))}
        </div>
      ) : (
        <span style={{
          fontFamily: F, fontSize: 11, fontWeight: 600,
          color: data.outcomeColor,
          flexShrink: 0, whiteSpace: 'nowrap',
        }}>
          {data.outcome}
        </span>
      )}

      {/* Duration */}
      <span style={{
        fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.3)',
        flexShrink: 0, fontVariantNumeric: 'tabular-nums', width: 32, textAlign: 'right',
      }}>
        {data.duration}
      </span>
    </motion.div>
  )
}

function LiveCallFeed() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCount, setActiveCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let count = 0
    const interval = setInterval(() => {
      count++
      setActiveCount(count)
      if (count >= CALL_FEED_DATA.length) clearInterval(interval)
    }, 500)
    return () => clearInterval(interval)
  }, [inView])

  const completedCount = Math.max(0, activeCount - 3)
  const activeIndices = new Set<number>()
  for (let i = Math.max(0, activeCount - 3); i < activeCount; i++) activeIndices.add(i)

  return (
    <div ref={ref}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            backgroundColor: activeIndices.size > 0 ? '#22C55E' : 'rgba(255,255,255,0.2)',
            transition: 'background-color 0.4s',
          }} />
          <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Live Call Feed
          </span>
        </div>
        <span style={{ fontFamily: F, fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
          {activeIndices.size} active
        </span>
      </div>

      {/* Call rows — active first, then completed */}
      <div style={{ maxHeight: 380, overflowY: 'auto', scrollbarWidth: 'none' }} className="chat-scroll">
        {CALL_FEED_DATA.slice(0, activeCount)
          .map((data, i) => ({ data, i, active: activeIndices.has(i) }))
          .sort((a, b) => (a.active === b.active ? a.i - b.i : a.active ? -1 : 1))
          .map(({ data, i, active }) => (
            <CallCard key={i} data={data} index={i} isActive={active} />
          ))}
      </div>

      {/* Footer stats */}
      <div style={{
        display: 'flex', borderTop: '1px solid rgba(255,255,255,0.06)',
        backgroundColor: 'rgba(255,255,255,0.02)',
      }}>
        <div style={{ flex: 1, padding: '16px 20px', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 4px' }}>
            Calls Made
          </p>
          <p style={{ fontFamily: F, fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.03em', margin: 0, fontVariantNumeric: 'tabular-nums' }}>
            {activeCount}
          </p>
        </div>
        <div style={{ flex: 1, padding: '16px 20px', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 4px' }}>
            Site Visits
          </p>
          <p style={{ fontFamily: F, fontSize: 22, fontWeight: 700, color: '#22C55E', letterSpacing: '-0.03em', margin: 0, fontVariantNumeric: 'tabular-nums' }}>
            {CALL_FEED_DATA.slice(0, completedCount).filter(d => d.outcome === 'Site visit booked').length}
          </p>
        </div>
        <div style={{ flex: 1, padding: '16px 20px' }}>
          <p style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 4px' }}>
            Avg. Response
          </p>
          <p style={{ fontFamily: F, fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.03em', margin: 0 }}>
            {activeCount > 0 ? '<1' : '--'}
            <span style={{ fontSize: 12, fontWeight: 400, color: 'rgba(255,255,255,0.3)', marginLeft: 3 }}>{activeCount > 0 ? 'min' : ''}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

function ScaleSection() {
  return (
    <section style={{ backgroundColor: '#0f0f1c', padding: '120px 2rem' }}>
      <div className="rr-roi-cols" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 72, alignItems: 'center' }}>

        {/* Left — copy */}
        <div>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            Built for Scale
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.12, margin: '0 0 24px' }}>
            When 120 buyers enquire at once, your sales team can't call them all.
            <span style={{ display: 'block', color: '#bc7155', marginTop: 8 }}>realcx.ai can.</span>
          </h2>
          <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: 0 }}>
            Hundreds of enquiries can arrive within minutes during a launch. realcx.ai calls every lead instantly, qualifies them, and books site visits while your team focuses on closing.
          </p>
        </div>

        {/* Right — live call feed */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          style={{
            backgroundColor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            overflow: 'hidden',
          }}
        >
          <LiveCallFeed />
        </motion.div>

      </div>
    </section>
  )
}

// ─── Bento section ────────────────────────────────────────────────────────────


const FEATURE_CARDS = [
  {
    title: 'Your best sales rep never sleeps.',
    body: 'Every lead, every enquiry, every hour, called, qualified, and followed up automatically.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000d10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14.5"/>
      </svg>
    ),
  },
  {
    title: 'The call starts it. WhatsApp finishes it.',
    body: 'Confirmation, brochure, directions, reminders, sent automatically.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000d10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        <polyline points="9 11 12 14 17 9"/>
      </svg>
    ),
  },
  {
    title: 'More site visits from the same leads.',
    body: 'Not more budget. Not more headcount. Just faster follow-up.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000d10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
  },
  {
    title: 'Enterprise-grade calling infrastructure.',
    body: 'Carrier-grade reliability. Scales from 10 to 10,000 calls a day without a missed connection.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000d10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
]

function BentoSection() {
  return (
    <section id="features" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Two-col: editorial left + 2×2 cards right */}
        <div className="rr-bento-cols" style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: 80, alignItems: 'start', marginBottom: 72 }}>

          {/* Left — sticky editorial */}
          <div style={{ position: 'sticky', top: 120 }}>
            <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
              Features
            </p>
            <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 28px' }}>
              Everything your sales team needs.<br />Without adding to it.
            </h2>
            <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 16px' }}>
              realcx.ai handles the first call, qualification, follow-up, and booking, in the languages your leads actually speak.
            </p>
            <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: 0 }}>
              Your team walks in to pre-qualified leads, confirmed site visits, and a CRM that&apos;s already updated.
            </p>
          </div>

          {/* Right — card grid (2×2 + full-width 5th) */}
          <div className="rr-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '52px 48px' }}>
            {FEATURE_CARDS.map((card, i) => (
              <div key={card.title} style={i === 4 ? { gridColumn: '1 / 3', borderTop: '1px solid rgba(0,13,16,0.08)', paddingTop: 52 } : {}}>
                <div style={{
                  width: 68, height: 68,
                  border: '1.5px dashed rgba(0,13,16,0.2)',
                  borderRadius: 14,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 24,
                }}>
                  {card.icon}
                </div>
                <h3 style={{ fontFamily: F, fontSize: 20, fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 10px' }}>
                  {card.title}
                </h3>
                <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: 0, maxWidth: i === 4 ? 560 : undefined }}>
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

// ─── Market section ───────────────────────────────────────────────────────────

// ─── Voice section ────────────────────────────────────────────────────────────

type VoiceDemo = { flag: string; name: string; rtl?: boolean; audioSrc: string; waveform: number[]; lines: { role: 'AI' | 'LEAD'; text: string }[] }

const VOICE_DEMOS: Record<string, VoiceDemo> = {
  English: {
    flag: '🇬🇧', name: 'English', audioSrc: '/audio/English.mp3',
    waveform: [3,6,11,15,9,18,12,7,20,14,8,22,16,10,24,18,12,20,15,9,22,16,11,18,13,8,15,19,10,16,12,7,14,18,11,9],
    lines: [{ role: 'AI', text: "Hello, I'm Priya. How can I help you find the right property today?" }],
  },
  Hindi: {
    flag: '🇮🇳', name: 'Hindi', audioSrc: '/audio/Hindi.mp3',
    waveform: [5,12,8,18,14,22,9,16,11,20,7,15,19,10,24,13,8,21,16,12,20,9,17,14,8,22,15,11,18,13,7,19,12,16,10,20],
    lines: [{ role: 'AI', text: "नमस्ते, मैं प्रिया हूँ। आज मैं आपकी सही प्रॉपर्टी ढूंढने में कैसे मदद कर सकती हूँ?" }],
  },
  Telugu: {
    flag: '🇮🇳', name: 'Telugu', audioSrc: '/audio/Telugu.mp3',
    waveform: [8,14,18,11,22,16,9,20,13,7,24,15,10,19,12,17,14,8,22,16,11,20,9,18,13,7,21,15,10,24,12,17,14,8,20,16],
    lines: [{ role: 'AI', text: "నమస్కారం, నేను ప్రియా. మీకు సరైన ప్రాపర్టీని కనుగొనడంలో నేను ఎలా సహాయపడగలను?" }],
  },
  Kannada: {
    flag: '🇮🇳', name: 'Kannada', audioSrc: '/audio/Kannada.mp3',
    waveform: [6,16,9,20,13,18,11,24,15,8,22,12,17,10,19,14,7,21,16,9,20,13,18,11,24,15,8,22,12,17,10,19,14,7,21,16],
    lines: [{ role: 'AI', text: "ನಮಸ್ಕಾರ, ನಾನು ಪ್ರಿಯಾ. ನಿಮಗೆ ಸರಿಯಾದ ಪ್ರಾಪರ್ಟಿಯನ್ನು ಹುಡುಕಲು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?" }],
  },
  Arabic: {
    flag: '🇦🇪', name: 'Arabic', rtl: true, audioSrc: '/audio/Arabic.mp3',
    waveform: [11,7,20,14,8,22,16,10,18,13,24,9,17,12,20,15,8,22,14,7,19,11,16,10,24,13,18,12,20,15,9,21,14,8,22,16],
    lines: [{ role: 'AI', text: "مرحباً، أنا بريا. كيف يمكنني مساعدتك في العثور على العقار المناسب لك اليوم؟" }],
  },
}

const DEMO_KEYS = Object.keys(VOICE_DEMOS)

const VOICE_FEATURES = [
  { label: 'Natural Pauses',                  desc: 'Breathes like a person. Silence lands where it should.' },
  { label: 'Interruptions & Turn Taking',     desc: 'Listens when cut off. Picks up the thread. Never stumbles.' },
  { label: 'Human-like Voice Tone',           desc: 'Warm, unhurried, and consistent across every call.' },
  { label: 'Context Awareness',               desc: 'Carries the full conversation forward, not just the last line.' },
  { label: 'Lead Qualification Intelligence', desc: 'Budget, intent, timeline, gathered without feeling like a form.' },
  { label: 'Regional Language Support',       desc: 'Hindi, Telugu, Kannada, Arabic, fluent, not translated.' },
  { label: 'Near Human Conversational Flow',  desc: 'No branching scripts. Actual dialogue.' },
]


function VoiceSection() {
  const [activeLang, setActiveLang] = useState('English')
  const [playing, setPlaying] = useState(false)
  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([])
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const demo = VOICE_DEMOS[activeLang]

  const stopPlayback = () => {
    timerRefs.current.forEach(clearTimeout)
    timerRefs.current = []
    if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0 }
    setPlaying(false)
  }

  const startPlayback = () => {
    stopPlayback()
    if (!audioRef.current) audioRef.current = new Audio()
    const audio = audioRef.current
    audio.src = demo.audioSrc
    audio.currentTime = 0
    audio.play().catch(() => {})
    audio.addEventListener('ended', () => { setPlaying(false) }, { once: true })
    setPlaying(true)
  }

  const togglePlay = () => playing ? stopPlayback() : startPlayback()

  useEffect(() => {
    stopPlayback()
  }, [activeLang]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => { audioRef.current?.pause() }
  }, [])

  return (
    <section style={{ backgroundColor: '#000d10', padding: '120px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Label + heading */}
        <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
          Voice Experience
        </p>
        <h2 style={{ fontFamily: F, fontSize: 'clamp(2.5rem, 4.5vw, 4rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.025em', lineHeight: 1.06, margin: '0 0 20px', maxWidth: 680 }}>
          Conversations that feel real.
        </h2>
        <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 72px', maxWidth: 560 }}>
          Leads ask questions. They interrupt. They go off-script. Priya handles it, and most leads never realise they&apos;re not talking to a person.
        </p>

        {/* Two-column body */}
        <div className="rr-voice-cols" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 72, alignItems: 'start' }}>

          {/* LEFT — player */}
          <div style={{ position: 'sticky', top: 100 }}>

            {/* Player card */}
            <div style={{ backgroundColor: '#151623', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>

              {/* Top bar */}
              <div style={{ padding: '16px 28px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <motion.div
                    animate={{ opacity: playing ? [1, 0.2, 1] : 0.7 }}
                    transition={{ duration: 1.3, repeat: playing ? Infinity : 0, ease: 'easeInOut' }}
                    style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: playing ? '#22C55E' : '#bc7155' }}
                  />
                  <span style={{ fontFamily: F, fontSize: 15, fontWeight: 700, color: '#d5d3d4' }}>
                    Priya · {demo.name} Demo
                  </span>
                </div>
                <AnimatePresence>
                  {playing && (
                    <motion.span
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      style={{ fontFamily: F, fontSize: 11, color: '#22C55E', fontWeight: 700, letterSpacing: '0.08em' }}
                    >
                      ● LIVE
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Waveform — per-language signature */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLang}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ padding: '44px 40px 12px', display: 'flex', alignItems: 'center', gap: 3, height: 180 }}
                >
                  {demo.waveform.map((h, i) => (
                    <motion.div
                      key={i}
                      style={{
                        flex: 1, borderRadius: 1, minWidth: 0,
                        backgroundColor: playing
                          ? (i % 3 === 0 ? '#bc7155' : i % 3 === 1 ? 'rgba(188,113,85,0.5)' : 'rgba(188,113,85,0.22)')
                          : 'rgba(255,255,255,0.1)',
                        transition: 'background-color 0.4s ease',
                      }}
                      animate={playing
                        ? { height: [`${h * 3.2}px`, `${h * 0.5}px`, `${h * 3.9}px`, `${h * 0.7}px`, `${h * 3.0}px`] }
                        : { height: `${Math.max(h * 0.75, 4)}px` }
                      }
                      transition={playing
                        ? { duration: 0.48 + (i % 7) * 0.06, repeat: Infinity, ease: 'easeInOut', delay: i * 0.026 }
                        : { duration: 0.45, ease: [0.25, 1, 0.5, 1] }
                      }
                    />
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Voice activity indicator */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 40px 16px' }}>
                <AnimatePresence>
                  {playing && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      style={{ display: 'flex', alignItems: 'center', gap: 3, overflow: 'hidden' }}
                    >
                      {Array.from({ length: 9 }).map((_, j) => (
                        <motion.div
                          key={j}
                          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.55 + j * 0.04, repeat: Infinity, ease: 'easeInOut', delay: j * 0.06 }}
                          style={{ width: 2, height: 12, backgroundColor: '#bc7155', borderRadius: 1, transformOrigin: 'center' }}
                        />
                      ))}
                      <span style={{ fontFamily: F, fontSize: 11, color: '#bc7155', fontWeight: 600, marginLeft: 6, whiteSpace: 'nowrap' }}>
                        Speaking in {demo.name}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Play button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '0 40px 44px' }}>
                <motion.button
                  onClick={togglePlay}
                  aria-label={playing ? `Pause ${demo.name} demo` : `Play ${demo.name} demo`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    width: 68, height: 68, borderRadius: 1000,
                    backgroundColor: '#bc7155', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}
                >
                  <AnimatePresence mode="wait">
                    {playing ? (
                      <motion.svg key="pause" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.14 }} width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
                      </motion.svg>
                    ) : (
                      <motion.svg key="play" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.14 }} width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <polygon points="6,3 20,12 6,21"/>
                      </motion.svg>
                    )}
                  </AnimatePresence>
                </motion.button>
                <AnimatePresence>
                  {!playing && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: 0 }}>
                      Press play to hear Priya
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Language chips */}
            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              {DEMO_KEYS.map(key => {
                const d = VOICE_DEMOS[key]
                const isActive = key === activeLang
                return (
                  <button
                    key={key}
                    onClick={() => setActiveLang(key)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 7,
                      padding: '9px 18px', borderRadius: 1000,
                      border: `1px solid ${isActive ? '#ffffff' : 'rgba(255,255,255,0.14)'}`,
                      backgroundColor: isActive ? '#ffffff' : 'transparent',
                      cursor: 'pointer', transition: 'all 0.2s ease',
                    }}
                  >
                    <span style={{ fontSize: 13 }}>{d.flag}</span>
                    <span style={{ fontFamily: F, fontSize: 14, fontWeight: isActive ? 700 : 400, color: isActive ? '#000d10' : '#8e8e95', transition: 'color 0.2s' }}>
                      {d.name}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Per-language transcript */}
            <div style={{ marginTop: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.08em', textTransform: 'uppercase', margin: 0 }}>
                  Sample Conversation
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155', display: 'inline-block' }} />
                  <span style={{ fontFamily: F, fontSize: 13, color: '#8e8e95' }}>Priya · AI Agent</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLang}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
                  className="chat-scroll"
                  style={{
                    backgroundColor: '#000d10',
                    border: '1px solid rgba(255,255,255,0.07)',
                    padding: '20px',
                    maxHeight: 360,
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                  }}
                >
                  {demo.lines.map((line, i) => {
                    const isAI = line.role === 'AI'
                    const isRtl = demo.rtl
                    return (
                      <div
                        key={i}
                        style={{ display: 'flex', gap: 12, alignItems: 'flex-start', direction: isRtl ? 'rtl' : 'ltr' }}
                      >
                        <span style={{
                          fontFamily: F, fontSize: 11, fontWeight: 700,
                          color: isAI ? '#bc7155' : '#8e8e95',
                          letterSpacing: '0.07em', textTransform: 'uppercase',
                          marginTop: 2, flexShrink: 0, minWidth: 42,
                          textAlign: isRtl ? 'left' : 'right',
                        }}>
                          {isAI ? 'AI' : 'Buyer'}
                        </span>
                        <div style={{ width: 1, backgroundColor: isAI ? 'rgba(188,113,85,0.28)' : 'rgba(255,255,255,0.07)', alignSelf: 'stretch', flexShrink: 0 }} />
                        <p style={{ fontFamily: F, fontSize: 14, color: isAI ? '#d5d3d4' : '#8e8e95', lineHeight: 1.58, margin: 0 }}>
                          {line.text}
                        </p>
                      </div>
                    )
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT — features + transcript */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>

            {/* Feature list */}
            <div>
              {VOICE_FEATURES.map((feat, i) => (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: [0.25, 1, 0.5, 1] }}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 16,
                    padding: '18px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                    ...(i === 0 ? { borderTop: '1px solid rgba(255,255,255,0.07)' } : {}),
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155', marginTop: 7, flexShrink: 0 }} />
                  <div>
                    <span style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#ffffff', display: 'block', marginBottom: 3, letterSpacing: '-0.01em' }}>
                      {feat.label}
                    </span>
                    <span style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', lineHeight: 1.5 }}>
                      {feat.desc}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CountUp utility ─────────────────────────────────────────────────────────

function useCountUp(target: number, duration: number, active: boolean, delay = 0) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    // Skip animation when user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target)
      return
    }
    let raf = 0
    const timeout = setTimeout(() => {
      const startTime = performance.now()
      const tick = (now: number) => {
        const p = Math.min(1, (now - startTime) / (duration * 1000))
        const ease = 1 - Math.pow(1 - p, 4) // easeOutQuart
        setVal(Math.round(ease * target))
        if (p < 1) raf = requestAnimationFrame(tick)
        else setVal(target) // land exactly on target
      }
      raf = requestAnimationFrame(tick)
    }, delay * 1000)
    return () => { clearTimeout(timeout); cancelAnimationFrame(raf) }
  }, [active, target, duration, delay])
  return val
}

function CalcMetric({ prefix, num, suffix, label, active, delay }: { prefix: string; num: number; suffix: string; label: string; active: boolean; delay: number }) {
  const count = useCountUp(num, 1.6, active, delay)
  return (
    <div style={{ marginBottom: 28 }}>
      <p style={{
        fontFamily: F,
        fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
        fontWeight: 700,
        color: '#bc7155',
        letterSpacing: '-0.04em',
        lineHeight: 1,
        margin: '0 0 8px',
      }}>
        {prefix}{count}{suffix}
      </p>
      <p style={{
        fontFamily: F, fontSize: 13, fontWeight: 600,
        color: '#000d10', letterSpacing: '0.06em',
        textTransform: 'uppercase', margin: 0, lineHeight: 1.5,
      }}>
        {label}
      </p>
    </div>
  )
}

// ─── AI Agent Demo section ───────────────────────────────────────────────────

const AI_AGENT_CONVO: { role: 'BUYER' | 'AI'; text: string }[] = [
  { role: 'BUYER', text: 'Hi, I enquired about a 3 BHK in Whitefield.' },
  { role: 'AI',    text: 'Happy to help. Are you looking for self-use or investment?' },
  { role: 'BUYER', text: 'Self-use.' },
  { role: 'AI',    text: "Great. What's your approximate budget range?" },
  { role: 'BUYER', text: 'Around ₹1.5 crore.' },
  { role: 'AI',    text: 'Perfect. I have two projects that match. Would you like to schedule a site visit this weekend?' },
]


const AI_CAPABILITIES = [
  { title: 'Qualifies Before Your Team Calls', desc: 'Captures buyer intent, budget, location preference, and timeline automatically.' },
  { title: 'Speaks Naturally',                 desc: 'Human-like conversations with pauses, interruptions, and context awareness.' },
  { title: 'Switches Languages Instantly',     desc: 'English, Hindi, Telugu, Kannada, and Arabic.' },
  { title: 'Handles Questions in Real Time',   desc: 'Project details, pricing ranges, amenities, and availability.' },
  { title: 'Follows Up Automatically',         desc: 'No answer? Busy? realcx.ai calls back and continues the conversation.' },
  { title: 'Knows When to Escalate',           desc: 'Hot leads are transferred directly to your sales team.' },
]

const WAVE_BARS = [4, 8, 14, 20, 16, 10, 22, 18, 12, 24, 16, 8, 20, 14, 6, 18, 10, 22, 14, 8]

function AIAgentSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-8%' })
  const [convoStep, setConvoStep] = useState(-1)
  const chatRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!inView) return
    const timers: ReturnType<typeof setTimeout>[] = []
    AI_AGENT_CONVO.forEach((_, i) => {
      timers.push(setTimeout(() => setConvoStep(i), 500 + i * 850))
    })
    return () => timers.forEach(clearTimeout)
  }, [inView])

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [convoStep])

  return (
    <section ref={sectionRef} style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          style={{ marginBottom: 64 }}
        >
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            AI Sales Agent
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.08, margin: '0 0 18px', maxWidth: 680 }}>
            Every conversation starts with the right questions.
          </h2>
          <p style={{ fontFamily: F, fontSize: 20, fontWeight: 400, color: '#8e8e95', lineHeight: 1.61, maxWidth: 520, margin: 0 }}>
            Qualify buyers, understand intent, capture budget, and schedule site visits automatically.
          </p>
        </motion.div>

        {/* Two-column: chat + intelligence cards */}
        <div className="rr-agent-cols" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, marginBottom: 80, alignItems: 'stretch' }}>

          {/* LEFT — Chat interface */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid rgba(0,13,16,0.09)',
              borderRadius: 0,
              padding: '24px 24px 20px',
              display: 'flex',
              flexDirection: 'column',
              minHeight: 460,
            }}
          >
            {/* Chat header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid rgba(0,13,16,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #bc7155 0%, #d4896a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2a5 5 0 1 1 0 10A5 5 0 0 1 12 2zm0 12c5.33 0 8 2.67 8 4v2H4v-2c0-1.33 2.67-4 8-4z"/></svg>
                </div>
                <div>
                  <p style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#000d10', margin: 0, lineHeight: 1.25 }}>Priya, AI Sales Agent</p>
                  <p style={{ fontFamily: F, fontSize: 11, color: '#8e8e95', margin: 0 }}>realcx.ai</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 1000, padding: '5px 11px' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E', animation: 'pulse-dot 1.6s ease-in-out infinite' }} />
                <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: '#16a34a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>AI Conversation Active</span>
              </div>
            </div>

            {/* Messages */}
            <div ref={chatRef} className="chat-scroll" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
              <AnimatePresence>
                {AI_AGENT_CONVO.slice(0, convoStep + 1).map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.38, ease: [0.25, 1, 0.5, 1] }}
                    style={{ display: 'flex', flexDirection: msg.role === 'AI' ? 'row' : 'row-reverse', gap: 8, alignItems: 'flex-end' }}
                  >
                    {msg.role === 'AI' && (
                      <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'linear-gradient(135deg, #bc7155, #d4896a)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M12 2a5 5 0 1 1 0 10A5 5 0 0 1 12 2zm0 12c5.33 0 8 2.67 8 4v2H4v-2c0-1.33 2.67-4 8-4z"/></svg>
                      </div>
                    )}
                    <div style={{
                      maxWidth: '74%',
                      padding: '10px 13px',
                      borderRadius: msg.role === 'AI' ? '2px 10px 10px 10px' : '10px 2px 10px 10px',
                      background: msg.role === 'AI' ? 'rgba(188,113,85,0.07)' : 'rgba(0,13,16,0.04)',
                      border: msg.role === 'AI' ? '1px solid rgba(188,113,85,0.15)' : '1px solid rgba(0,13,16,0.08)',
                    }}>
                      <p style={{ fontFamily: F, fontSize: 15, lineHeight: 1.55, color: msg.role === 'AI' ? '#000d10' : 'rgba(0,13,16,0.7)', margin: 0 }}>
                        {msg.text}
                      </p>
                      <p style={{ fontFamily: F, fontSize: 10, color: '#8e8e95', margin: '4px 0 0', textAlign: msg.role === 'AI' ? 'left' : 'right' }}>
                        {msg.role === 'AI' ? 'Priya' : 'Buyer'}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Waveform */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 18, paddingTop: 14, borderTop: '1px solid rgba(0,13,16,0.07)' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#bc7155" style={{ flexShrink: 0 }}>
                <path d="M12 3a1 1 0 0 1 1 1v16a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1zM6 7a1 1 0 0 1 1 1v8a1 1 0 0 1-2 0V8a1 1 0 0 1 1-1zm12 0a1 1 0 0 1 1 1v8a1 1 0 0 1-2 0V8a1 1 0 0 1 1-1zM3 10a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1zm18 0a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1z"/>
              </svg>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2.5, flex: 1, height: 24, overflow: 'hidden' }}>
                {WAVE_BARS.map((h, i) => (
                  <motion.div
                    key={i}
                    style={{ width: 3, height: h, borderRadius: 2, background: 'linear-gradient(to top, rgba(188,113,85,0.28), rgba(188,113,85,0.72))', flexShrink: 0, transformOrigin: 'bottom' }}
                    animate={convoStep >= 0 ? { scaleY: [0.3, 1, 0.5, 0.75, 0.3] } : { scaleY: 0.12 }}
                    transition={{ duration: 1.4 + (i % 5) * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.07 }}
                  />
                ))}
              </div>
              <span style={{ fontFamily: F, fontSize: 10, color: '#8e8e95', letterSpacing: '0.04em', flexShrink: 0 }}>Live Audio</span>
            </div>
          </motion.div>

          {/* RIGHT — Pipeline visualization */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1], delay: 0.18 }}
            style={{ alignSelf: 'stretch' }}
          >
            <AIAgentViz sectionRef={sectionRef} />
          </motion.div>
        </div>

        {/* Capabilities grid */}
        <div style={{ borderTop: '1px solid rgba(0,13,16,0.08)', paddingTop: 60 }}>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 36px' }}>
            What It Does
          </p>
          <div className="rr-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(0,13,16,0.08)' }}>
            {AI_CAPABILITIES.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1], delay: i * 0.075 }}
                style={{ padding: '32px 26px', backgroundColor: '#ffffff' }}
              >
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(188,113,85,0.1)', border: '1px solid rgba(188,113,85,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#bc7155"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                </div>
                <p style={{ fontFamily: F, fontSize: 15, fontWeight: 700, color: '#000d10', margin: '0 0 8px', lineHeight: 1.28, letterSpacing: '-0.01em' }}>
                  {cap.title}
                </p>
                <p style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', margin: 0, lineHeight: 1.62 }}>
                  {cap.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

// ─── ROI Calculator section ──────────────────────────────────────────────────

function SliderInput({ label, value, display, min, max, step, onChange }: {
  label: string; value: number; display: string; min: number; max: number; step: number
  onChange: (v: number) => void
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div style={{ padding: '28px 0', borderBottom: '1px solid rgba(0,13,16,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <label style={{ fontFamily: F, fontSize: 15, fontWeight: 500, color: '#000d10', letterSpacing: '-0.01em' }}>
          {label}
        </label>
        <span style={{
          fontFamily: F, fontSize: 22, fontWeight: 700, color: '#bc7155',
          letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums',
          minWidth: 56, textAlign: 'right',
        }}>
          {display}
        </span>
      </div>
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', top: '50%', left: 0, right: 0, height: 4,
          transform: 'translateY(-50%)', borderRadius: 2, pointerEvents: 'none',
          background: `linear-gradient(90deg, #bc7155 ${pct}%, rgba(0,13,16,0.08) ${pct}%)`,
        }} />
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="rr-slider"
          style={{ position: 'relative', zIndex: 1, background: 'transparent' }}
        />
      </div>
    </div>
  )
}

function ROISection() {
  const [leads, setLeads] = useState(300)
  const [reps, setReps] = useState(5)
  const [missedPct, setMissedPct] = useState(20)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const siteVisitLift = Math.round(15 + (leads / 1500) * 25 + (missedPct / 40) * 12)
  const qualifiedLift = Math.round(10 + (leads / 1500) * 20 + (missedPct / 40) * 8)
  const convMultiplier = Math.max(2, Math.round(leads / (reps * 40)))
  const annualSavings = Math.round(reps * 0.45 * 12 * (0.6 + (missedPct / 40) * 0.4))

  return (
    <section style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div ref={ref} className="rr-roi-cols" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 80, alignItems: 'start' }}>

        {/* Left — editorial copy */}
        <div>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            Live ROI Calculator
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.6vw, 3rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.08, margin: '0 0 24px' }}>
            What could every missed enquiry be costing you?
          </h2>
          <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 48px' }}>
            Adjust the inputs to estimate how realcx.ai could increase site visits, recover missed opportunities, and improve your sales team's efficiency.
          </p>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 28px' }}>
              Estimated Impact
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 40px' }}>
              <CalcMetric prefix="+" num={siteVisitLift} suffix="%" label="More Site Visits" active={inView} delay={0.3} />
              <CalcMetric prefix="+" num={qualifiedLift} suffix="%" label="More Qualified Buyers" active={inView} delay={0.4} />
              <CalcMetric prefix="" num={convMultiplier} suffix="x" label="Conversations Handled" active={inView} delay={0.5} />
              <CalcMetric prefix="₹" num={annualSavings} suffix="L" label="Annual Savings" active={inView} delay={0.6} />
            </div>
          </motion.div>
        </div>

        {/* Right — calculator card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid rgba(0,13,16,0.08)',
            boxShadow: '0 4px 32px rgba(0,13,16,0.04), 0 1px 4px rgba(0,13,16,0.03)',
            padding: '48px 44px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Top accent */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, #bc7155 0%, rgba(188,113,85,0.08) 100%)',
          }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <p style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
              Your numbers
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#22C55E' }} />
              <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#22C55E', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Live</span>
            </div>
          </div>

          <SliderInput
            label="Monthly property enquiries"
            value={leads} display={leads.toLocaleString('en-IN')}
            min={50} max={2000} step={50}
            onChange={setLeads}
          />
          <SliderInput
            label="Sales team size"
            value={reps} display={String(reps)}
            min={1} max={50} step={1}
            onChange={setReps}
          />
          <SliderInput
            label="Estimated missed enquiries"
            value={missedPct} display={`${missedPct}%`}
            min={5} max={40} step={1}
            onChange={setMissedPct}
          />

          <div style={{ marginTop: 36 }}>
            <a
              href="#contact"
              style={{
                fontFamily: F, fontSize: 17, fontWeight: 700,
                backgroundColor: '#bc7155', color: '#ffffff',
                padding: '16px 32px', borderRadius: 1000,
                textDecoration: 'none', display: 'inline-block',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
            >
              Get your custom proposal
            </a>
          </div>

          <p style={{ fontFamily: F, fontSize: 13, color: '#8e8e95', margin: '20px 0 0', lineHeight: 1.6, opacity: 0.6 }}>
            Estimates based on industry benchmarks for Indian real estate teams.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

// ─── Market section ────────────────────────────────────────────────────────────

const CITIES = [
  { name: 'Hyderabad', country: 'Telangana, India',    img: '/Hyderabad.jpg' },
  { name: 'Bengaluru', country: 'Karnataka, India',     img: '/Bengaluru.jpg' },
  { name: 'Dubai',     country: 'United Arab Emirates', img: '/Dubai.jpg'     },
]

function MarketSection() {
  return (
    <section style={{ backgroundColor: '#000d10', padding: 0 }}>
      <div className="rr-market-cols" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr 1fr 1fr', minHeight: '88vh' }}>

        {/* Editorial panel */}
        <div style={{
          backgroundColor: '#0f0f1c',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 48px',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div>
            <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 24px' }}>
              Markets
            </p>
            <h2 style={{
              fontFamily: F, fontSize: 'clamp(2rem, 2.6vw, 2.75rem)',
              fontWeight: 700, color: '#ffffff',
              letterSpacing: '-0.02em', lineHeight: 1.09,
              margin: 0,
            }}>
              Built for the way real estate sells in India and the UAE.
            </h2>
          </div>
          <div>
            <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 32px' }}>
              Hyderabad. Bengaluru. Dubai. Three cities where leads move fast and deals close on trust.
            </p>
            <a
              href="#contact"
              style={{
                fontFamily: F, fontSize: 17, fontWeight: 700,
                color: '#ffffff', backgroundColor: 'transparent',
                border: '1px solid rgba(255,255,255,0.25)',
                padding: '13px 22px', borderRadius: 1000,
                textDecoration: 'none', display: 'inline-block',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#ffffff' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.25)' }}
            >
              See all markets
            </a>
          </div>
        </div>

        {/* City panels */}
        {CITIES.map((city) => (
          <motion.div
            key={city.name}
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="rr-market-city"
            style={{ position: 'relative', overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,0.06)' }}
          >
            {/* Image — next/image inside motion.div for scale animation */}
            <motion.div
              variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Image
                src={city.img}
                alt={city.name}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                style={{ objectFit: 'cover' }}
              />
            </motion.div>

            {/* Gradient overlay — always present, darkens on hover */}
            <motion.div
              variants={{
                rest: { opacity: 0.3 },
                hover: { opacity: 1 },
              }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,13,16,0.88) 0%, rgba(0,13,16,0.1) 55%, transparent 100%)',
              }}
            />

            {/* City name — slides up on hover */}
            <motion.div
              variants={{
                rest: { y: 24, opacity: 0 },
                hover: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.38, ease: [0.25, 1, 0.5, 1] }}
              style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '32px 32px 36px',
              }}
            >
              <p style={{ fontFamily: F, fontSize: 'clamp(1.5rem, 2vw, 2rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 6px' }}>
                {city.name}
              </p>
              <p style={{ fontFamily: F, fontSize: 17, color: '#d5d3d4', margin: 0, lineHeight: 1.4 }}>
                {city.country}
              </p>
            </motion.div>
          </motion.div>
        ))}

      </div>
    </section>
  )
}

// ─── Global Presence section ─────────────────────────────────────────────────

// labelOffset: { x, y } shifts the label chip from its default (centered above dot).
// Positive y moves it below the dot; negative y moves it higher above.
// Positive x moves it right; negative x moves it left.
const WORLD_MAP_DOTS = [
  {
    // Boston and Edison are ~7px apart on the map — push labels to opposite sides
    start: { lat: 42.36, lng: -71.06, label: 'Boston',        labelOffset: { x: 10,  y: 0  } },
    end:   { lat: 17.38, lng: 78.49,  label: 'Hyderabad',     labelOffset: { x: 28,  y: 0  } },
  },
  {
    start: { lat: 40.57, lng: -74.32, label: 'Edison, NJ',    labelOffset: { x: -18, y: 52 } }, // below dot
    end:   { lat: 25.20, lng: 55.27,  label: 'Dubai',         labelOffset: { x: -32, y: 0  } },
  },
  {
    start: { lat: 37.77, lng: -122.42, label: 'San Francisco', labelOffset: { x: 0,   y: 0  } },
    end:   { lat: 25.20, lng: 55.27,   label: 'Dubai',         labelOffset: { x: -32, y: 0  } },
  },
  {
    start: { lat: 29.42, lng: -98.49, label: 'San Antonio',   labelOffset: { x: 0,   y: 0  } },
    end:   { lat: 17.38, lng: 78.49,  label: 'Hyderabad',     labelOffset: { x: 28,  y: 0  } },
  },
  {
    // Hyderabad and Bengaluru are virtually same x — push Bengaluru label below
    start: { lat: 25.20, lng: 55.27,  label: 'Dubai',         labelOffset: { x: -32, y: 0  } },
    end:   { lat: 12.97, lng: 77.59,  label: 'Bengaluru',     labelOffset: { x: 0,   y: 50 } }, // below dot
  },
]

const GLOBE_REGIONS = [
  {
    flag: '🇺🇸',
    country: 'United States',
    offices: [
      { type: 'Global HQ, Edison, NJ', lines: ['Remington Dr', 'Edison, NJ 08820'] },
      { type: 'New York Office',         lines: ['450 Lexington Ave', 'New York, NY 10017'] },
    ],
    regional: ['Boston, MA', 'San Antonio, TX', 'San Francisco, CA'],
  },
  {
    flag: '🇮🇳',
    country: 'India',
    offices: [
      { type: 'India HQ',         lines: ['#826-827, Meenakshi Tech Park', 'Gachibowli, Hyderabad'] },
      { type: 'Bengaluru Office', lines: ['20th Cross, 20th Main', 'Sahakar Nagar, Bengaluru'] },
    ],
  },
  {
    flag: '🇦🇪',
    country: 'United Arab Emirates',
    offices: [
      { type: 'UAE Office', lines: ['The Offices 4, One Central', 'Dubai World Trade Center'] },
    ],
  },
]

function GlobalPresenceSection() {
  return (
    <section style={{ backgroundColor: '#ffffff', padding: '120px 0 0', overflow: 'hidden', position: 'relative' }}>

      {/* Dot grid texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(0,13,16,0.06) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
          style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}
        >
          Global Presence. Local Expertise.
        </motion.p>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 48, marginBottom: 72, flexWrap: 'wrap' }}>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.07, ease: [0.25, 1, 0.5, 1] }}
            style={{ fontFamily: F, fontSize: 'clamp(2.5rem, 4vw, 3.75rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.025em', lineHeight: 1.06, margin: 0, maxWidth: 560 }}
          >
            Built across<br />three continents.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.25, 1, 0.5, 1] }}
            style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: 0, maxWidth: 420 }}
          >
            From Hyderabad to Dubai to New York, our teams help developers engage, qualify, and convert leads around the clock.
          </motion.p>
        </div>
      </div>

      {/* World map */}
      <div style={{ width: '100%', position: 'relative' }}>
        <WorldMap
          dots={WORLD_MAP_DOTS}
          lineColor="#bc7155"
          showLabels={true}
          animationDuration={2}
          loop={true}
        />
      </div>

      {/* Regional cards */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem 60px', position: 'relative', zIndex: 1 }}>
        <div className="rr-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, backgroundColor: 'rgba(0,13,16,0.08)', border: '1px solid rgba(0,13,16,0.08)' }}>
          {GLOBE_REGIONS.map((region, ri) => (
            <motion.div
              key={region.country}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ri * 0.1, ease: [0.25, 1, 0.5, 1] }}
              style={{ backgroundColor: '#ffffff', padding: '40px 36px', display: 'flex', flexDirection: 'column', gap: 0 }}
            >
              {/* Country header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28, paddingBottom: 28, borderBottom: '1px solid rgba(0,13,16,0.08)' }}>
                <span style={{ fontSize: 24 }}>{region.flag}</span>
                <span style={{ fontFamily: F, fontSize: 18, fontWeight: 700, color: '#000d10', letterSpacing: '-0.01em' }}>
                  {region.country}
                </span>
              </div>

              {/* Offices */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {region.offices.map((office, oi) => (
                  <div key={office.type} style={{ ...(oi > 0 ? { paddingTop: 24, borderTop: '1px solid rgba(0,13,16,0.07)' } : {}) }}>
                    <p style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#bc7155', letterSpacing: '0.09em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                      {office.type}
                    </p>
                    {office.lines.map((line, li) => (
                      <p key={li} style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', lineHeight: 1.55, margin: li === 0 ? 0 : '2px 0 0' }}>
                        {line}
                      </p>
                    ))}
                  </div>
                ))}

                {/* Regional presence */}
                {region.regional && (
                  <div style={{ paddingTop: 24, borderTop: '1px solid rgba(0,13,16,0.07)' }}>
                    <p style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#bc7155', letterSpacing: '0.09em', textTransform: 'uppercase', margin: '0 0 12px' }}>
                      Regional Presence
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {region.regional.map(city => (
                        <span key={city} style={{
                          fontFamily: F, fontSize: 13, color: '#8e8e95',
                          padding: '5px 12px', borderRadius: 1000,
                          border: '1px solid rgba(0,13,16,0.12)',
                        }}>
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  )
}

// ─── Punchline section ────────────────────────────────────────────────────────

function PunchlineSection() {
  return (
    <section style={{ backgroundColor: '#ffffff', padding: '120px 2rem', borderTop: '1px solid rgba(0,13,16,0.07)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 48 }}>
        <h2 style={{
          fontFamily: F,
          fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)',
          fontWeight: 700,
          color: '#000d10',
          letterSpacing: '-0.03em',
          lineHeight: 1.06,
          margin: 0,
          maxWidth: 760,
        }}>
          Let realcx.ai handle the calling.<br />
          Your team can handle the closing.
        </h2>
        <a
          href="/demo"
          style={{
            fontFamily: F, fontSize: 17, fontWeight: 700,
            color: '#ffffff', backgroundColor: '#000d10',
            padding: '14px 26px', borderRadius: 1000,
            textDecoration: 'none', display: 'inline-block',
            whiteSpace: 'nowrap', flexShrink: 0,
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.82' }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
        >
          Book a Demo
        </a>
      </div>
    </section>
  )
}

// ─── Statement section ────────────────────────────────────────────────────────

function StatementSection() {
  return (
    <section style={{
      backgroundColor: '#ffffff',
      padding: '140px 2rem',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: F,
          fontSize: 'clamp(2.25rem, 4.5vw, 3.625rem)',
          fontWeight: 700,
          color: '#000d10',
          letterSpacing: '-0.02em',
          lineHeight: 1.06,
          margin: '0 auto 24px',
          maxWidth: 860,
        }}>
          <span style={{ display: 'block' }}>Leads Come In.</span>
          <span style={{ display: 'block', color: '#bc7155' }}>Site Visits Go Up.</span>
        </h2>

        <p style={{
          fontFamily: F,
          fontSize: 20,
          fontWeight: 400,
          color: '#8e8e95',
          lineHeight: 1.61,
          margin: '0 auto 48px',
          maxWidth: 480,
        }}>
          Call back in 60 seconds. Every time.<br />No matter what.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 13 }}>
          <a
            href="/demo"
            style={{
              fontFamily: F, fontSize: 17, fontWeight: 700,
              color: '#ffffff', backgroundColor: '#000d10',
              padding: '15px 28px', borderRadius: 1000,
              textDecoration: 'none', display: 'inline-block',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.82' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
          >
            Book a Demo
          </a>
          <a
            href="#contact"
            style={{
              fontFamily: F, fontSize: 17, fontWeight: 700,
              color: '#000d10', backgroundColor: 'transparent',
              border: '1px solid #000d10',
              padding: '15px 22px', borderRadius: 1000,
              textDecoration: 'none', display: 'inline-block',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.65' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Telephony / Infrastructure section ──────────────────────────────────────

const WORKFLOW_STEPS = [
  'Lead Enquiry',
  'AI Call',
  'Qualification',
  'WhatsApp\nFollow-up',
  'CRM Sync',
  'Sales Team\nAlert',
  'Site Visit\nScheduled',
]

const INFRA_CARDS = [
  { title: 'TRAI Compliant',           body: 'DND scrubbing, consent management, and audit logs as standard.' },
  { title: 'Local Phone Numbers',      body: 'City-specific caller IDs that leads actually answer.' },
  { title: 'Call Recording',           body: 'Every conversation recorded, stored, and searchable.' },
  { title: 'Call Transfer',            body: 'Warm handoff to your team with full context attached.' },
  { title: 'Inbound & Outbound',       body: 'Both directions. One platform. No extra configuration.' },
  { title: 'CRM Integration',          body: 'Structured lead data pushed automatically after every call.' },
  { title: 'WhatsApp Business',        body: 'Automated follow-up the moment a call ends.' },
  { title: 'Real-Time Analytics',      body: 'Live dashboards: volumes, conversions, and call quality.' },
]

const WAVEFORM_BARS = Array.from({ length: 80 }, (_, i) =>
  Math.max(8, Math.abs(Math.sin(i * 0.71) * 22 + Math.sin(i * 1.37) * 14 + Math.sin(i * 0.23) * 9))
)

function TelephonySection() {
  const workflowRef = useRef<HTMLDivElement>(null)
  const workflowInView = useInView(workflowRef, { once: false, margin: '-15% 0px -25% 0px' })
  const [activeNode, setActiveNode] = useState(-1)

  useEffect(() => {
    if (!workflowInView) { setActiveNode(-1); return }
    let idx = -1
    const interval = setInterval(() => {
      idx++
      setActiveNode(idx)
      if (idx >= WORKFLOW_STEPS.length - 1) clearInterval(interval)
    }, 210)
    return () => clearInterval(interval)
  }, [workflowInView])

  return (
    <section style={{ backgroundColor: '#000d10', padding: '120px 2rem', position: 'relative', overflow: 'hidden' }}>

      {/* Decorative waveform band */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, pointerEvents: 'none' }}>
        <svg width="100%" height="80" viewBox="0 0 1280 80" preserveAspectRatio="none" style={{ display: 'block' }}>
          {WAVEFORM_BARS.map((h, i) => (
            <rect key={i} x={i * 16} y={80 - h} width={9} height={h} fill="#bc7155" rx="2" opacity="0.09" />
          ))}
        </svg>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 16px' }}>
          Infrastructure
        </p>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 48, marginBottom: 72, flexWrap: 'wrap' }}>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.6vw, 3rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.09, margin: 0, maxWidth: 540 }}>
            Built on enterprise-grade telephony.
          </h2>
          <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: 0, maxWidth: 400 }}>
            Not a chatbot layer. A complete calling stack built for real estate volume, compliance, and speed.
          </p>
        </div>

        {/* Workflow — scroll-driven sequential illumination */}
        <div ref={workflowRef} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 80 }}>
          {WORKFLOW_STEPS.map((label, i) => {
            const isLast = i === WORKFLOW_STEPS.length - 1
            const isActive = i === activeNode
            const isDone = i < activeNode
            const isOn = i <= activeNode

            return (
              <React.Fragment key={i}>
                <motion.div
                  animate={{
                    opacity: isOn ? 1 : 0.3,
                    y: isOn ? 0 : 6,
                  }}
                  transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, minWidth: 108, flexShrink: 0 }}
                >
                  <motion.div
                    animate={{
                      borderColor: isActive ? '#bc7155' : isDone ? 'rgba(188,113,85,0.55)' : 'rgba(255,255,255,0.12)',
                      backgroundColor: isActive ? 'rgba(188,113,85,0.14)' : isDone ? 'rgba(188,113,85,0.07)' : 'rgba(255,255,255,0.02)',
                      boxShadow: isActive ? '0 0 18px rgba(188,113,85,0.35), inset 0 0 8px rgba(188,113,85,0.1)' : 'none',
                    }}
                    transition={{ duration: 0.4 }}
                    style={{
                      width: 44, height: 44, borderRadius: '50%',
                      border: '1.5px solid',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {isDone ? (
                      <motion.svg
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        width="14" height="14" viewBox="0 0 14 14" fill="none"
                      >
                        <path d="M3 7l2.5 2.5L11 4" stroke="#bc7155" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </motion.svg>
                    ) : (
                      <motion.span
                        animate={{ color: isActive ? '#bc7155' : '#8e8e95' }}
                        transition={{ duration: 0.35 }}
                        style={{ fontFamily: F, fontSize: 12, fontWeight: 600 }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </motion.span>
                    )}
                  </motion.div>
                  <motion.span
                    animate={{ color: isOn ? (isActive ? '#d5d3d4' : 'rgba(213,211,212,0.6)') : '#8e8e95' }}
                    transition={{ duration: 0.35 }}
                    style={{ fontFamily: F, fontSize: 13, lineHeight: 1.35, textAlign: 'center', whiteSpace: 'pre-line' }}
                  >
                    {label}
                  </motion.span>
                </motion.div>

                {!isLast && (
                  <div style={{ flex: 1, height: 1, alignSelf: 'flex-start', marginTop: 22, minWidth: 12, position: 'relative' }}>
                    {/* Dim base line */}
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.07)' }} />
                    {/* Illuminated fill */}
                    <motion.div
                      animate={{ scaleX: isDone || isActive ? 1 : 0 }}
                      transition={{ duration: 0.38, ease: [0.25, 1, 0.5, 1] }}
                      style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to right, #bc7155, rgba(188,113,85,0.45))',
                        transformOrigin: 'left',
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            )
          })}
        </div>

        {/* Feature cards — 4-col hairline grid */}
        <div className="rr-grid-4" style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px', backgroundColor: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}>
          {INFRA_CARDS.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              style={{ backgroundColor: '#000d10', padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}
              whileHover={{ backgroundColor: '#060e10' }}
            >
              <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155', marginBottom: 6 }} />
              <h3 style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#ffffff', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                {card.title}
              </h3>
              <p style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', margin: 0, lineHeight: 1.55 }}>
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

// ─── Pricing section ─────────────────────────────────────────────────────────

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

function PricingSection() {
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

        {/* Label + Heading */}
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
                {/* Badge */}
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

                {/* Plan name + tagline */}
                <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 6px' }}>
                  {plan.name}
                </p>
                <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 24px' }}>
                  {plan.tagline}
                </p>

                {/* Price */}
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

                {/* Minutes */}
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

                {/* Common features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: plan.extras.length ? 20 : 0 }}>
                  {COMMON_FEATURES.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <CheckIcon color="#d5d3d4" />
                      <span style={{ fontFamily: F, fontSize: 17, color: '#d5d3d4', lineHeight: 1.61 }}>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Plan extras */}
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

                {/* Contract */}
                <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', margin: '20px 0 24px' }}>
                  {plan.contract}
                </p>

                {/* CTA */}
                <a
                  href={plan.enterprise ? '#contact' : '/demo'}
                  style={{
                    fontFamily: F, fontSize: 17, fontWeight: 700,
                    textDecoration: 'none', textAlign: 'center',
                    padding: '15px 22px', borderRadius: 1000,
                    display: 'block', marginTop: 'auto',
                    backgroundColor: highlighted ? '#bc7155' : 'transparent',
                    color: highlighted ? '#ffffff' : '#ffffff',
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

// ─── Footer ───────────────────────────────────────────────────────────────────

const FOOTER_NAV = [
  {
    heading: 'Product',
    links: [
      { label: 'Features',      href: '#features'    },
      { label: 'Pricing',       href: '#pricing'      },
      { label: 'Integrations',  href: '#integrations' },
      { label: 'Voice Demo',    href: '#voice'        },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About',    href: '#about'   },
      { label: 'Blog',     href: '#blog'    },
      { label: 'Careers',  href: '#careers' },
      { label: 'Contact',  href: '#contact' },
    ],
  },
  {
    heading: 'Markets',
    links: [
      { label: 'Hyderabad',  href: '#markets' },
      { label: 'Bengaluru',  href: '#markets' },
      { label: 'Dubai',      href: '#markets' },
      { label: 'Mumbai',     href: '#markets' },
    ],
  },
]

function Footer() {
  return (
    <footer style={{ backgroundColor: '#000d10', padding: '80px 2rem 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Top grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, paddingBottom: 64, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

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
            {/* Social links */}
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                {
                  label: 'LinkedIn',
                  href: 'https://linkedin.com',
                  icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
                },
                {
                  label: 'X / Twitter',
                  href: 'https://x.com',
                  icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
                },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank" rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: 40, height: 40, borderRadius: 1000,
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#8e8e95', textDecoration: 'none',
                    transition: 'color 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = '#ffffff'; el.style.borderColor = 'rgba(255,255,255,0.4)' }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = '#8e8e95'; el.style.borderColor = 'rgba(255,255,255,0.12)' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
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

// ─── Footer CTA section ───────────────────────────────────────────────────────

const FOOTER_TRUST_BADGES = [
  {
    label: 'TRAI Compliant',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#bc7155" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  {
    label: 'WhatsApp Business',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.845L.057 23.493a.5.5 0 0 0 .614.614l5.647-1.475A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.68-.513-5.208-1.41l-.372-.222-3.853 1.006 1.026-3.742-.242-.385A9.936 9.936 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>,
  },
  {
    label: 'Enterprise Ready',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="14" rx="2" stroke="#bc7155" strokeWidth="1.8"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke="#bc7155" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  },
]

function FooterCTASection() {
  return (
    <section id="contact" style={{ position: 'relative', overflow: 'hidden', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

      {/* Background image */}
      <Image
        src="/Footer.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: 'cover', objectPosition: 'center 25%', zIndex: 0 }}
      />

      {/* Layered dark overlays for text legibility */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to bottom, rgba(0,13,16,0.52) 0%, rgba(0,13,16,0.74) 45%, rgba(0,13,16,0.95) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(0,13,16,0.55) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        width: '100%', maxWidth: 740,
        margin: '0 auto',
        padding: '120px 2rem',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center',
      }}>

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
          style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#bc7155', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 24px' }}
        >
          Get Started
        </motion.p>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.07, ease: [0.25, 1, 0.5, 1] }}
          style={{
            fontFamily: F,
            fontSize: 'clamp(2.8rem, 6vw, 5.2rem)',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            lineHeight: 1.04,
            margin: '0 0 24px',
          }}
        >
          Never let another<br />lead go cold.
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.25, 1, 0.5, 1] }}
          style={{
            fontFamily: F, fontSize: 20,
            color: 'rgba(213,211,212,0.88)',
            lineHeight: 1.61,
            margin: '0 0 52px',
            maxWidth: 560,
          }}
        >
          realcx.ai answers every enquiry, qualifies buyers, and books site visits while your team focuses on closing deals.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 60 }}
        >
          <a
            href="/demo"
            style={{
              fontFamily: F, fontSize: 17, fontWeight: 700,
              backgroundColor: '#ffffff', color: '#000d10',
              padding: '15px 30px', borderRadius: 1000,
              textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: 9,
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.88' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
          >
            Book a Demo
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="#000d10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>

          <a
            href="https://wa.me/919999999999"
            target="_blank" rel="noopener noreferrer"
            style={{
              fontFamily: F, fontSize: 17, fontWeight: 700,
              backgroundColor: 'rgba(37,211,102,0.1)',
              color: '#ffffff',
              border: '1px solid rgba(37,211,102,0.38)',
              padding: '15px 30px', borderRadius: 1000,
              textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: 9,
              transition: 'background-color 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.backgroundColor = 'rgba(37,211,102,0.2)'
              el.style.borderColor = 'rgba(37,211,102,0.6)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.backgroundColor = 'rgba(37,211,102,0.1)'
              el.style.borderColor = 'rgba(37,211,102,0.38)'
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.845L.057 23.493a.5.5 0 0 0 .614.614l5.647-1.475A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.68-.513-5.208-1.41l-.372-.222-3.853 1.006 1.026-3.742-.242-.385A9.936 9.936 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            WhatsApp Us
          </a>
        </motion.div>

        {/* Phone number — high visibility */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.28 }}
          style={{ marginBottom: 52 }}
        >
          <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px' }}>
            Or call us directly
          </p>
          <a
            href="tel:+918106355111"
            style={{
              fontFamily: F,
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: '#bc7155',
              textDecoration: 'none',
              letterSpacing: '-0.025em',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.72' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" fill="#bc7155"/>
            </svg>
            +91 81063 55111
          </a>
        </motion.div>

        {/* Hairline divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.32 }}
          style={{ width: 240, height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 36 }}
        />

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.36 }}
          style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          {FOOTER_TRUST_BADGES.map(badge => (
            <div
              key={badge.label}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '9px 18px', borderRadius: 1000,
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {badge.icon}
              <span style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#d5d3d4', letterSpacing: '0.01em' }}>
                {badge.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

// ─── FAQ section ─────────────────────────────────────────────────────────────

const FAQ_ITEMS = [
  {
    q: 'How human does the AI voice actually sound?',
    a: 'RealCX.ai uses neural text-to-speech with sub-300ms response latency, making conversations feel genuinely natural. The AI handles interruptions, pauses, topic changes, and nuanced real estate questions, not just a scripted call tree. The goal is not for the AI to deceive anyone, but for the conversation to feel effortless and unhurried for the lead.',
  },
  {
    q: 'Which languages does RealCX.ai support?',
    a: 'We support Hindi, English, Telugu, Kannada, and Arabic, with more languages in development. Growth and Enterprise plans support mid-conversation language switching, so the AI meets the lead in their preferred language automatically, without the lead having to ask.',
  },
  {
    q: 'How does it integrate with our existing CRM?',
    a: 'We have native integrations with Salesforce, Zoho CRM, LeadSquared, HubSpot, and several real-estate specific platforms. For custom stacks, we provide a robust REST API and Zapier-compatible webhooks. Setup typically takes 2–3 days with our onboarding team.',
  },
  {
    q: 'What happens when a lead wants to speak to a human?',
    a: 'RealCX.ai detects escalation intent, whether explicit or through frustration signals, and performs a warm transfer to the next available agent with a full context summary. The agent sees the lead score, conversation notes, and key data before they say a word. No cold handoffs.',
  },
  {
    q: 'Is RealCX.ai TRAI and DND compliant?',
    a: 'Yes. All outbound campaigns are built with TRAI regulatory compliance, DND scrubbing, and consent management as defaults. Enterprise plans include additional audit logging and compliance reporting.',
  },
  {
    q: 'How quickly can we go live?',
    a: 'Starter and Growth plans are typically live within 5–7 business days, including CRM setup and voice agent configuration. Enterprise plans with custom flows take 2–4 weeks. We handle all technical setup. You provide your use case, project brief, and CRM access. We deliver a running agent.',
  },
  {
    q: 'Can RealCX.ai work with our existing Sell.do setup?',
    a: 'Yes, and this is one of the most common configurations. RealCX.ai plugs in as the first-call layer upstream of Sell.do. We call the lead within 60 seconds of portal registration, qualify them, and push structured data into your Sell.do CRM record automatically. Your telecalling team then picks up from a pre-qualified pipeline rather than starting cold.',
  },
]

function FAQSection() {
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
    /* Outer section */
    <section id="faq" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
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

      {/* chat container */}
      <div style={{
        backgroundColor: '#f5f5f5',
        borderRadius: 0,
        padding: '64px 48px 72px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 40,
      }}>

        {/* Chat window */}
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
            {/* Traffic-light dots */}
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
                RealCX.ai: Common Questions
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
                  {/* Question — right-aligned user bubble */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => handleToggle(i)}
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
                      {/* Toggle */}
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

                  {/* Answer — left-aligned AI bubble */}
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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  const [timeElapsed, setTimeElapsed] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setTimeElapsed(true), 2000)
    return () => clearTimeout(t)
  }, [])

  const loaderVisible = !timeElapsed

  return (
    <>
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
        <ScaleSection />
        <StatementSection />
        <StorySection />
        <TelephonySection />
        <AIAgentSection />
        <VoiceSectionLazy />
        <IntegrationHero />
        <ROISection />
        <PunchlineScrub />
        <MarketSection />
        <BentoSection />
        <GlobalPresenceSection />
        <PricingSectionLazy />
        <FAQSectionLazy />
        <FooterCTASection />
        <Footer />

        {/* Happening.design credit strip */}
        <div style={{
          backgroundColor: '#2D54E8',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          padding: '13px 0',
          userSelect: 'none',
        }}>
          <div className="happening-marquee" style={{ display: 'inline-flex', gap: 0 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: '14px',
                paddingRight: 14,
                fontFamily: F, fontSize: 14, color: 'rgba(255,255,255,0.82)',
              }}>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 5 }}>●</span>
                {'Made with ♥ by '}
                <a
                  href="https://happening.design/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: F, fontSize: 14, fontWeight: 700,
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
    </>
  )
}
