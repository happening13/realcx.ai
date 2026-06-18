'use client'

import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { LumaSpin } from '@/components/ui/luma-spin'
import IntegrationHero from '@/components/ui/integration-hero'
import { WorldMap } from '@/components/ui/map'
import { AIAgentViz } from '@/components/ui/ai-agent-viz'
import { StorySection, PunchlineScrub } from '@/components/ui/gsap-story'

const VoiceSectionLazy      = dynamic(() => import('@/components/sections/voice-section'))
const HowItWorksSectionLazy = dynamic(() => import('@/components/sections/how-it-works-section'))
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
  { label: 'How it works', href: '#how-it-works' },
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

const CHAT_SCRIPT: { role: 'AI' | 'LEAD'; text: string; note?: number; audioSrc?: string }[] = [
  { role: 'AI',   text: 'Hi, this is Priya calling from RealCX. Am I speaking with Rahul?',  note: 1, audioSrc: '/audio/Priya audio 1 hero.mp3' },
  { role: 'LEAD', text: 'Yes, this is Rahul speaking.' },
  { role: 'AI',   text: 'Hi Rahul! You recently enquired about a 3BHK apartment in Pune. Is this a good time to talk?', note: 2, audioSrc: '/audio/Priya audio 2 hero.mp3' },
  { role: 'LEAD', text: 'Yes, go ahead.' },
  { role: 'AI',   text: 'Are you buying for self-use or as an investment?',                   note: 3, audioSrc: '/audio/Priya audio 3 hero.mp3' },
  { role: 'LEAD', text: "Self-use. It's for my family." },
  { role: 'AI',   text: "Got it. And roughly what's your budget range?",                      note: 4, audioSrc: '/audio/Priya audio 4 hero.mp3' },
  { role: 'LEAD', text: 'Somewhere between 80 and 90 lakhs.' },
  { role: 'AI',   text: 'Perfect. We have two projects that match: Skyview Phase 2 and Emerald Heights. Both have ready possession. Can I book a site visit for you this weekend?', note: 5, audioSrc: '/audio/Priya audio 5 hero.mp3' },
  { role: 'LEAD', text: 'Saturday works for me.' },
  { role: 'AI',   text: "Done! Site visit confirmed for Saturday at 11 AM. You'll receive a confirmation SMS shortly. Anything else I can help with?", note: 6, audioSrc: '/audio/Priya audio 6 hero.mp3' },
  { role: 'LEAD', text: "No, that's all. Thanks." },
  { role: 'AI',   text: 'Thank you, Rahul. Our team will be there to receive you. Have a great day!', note: 7, audioSrc: '/audio/Priya audio 7 hero.mp3' },
]

const HERO_STAGES = [
  { label: 'Lead Received',         dot: '#8e8e95' },
  { label: 'AI Calling...',         dot: '#bc7155' },
  { label: 'Buyer Qualified',       dot: '#22C55E' },
  { label: 'Site Visit Scheduled',  dot: '#22C55E' },
]

function Phone({ chatStep, playingNote, onToggleNote }: {
  chatStep: number
  playingNote: number | null
  onToggleNote: (i: number) => void
}) {
  const chatRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [chatStep])

  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      {/* Side buttons */}
      <div style={{ position: 'absolute', left: -3, top: 108, width: 3, height: 20, borderRadius: '2px 0 0 2px', background: 'linear-gradient(180deg,#4a4a4c,#2c2c2e)', zIndex: 0 }} />
      <div style={{ position: 'absolute', left: -3, top: 142, width: 3, height: 34, borderRadius: '2px 0 0 2px', background: 'linear-gradient(180deg,#4a4a4c,#2c2c2e)', zIndex: 0 }} />
      <div style={{ position: 'absolute', left: -3, top: 186, width: 3, height: 34, borderRadius: '2px 0 0 2px', background: 'linear-gradient(180deg,#4a4a4c,#2c2c2e)', zIndex: 0 }} />
      <div style={{ position: 'absolute', right: -3, top: 162, width: 3, height: 54, borderRadius: '0 2px 2px 0', background: 'linear-gradient(180deg,#4a4a4c,#2c2c2e)', zIndex: 0 }} />

      {/* Phone body */}
      <div style={{
        width: 320, height: 690,
        borderRadius: 54,
        background: 'linear-gradient(160deg, #48484a 0%, #2c2c2e 40%, #1c1c1e 100%)',
        border: '1.5px solid rgba(255,255,255,0.14)',
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 70px 140px rgba(0,0,0,0.8), 0 24px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 0 1px rgba(255,255,255,0.06)',
        zIndex: 1,
      }}>
        {/* Screen inset — dark theme */}
        <div style={{
          position: 'absolute', inset: 6, borderRadius: 48,
          backgroundColor: '#000d10',
          overflow: 'hidden', display: 'flex', flexDirection: 'column',
        }}>
          {/* Dynamic Island */}
          <div style={{
            position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
            width: 118, height: 34, borderRadius: 17,
            backgroundColor: '#000', zIndex: 20,
          }} />

          {/* Status bar — white text for dark screen */}
          <div style={{
            height: 52, flexShrink: 0,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            padding: '0 20px 8px', position: 'relative', zIndex: 10,
          }}>
            <span style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#ffffff', letterSpacing: '-0.02em' }}>9:41</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
                <rect x="0" y="8" width="3" height="4" rx="0.8" fill="#fff"/>
                <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.8" fill="#fff"/>
                <rect x="9" y="3" width="3" height="9" rx="0.8" fill="#fff"/>
                <rect x="13.5" y="0" width="3" height="12" rx="0.8" fill="#fff"/>
              </svg>
              <svg width="15" height="12" viewBox="0 0 15 12" fill="#fff">
                <path d="M7.5 9a1.2 1.2 0 1 1 0 2.4A1.2 1.2 0 0 1 7.5 9z"/>
                <path d="M3.9 5.9a5.1 5.1 0 0 1 7.2 0l1-1a6.6 6.6 0 0 0-9.2 0l1 1z" fillOpacity=".9"/>
                <path d="M1.1 3.1a9.1 9.1 0 0 1 12.8 0l1-1A10.6 10.6 0 0 0 0 2.1l1.1 1z" fillOpacity=".8"/>
              </svg>
              <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
                <rect x=".5" y=".5" width="21" height="11" rx="3.2" stroke="#fff" strokeOpacity=".35"/>
                <rect x="2" y="2" width="16" height="8" rx="2" fill="#fff"/>
                <path d="M23 4.2v3.6A1.8 1.8 0 0 0 23 4.2z" fill="#fff" fillOpacity=".4"/>
              </svg>
            </div>
          </div>

          {/* Chat header */}
          <div style={{
            display: 'flex', alignItems: 'center',
            padding: '10px 14px',
            backgroundColor: '#0a0f12',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            gap: 10, flexShrink: 0,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              backgroundColor: '#bc7155',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>Priya · RealCX Agent</div>
              <div style={{ fontFamily: F, fontSize: 10, color: '#8e8e95', marginTop: 1 }}>Appointment Booking · Hindi / English</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#22C55E', display: 'block' }}
              />
              <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: '#22C55E' }}>LIVE</span>
            </div>
          </div>

          {/* Chat area */}
          <div ref={chatRef} className="chat-scroll" style={{
            flex: 1,
            backgroundColor: '#000d10',
            padding: '12px 12px 8px',
            display: 'flex', flexDirection: 'column', gap: 10,
            overflowY: 'auto',
            scrollbarWidth: 'none',
          }}>
            {chatStep === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: 8, opacity: 0.4 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#bc7155" strokeWidth="1.5"><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
                <span style={{ fontFamily: F, fontSize: 10, color: '#8e8e95', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Scroll to hear the call</span>
              </div>
            )}

            {CHAT_SCRIPT.slice(0, chatStep).map((msg, i) => {
              const isAI = msg.role === 'AI'
              const isPlaying = playingNote === i
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: isAI ? 'flex-start' : 'flex-end' }}
                >
                  {/* Bubble */}
                  <div style={{
                    backgroundColor: isAI ? 'rgba(188,113,85,0.12)' : 'rgba(255,255,255,0.08)',
                    border: `1px solid ${isAI ? 'rgba(188,113,85,0.22)' : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: isAI ? '12px 12px 12px 3px' : '12px 12px 3px 12px',
                    padding: '8px 11px', maxWidth: '86%',
                  }}>
                    <p style={{ fontFamily: F, fontSize: 11.5, fontWeight: 400, color: isAI ? '#d5d3d4' : '#8e8e95', lineHeight: 1.5, margin: 0, wordBreak: 'break-word' }}>
                      {msg.text}
                    </p>

                    {/* Numbered voice note button — AI messages only */}
                    {isAI && msg.note && (
                      <button
                        onClick={(e) => { e.stopPropagation(); onToggleNote(i) }}
                        aria-label={isPlaying ? `Pause audio clip ${msg.note}` : `Play audio clip ${msg.note}`}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 5,
                          marginTop: 7,
                          backgroundColor: isPlaying ? 'rgba(188,113,85,0.18)' : 'rgba(188,113,85,0.08)',
                          border: `1px solid ${isPlaying ? 'rgba(188,113,85,0.5)' : 'rgba(188,113,85,0.25)'}`,
                          borderRadius: 999,
                          padding: '3px 9px 3px 7px',
                          cursor: 'pointer',
                          pointerEvents: 'auto',
                          transition: 'background 0.2s, border-color 0.2s',
                        }}
                      >
                        {/* Note number badge */}
                        <span style={{
                          fontFamily: F, fontSize: 8, fontWeight: 800,
                          color: '#bc7155', letterSpacing: '0.03em',
                          background: 'rgba(188,113,85,0.15)',
                          borderRadius: '50%',
                          width: 14, height: 14,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}>
                          {msg.note}
                        </span>

                        {/* Waveform when playing, play icon when idle */}
                        {isPlaying ? (
                          <div style={{ display: 'flex', gap: 1.5, alignItems: 'center', height: 10 }}>
                            {[3, 5, 7, 5, 3].map((h, j) => (
                              <motion.span key={j}
                                animate={{ scaleY: [1, 2.2, 1] }}
                                transition={{ duration: 0.38 + j * 0.06, repeat: Infinity, ease: 'easeInOut', delay: j * 0.07 }}
                                style={{ display: 'block', width: 1.5, height: h, backgroundColor: '#bc7155', borderRadius: 1, transformOrigin: 'center' }}
                              />
                            ))}
                          </div>
                        ) : (
                          <svg width="7" height="7" viewBox="0 0 10 10" fill="#bc7155">
                            <polygon points="2,1 9,5 2,9"/>
                          </svg>
                        )}

                        <span style={{ fontFamily: F, fontSize: 9, color: isPlaying ? '#bc7155' : 'rgba(188,113,85,0.7)', fontWeight: 600 }}>
                          {isPlaying ? 'Playing…' : 'Priya'}
                        </span>
                      </button>
                    )}
                  </div>

                  <span style={{ fontFamily: F, fontSize: 9.5, color: 'rgba(255,255,255,0.3)', marginTop: 3, ...(isAI ? { marginLeft: 3 } : { marginRight: 3 }) }}>
                    {isAI ? 'Priya · AI Agent' : 'Rahul · Lead'}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Hero section ─────────────────────────────────────────────────────────────

function HeroSection({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll()
  const [chatStep, setChatStep] = useState(0)
  const [playingNote, setPlayingNote] = useState<number | null>(null)
  const [phoneVisible, setPhoneVisible] = useState(false)
  const heroAudioRef = useRef<HTMLAudioElement | null>(null)

  const heroStage = chatStep === 0 ? 0 : chatStep < 5 ? 1 : chatStep < 10 ? 2 : 3

  useEffect(() => {
    const unsub = scrollY.on('change', v => {
      const vh = window.innerHeight
      setPhoneVisible(v > vh * 0.7)
      const start = vh * 1.05
      const end = vh * 2.55
      const p = Math.max(0, Math.min(1, (v - start) / (end - start)))
      setChatStep(Math.ceil(p * CHAT_SCRIPT.length))
    })
    return unsub
  }, [scrollY])

  const toggleNote = (noteIndex: number) => {
    if (!heroAudioRef.current) heroAudioRef.current = new Audio()
    const audio = heroAudioRef.current
    if (playingNote === noteIndex) {
      audio.pause()
      audio.currentTime = 0
      setPlayingNote(null)
    } else {
      audio.src = CHAT_SCRIPT[noteIndex].audioSrc!
      audio.currentTime = 0
      audio.play().catch(() => {})
      audio.onended = () => setPlayingNote(null)
      setPlayingNote(noteIndex)
    }
  }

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
  const phoneY = useTransform(scrollY, (v: number) => {
    const p = easeOutCubic(Math.max(0, Math.min(1, v / (vh() * 0.92))))
    return `${68 * (1 - p)}vh`
  })
  const phoneScale = useTransform(scrollY, (v: number) => {
    const p = easeOutCubic(Math.max(0, Math.min(1, v / (vh() * 0.92))))
    return 0.62 + 0.38 * p
  })

  return (
    <div style={{ height: '300vh', position: 'relative' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', backgroundColor: '#000d10',
      }}>
        {/* Video background */}
        <video autoPlay loop muted playsInline preload="auto"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" type="video/mp4" />
        </video>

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
                <span style={{ display: 'block', color: '#ffffff' }}>Real Estate Leads Move Fast.</span>
                <span style={{ display: 'block', color: '#bc7155', marginBottom: 36 }}>realcx.ai Moves Faster.</span>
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

        {/* Phone — eased scroll entrance */}
        <motion.div
          style={{
            position: 'absolute', inset: 0, zIndex: 3,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            y: phoneY,
            scale: phoneScale,
            pointerEvents: 'none',
          }}
        >
          <Phone chatStep={chatStep} playingNote={playingNote} onToggleNote={toggleNote} />
        </motion.div>

        {/* Story progress track — left of phone */}
        <motion.div
          animate={{ opacity: phoneVisible ? 1 : 0 }}
          transition={{ duration: 0.7 }}
          style={{
            position: 'absolute',
            left: 'clamp(24px, 5vw, 72px)',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 4,
            display: 'flex',
            flexDirection: 'column',
            pointerEvents: 'none',
          }}
        >
          {HERO_STAGES.map((stage, i) => {
            const isPast = i < heroStage
            const isActive = i === heroStage
            const dotColor = isActive ? '#bc7155' : isPast ? '#22C55E' : 'rgba(255,255,255,0.18)'
            const textColor = isActive ? '#ffffff' : isPast ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.18)'
            const lineColor = isPast ? '#22C55E' : 'rgba(255,255,255,0.07)'

            return (
              <React.Fragment key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <motion.div
                    animate={{
                      backgroundColor: isActive ? '#bc7155' : isPast ? '#22C55E' : 'transparent',
                      borderColor: dotColor,
                      boxShadow: isActive ? '0 0 10px rgba(188,113,85,0.55)' : 'none',
                    }}
                    transition={{ duration: 0.4 }}
                    style={{
                      width: 9, height: 9, borderRadius: '50%',
                      border: '1.5px solid',
                      flexShrink: 0,
                    }}
                  />
                  <motion.span
                    animate={{ color: textColor }}
                    transition={{ duration: 0.35 }}
                    style={{ fontFamily: F, fontSize: 13, fontWeight: isActive ? 700 : 400, lineHeight: 1, whiteSpace: 'nowrap' }}
                  >
                    {stage.label}
                    {isActive && i === 1 && (
                      <motion.span
                        animate={{ opacity: [1, 0.2, 1] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                        style={{ display: 'inline-block', marginLeft: 1 }}
                      />
                    )}
                  </motion.span>
                </div>
                {i < HERO_STAGES.length - 1 && (
                  <motion.div
                    animate={{ backgroundColor: lineColor }}
                    transition={{ duration: 0.4 }}
                    style={{ width: 1, height: 26, marginLeft: 4, marginTop: 5, marginBottom: 5 }}
                  />
                )}
              </React.Fragment>
            )
          })}
        </motion.div>

      </div>
    </div>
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

function MetricCount({ prefix, num, suffix, active, delay }: { prefix: string; num: number; suffix: string; active: boolean; delay: number }) {
  const count = useCountUp(num, 1.8, active, delay)
  return <>{prefix}{count}{suffix}</>
}

function ROIMetricsRow() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <div ref={ref} className="rr-grid-5" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
      {ROI_METRICS.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1], delay: i * 0.09 }}
          style={{
            padding: '36px 24px 32px',
            borderRight: i < 4 ? '1px solid rgba(0,13,16,0.08)' : 'none',
          }}
        >
          <p style={{
            fontFamily: F,
            fontSize: 'clamp(2rem, 2.8vw, 2.75rem)',
            fontWeight: 700,
            color: '#bc7155',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            margin: '0 0 14px',
          }}>
            {m.display ?? <MetricCount prefix={m.prefix} num={m.num} suffix={m.suffix} active={inView} delay={0.2 + i * 0.1} />}
          </p>
          <p style={{
            fontFamily: F,
            fontSize: 11,
            fontWeight: 600,
            color: '#000d10',
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            margin: 0,
            lineHeight: 1.5,
          }}>
            {m.label}
          </p>
        </motion.div>
      ))}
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

// ─── ROI section ─────────────────────────────────────────────────────────────

const ROI_WITHOUT = [
  '5 sales reps at ₹40,000/month each',
  'Leads called after 2–6 hours',
  'Missed enquiries on weekends and nights',
  'Manual follow-up calls',
  'Inconsistent qualification',
  'Fewer site visits booked per month',
]

const ROI_WITH = [
  'AI responds in under 60 seconds',
  '24/7 availability, every lead reached',
  'Zero missed enquiries, ever',
  'Automated WhatsApp follow-ups',
  'Structured lead scoring on every call',
  'More site visits, higher conversion',
]

const ROI_METRICS = [
  { prefix: '+',  num: 37, suffix: '%', label: 'More Site Visits' },
  { prefix: '',   num: 52, suffix: '%', label: 'Faster Lead Response' },
  { prefix: '',   num: 100, suffix: '%', label: 'Lead Coverage' },
  { prefix: '',   num: 0,  suffix: '',  display: '24/7', label: 'Availability' },
  { prefix: '₹',  num: 18, suffix: 'L', label: 'Potential Annual Savings' },
]

function ROISection() {
  return (
    <section style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div className="rr-roi-cols" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 72, alignItems: 'center' }}>

        {/* Left — editorial */}
        <div>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            Business Impact
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.6vw, 3rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.08, margin: '0 0 24px' }}>
            The ROI of never missing a lead.
          </h2>
          <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 32px' }}>
            Every enquiry deserves an immediate response. realcx.ai answers, qualifies, follows up, and books site visits automatically—day or night.
          </p>
          <p style={{ fontFamily: F, fontSize: 14, color: '#8e8e95', margin: 0, lineHeight: 1.6, borderLeft: '2px solid rgba(0,13,16,0.12)', paddingLeft: 14 }}>
            Based on a 5-person sales team in India averaging 300 leads/month.
          </p>
        </div>

        {/* Right — comparison card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          style={{ backgroundColor: '#0f0f1c', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}
        >
          {/* Two-col comparison */}
          <div className="rr-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>

            {/* WITHOUT */}
            <div style={{ padding: '32px 28px', borderRight: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '5px 12px', borderRadius: 1000,
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                marginBottom: 24,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#8e8e95', flexShrink: 0 }} />
                <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Without realcx.ai</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {ROI_WITHOUT.map((item, i) => (
                  <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '11px 0', borderBottom: i < ROI_WITHOUT.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                    <span style={{ fontFamily: F, fontSize: 14, color: '#8e8e95', lineHeight: 1.5, flexShrink: 0, paddingTop: 1 }}>-</span>
                    <span style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', lineHeight: 1.55 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WITH */}
            <div style={{ padding: '32px 28px' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '5px 12px', borderRadius: 1000,
                backgroundColor: 'rgba(188,113,85,0.1)',
                border: '1px solid rgba(188,113,85,0.25)',
                marginBottom: 24,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155', flexShrink: 0 }} />
                <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#bc7155', letterSpacing: '0.06em', textTransform: 'uppercase' }}>With realcx.ai</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {ROI_WITH.map((item, i) => (
                  <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '11px 0', borderBottom: i < ROI_WITH.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#bc7155" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span style={{ fontFamily: F, fontSize: 15, color: '#d5d3d4', lineHeight: 1.55 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </motion.div>

      </div>

      {/* Metrics row — full width below the two-column layout */}
      <div style={{ maxWidth: 1200, margin: '48px auto 0' }}>
        <ROIMetricsRow />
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

// ─── How it works section ─────────────────────────────────────────────────────

const HIW_STEPS = [
  {
    title: 'Set up your AI agent',
    nav: 'Agent setup',
    description: 'Pick a name. Pick a voice. Set the rules. Done in minutes, not days.',
    activeNav: 6,
  },
  {
    title: 'Lead arrives',
    nav: 'Lead arrives',
    description: 'Buyer fills the form. Priya is already queued to call. No one has to lift a finger.',
    activeNav: 1,
  },
  {
    title: 'AI calls in 60 seconds',
    nav: 'AI calls',
    description: '60 seconds. That\'s the window. No hold music, no scripts, no missed moments.',
    activeNav: 2,
  },
  {
    title: 'Lead is qualified',
    nav: 'Qualification',
    description: 'Budget. Timeline. Decision-maker. All pulled from the conversation, no forms, no surveys.',
    activeNav: 1,
  },
  {
    title: 'CRM is auto-updated',
    nav: 'CRM sync',
    description: 'Full call transcript, lead score, and key data, in your CRM before your team even sees the name.',
    activeNav: 4,
  },
  {
    title: 'Site visit booked',
    nav: 'Visit booked',
    description: 'Hot lead? Site visit booked. WhatsApp confirmation sent. Your agent just walks in prepared.',
    activeNav: 3,
  },
]

const SIDEBAR_NAV = [
  { label: 'Dashboard',    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg> },
  { label: 'Lead Queue',   icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
  { label: 'Active Calls', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.35 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.29 6.29l.86-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> },
  { label: 'Calendar',     icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
  { label: 'CRM Sync',     icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg> },
  { label: 'Analytics',    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> },
  { label: 'Settings',     icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> },
]

function DashboardScreen({ step }: { step: number }) {

  const screens = [
    /* Step 0 — Agent Setup */
    <div key="setup" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ padding: '11px 18px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 10, color: '#7A8AA6', margin: '0 0 1px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Agent Configuration</p>
          <h3 style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#1A2744', margin: 0 }}>Set up your AI voice agent</h3>
        </div>
        <div style={{ backgroundColor: '#1A2744', color: '#C9A86C', fontFamily: F, fontSize: 10, fontWeight: 700, padding: '5px 14px', borderRadius: 6, cursor: 'pointer' }}>
          Save &amp; Activate →
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* Row 1 — Identity + Voice */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>

          {/* Identity */}
          <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 8px' }}>Identity</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 3 }}>Agent name</label>
                <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.12)', borderRadius: 5, padding: '5px 9px', fontFamily: F, fontSize: 11, color: '#1A2744', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  Priya <span style={{ color: '#C9A86C', fontSize: 9 }}>✎</span>
                </div>
              </div>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 3 }}>Gender</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['Female', 'Male'].map((g, gi) => (
                    <div key={g} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', borderRadius: 4, backgroundColor: gi === 0 ? 'rgba(26,39,68,0.06)' : 'transparent', border: `1px solid ${gi === 0 ? '#1A2744' : 'rgba(26,39,68,0.12)'}` }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', border: `1.5px solid ${gi === 0 ? '#1A2744' : '#C0C8D8'}`, backgroundColor: gi === 0 ? '#1A2744' : 'transparent', flexShrink: 0 }} />
                      <span style={{ fontFamily: F, fontSize: 10, color: gi === 0 ? '#1A2744' : '#7A8AA6' }}>{g}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 3 }}>Languages</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {['Hindi', 'English', 'Telugu', '+4'].map((l, li) => (
                    <span key={l} style={{ fontFamily: F, fontSize: 9, padding: '2px 7px', borderRadius: 99, backgroundColor: li < 3 ? 'rgba(201,168,108,0.12)' : 'rgba(26,39,68,0.06)', color: li < 3 ? '#A07840' : '#7A8AA6', border: `1px solid ${li < 3 ? 'rgba(201,168,108,0.3)' : 'rgba(26,39,68,0.1)'}` }}>{l}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Voice */}
          <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 8px' }}>Voice &amp; Speech</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 4 }}>Select voice</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[{ name: 'Priya, Warm', active: true }, { name: 'Anika, Crisp', active: false }, { name: 'Meera, Calm', active: false }].map(v => (
                    <div key={v.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 8px', borderRadius: 5, backgroundColor: v.active ? 'rgba(26,39,68,0.06)' : 'transparent', border: `1px solid ${v.active ? '#1A2744' : 'rgba(26,39,68,0.08)'}` }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: v.active ? '#1A2744' : 'rgba(26,39,68,0.2)' }} />
                        <span style={{ fontFamily: F, fontSize: 10, color: v.active ? '#1A2744' : '#7A8AA6' }}>{v.name}</span>
                      </div>
                      <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: 'rgba(26,39,68,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="7" height="7" viewBox="0 0 10 10" fill="#374766"><polygon points="3,1 9,5 3,9"/></svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6' }}>Speaking speed</label>
                  <span style={{ fontFamily: F, fontSize: 9, color: '#1A2744', fontWeight: 600 }}>1.0×</span>
                </div>
                <div style={{ height: 4, backgroundColor: 'rgba(26,39,68,0.08)', borderRadius: 2, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '50%', backgroundColor: '#1A2744', borderRadius: 2 }} />
                  <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 8, height: 8, borderRadius: '50%', backgroundColor: '#1A2744', border: '1.5px solid #fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 — Instructions */}
        <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
          <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 7px' }}>Agent Instructions</p>
          <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.10)', borderRadius: 5, padding: '7px 10px', minHeight: 44 }}>
            <p style={{ fontFamily: F, fontSize: 10, color: '#374766', lineHeight: 1.55, margin: 0 }}>
              You are Priya, a friendly voice agent for <strong style={{ color: '#1A2744' }}>Skyview Developers</strong>. Your goal is to qualify leads and book site visits. Ask about budget, timeline, and purpose. Always speak in the buyer&apos;s preferred language. Do not discuss pricing unless asked.
            </p>
          </div>
        </div>

        {/* Row 3 — Post-call + Knowledge base */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>

          {/* Post-call actions */}
          <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 8px' }}>Post-call Actions</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { label: 'Schedule site visit', on: true },
                { label: 'Send WhatsApp confirmation', on: true },
                { label: 'Update CRM record', on: true },
                { label: 'Email call summary', on: true },
                { label: 'Schedule follow-up if unqualified', on: false },
              ].map(a => (
                <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div style={{ width: 13, height: 13, borderRadius: 3, backgroundColor: a.on ? '#1A2744' : 'transparent', border: `1.5px solid ${a.on ? '#1A2744' : 'rgba(26,39,68,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {a.on && <svg width="7" height="7" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l2 2 3-3" stroke="#C9A86C" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  <span style={{ fontFamily: F, fontSize: 10, color: a.on ? '#1A2744' : '#7A8AA6' }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Knowledge base + Working hours */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Knowledge base */}
            <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
              <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 7px' }}>Knowledge Base</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {['Skyview_Brochure.pdf', 'Pricing_2024.pdf', 'FAQ_Doc.pdf'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 7px', backgroundColor: '#F6F7FA', borderRadius: 4 }}>
                    <svg width="10" height="11" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#7A8AA6" strokeWidth="1.5"/><polyline points="14 2 14 8 20 8" stroke="#7A8AA6" strokeWidth="1.5"/></svg>
                    <span style={{ fontFamily: F, fontSize: 9, color: '#374766', flex: 1 }}>{f}</span>
                    <svg width="8" height="8" viewBox="0 0 10 10" fill="none"><line x1="1" y1="1" x2="9" y2="9" stroke="#C0C8D8" strokeWidth="1.3" strokeLinecap="round"/><line x1="9" y1="1" x2="1" y2="9" stroke="#C0C8D8" strokeWidth="1.3" strokeLinecap="round"/></svg>
                  </div>
                ))}
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                  <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(26,39,68,0.07)' }} />
                  <span style={{ fontFamily: F, fontSize: 9, color: '#C9A86C', cursor: 'pointer' }}>+ Upload file</span>
                </div>
              </div>
            </div>

            {/* Working hours */}
            <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px', flex: 1 }}>
              <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 7px' }}>Working Hours</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', gap: 3 }}>
                  {['M','T','W','T','F','S','S'].map((d, di) => (
                    <div key={di} style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: di < 6 ? '#1A2744' : 'rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: F, fontSize: 8, fontWeight: 700, color: di < 6 ? '#C9A86C' : '#C0C8D8' }}>{d}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.1)', borderRadius: 4, padding: '3px 7px', fontFamily: F, fontSize: 9, color: '#1A2744' }}>09:00 AM</div>
                  <span style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6' }}>to</span>
                  <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.1)', borderRadius: 4, padding: '3px 7px', fontFamily: F, fontSize: 9, color: '#1A2744' }}>09:00 PM</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[{ label: 'Call immediately on lead', on: true }, { label: 'Schedule for next window', on: false }].map(opt => (
                    <div key={opt.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', border: `1.5px solid ${opt.on ? '#1A2744' : '#C0C8D8'}`, backgroundColor: opt.on ? '#1A2744' : 'transparent' }} />
                      <span style={{ fontFamily: F, fontSize: 9, color: opt.on ? '#1A2744' : '#7A8AA6' }}>{opt.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Email summaries */}
        <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#C9A86C', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 2px' }}>Email Summaries</p>
            <p style={{ fontFamily: F, fontSize: 10, color: '#374766', margin: 0 }}>After every call: send full summary, transcript, and lead score to <span style={{ color: '#1A2744', fontWeight: 600 }}>team@skyviewdev.com</span></p>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: F, fontSize: 9, color: '#374766' }}>After every call</span>
            <div style={{ width: 28, height: 15, backgroundColor: '#1A2744', borderRadius: 99, position: 'relative' }}>
              <div style={{ position: 'absolute', right: 2, top: 2, width: 11, height: 11, borderRadius: '50%', backgroundColor: '#C9A86C' }} />
            </div>
          </div>
        </div>

      </div>
    </div>,

    /* Step 1 — Lead Queue */
    <div key="0" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lead Queue</p>
          <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Live Incoming Leads</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <motion.div animate={{ opacity: [1,0.3,1] }} transition={{ repeat: Infinity, duration: 1.4 }} style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E' }} />
          <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#22C55E' }}>LIVE</span>
        </div>
      </div>
      <div style={{ padding: '0 20px', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(26,39,68,0.07)' }}>
              {['Name', 'Phone', 'Interest', 'Source', 'Status'].map(h => (
                <th key={h} style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: '#7A8AA6', textAlign: 'left', padding: '8px 8px 8px 0', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { name: 'Rahul Mehta', phone: '+91 98765 43210', interest: '3BHK · Pune', source: 'Housing.com', status: 'Calling in 0:37', hot: true },
              { name: 'Anjali Sharma', phone: '+91 87654 32109', interest: '2BHK · Bengaluru', source: 'IVR', status: 'Queued', hot: false },
              { name: 'Vikram Rao', phone: '+91 76543 21098', interest: '4BHK · Mumbai', source: 'Facebook Ad', status: 'Queued', hot: false },
              { name: 'Pooja Nair', phone: '+91 65432 10987', interest: 'Plot · Hyderabad', source: 'Portal', status: 'Queued', hot: false },
            ].map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid rgba(26,39,68,0.05)', backgroundColor: row.hot ? 'rgba(201,168,108,0.06)' : 'transparent' }}>
                <td style={{ fontFamily: F, fontSize: 12, fontWeight: row.hot ? 600 : 400, color: '#1A2744', padding: '9px 8px 9px 0' }}>{row.name}</td>
                <td style={{ fontFamily: F, fontSize: 11, color: '#374766', padding: '9px 8px 9px 0' }}>{row.phone}</td>
                <td style={{ fontFamily: F, fontSize: 11, color: '#374766', padding: '9px 8px 9px 0' }}>{row.interest}</td>
                <td style={{ fontFamily: F, fontSize: 11, color: '#374766', padding: '9px 8px 9px 0' }}>{row.source}</td>
                <td style={{ padding: '9px 0' }}>
                  <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 99, backgroundColor: row.hot ? 'rgba(201,168,108,0.15)' : 'rgba(26,39,68,0.06)', color: row.hot ? '#A07840' : '#7A8AA6' }}>{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>,

    /* Step 1 — Active Call */
    <div key="1" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Active Call</p>
          <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Rahul Mehta · +91 98765 43210</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#374766' }}>0:47</span>
          <div style={{ backgroundColor: '#FEE2E2', color: '#DC2626', fontFamily: F, fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 99, letterSpacing: '0.06em' }}>● LIVE</div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { role: 'AI', text: 'Hi, this is Priya calling from RealCX. Am I speaking with Rahul?' },
          { role: 'Lead', text: 'Yes, this is Rahul.' },
          { role: 'AI', text: 'Hi Rahul! You recently enquired about a 3BHK in Pune. Is this a good time to talk?' },
          { role: 'Lead', text: 'Yes, go ahead.' },
          { role: 'AI', text: 'Are you buying for self-use or as an investment?' },
          { role: 'Lead', text: "Self-use. It's for my family." },
          { role: 'AI', text: "Got it. And roughly what's your budget range?" },
        ].map((msg, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0, width: 22, height: 22, borderRadius: '50%', backgroundColor: msg.role === 'AI' ? '#1A2744' : '#E2E4EA', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
              <span style={{ fontSize: 9, color: msg.role === 'AI' ? '#C9A86C' : '#374766', fontWeight: 700 }}>{msg.role === 'AI' ? 'AI' : 'R'}</span>
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontFamily: F, fontSize: 10, color: '#7A8AA6', display: 'block', marginBottom: 2 }}>{msg.role === 'AI' ? 'Priya · AI Agent' : 'Rahul · Lead'}</span>
              <p style={{ fontFamily: F, fontSize: 12, color: '#1A2744', lineHeight: 1.5, margin: 0 }}>{msg.text}</p>
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 4, paddingLeft: 30 }}>
          {[0,1,2].map(i => <motion.div key={i} animate={{ opacity: [1,0.3,1] }} transition={{ repeat: Infinity, duration: 1.2, delay: i*0.2 }} style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#C9A86C' }} />)}
        </div>
      </div>
    </div>,

    /* Step 2 — Lead Qualification */
    <div key="2" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)' }}>
        <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lead Profile</p>
        <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Rahul Mehta, Qualification Summary</h3>
      </div>
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { label: 'Budget', value: '₹80–90 Lakhs', done: true },
          { label: 'Timeline', value: '3 months', done: true },
          { label: 'Purpose', value: 'Self-use (family)', done: true },
          { label: 'Decision Maker', value: 'Yes', done: true },
          { label: 'Project Interest', value: '3BHK · Skyview Phase 2, Pune', done: true },
          { label: 'Site Visit Ready', value: 'Saturday preferred', done: true },
        ].map(f => (
          <div key={f.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', backgroundColor: 'rgba(26,39,68,0.03)', borderRadius: 8 }}>
            <span style={{ fontFamily: F, fontSize: 12, color: '#374766' }}>{f.label}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: '#1A2744' }}>{f.value}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6.5" fill="#22C55E" fillOpacity="0.15"/><path d="M4 7l2 2 4-4" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 8, padding: '12px 16px', backgroundColor: '#1A2744', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.55)', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lead Score</p>
            <p style={{ fontFamily: F, fontSize: 22, fontWeight: 400, color: '#FFFFFF', margin: 0, letterSpacing: '-0.03em' }}>87 <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>/ 100</span></p>
          </div>
          <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, backgroundColor: '#C9A86C', color: '#FFFFFF', padding: '4px 12px', borderRadius: 99, letterSpacing: '0.06em' }}>HOT LEAD</span>
        </div>
      </div>
    </div>,

    /* Step 3 — CRM Sync */
    <div key="3" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>CRM Sync</p>
          <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Zoho CRM · Rahul Mehta</h3>
        </div>
        <span style={{ fontFamily: F, fontSize: 11, color: '#22C55E', fontWeight: 600 }}>● Synced just now</span>
      </div>
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 7 }}>
        {[
          'Contact record created',
          'Lead score: 87 populated',
          'Budget range: ₹80–90L saved',
          'Call recording attached (0:47)',
          'Full conversation transcript saved',
          'Tags: Hot Lead, Site Visit Ready',
          'Next action: Schedule site visit',
          'Assigned to: Suresh Kumar (Agent)',
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '1px solid rgba(26,39,68,0.05)' }}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="7" fill="#22C55E" fillOpacity="0.12"/><path d="M4.5 7.5l2 2 4-4" stroke="#22C55E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span style={{ fontFamily: F, fontSize: 12, color: '#374766' }}>{item}</span>
          </div>
        ))}
      </div>
    </div>,

    /* Step 4 — Site Visit Booked */
    <div key="4" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)' }}>
        <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Calendar · Site Visit</p>
        <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Appointment Confirmed</h3>
      </div>
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', gap: 16 }}>
        {/* Booking card */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ backgroundColor: '#1A2744', borderRadius: 12, padding: '16px 18px', color: '#fff' }}>
            <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.5)', margin: '0 0 8px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Site Visit Details</p>
            <p style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#FFFFFF', margin: '0 0 4px' }}>Rahul Mehta</p>
            <p style={{ fontFamily: F, fontSize: 12, color: '#C9A86C', margin: '0 0 8px' }}>Skyview Phase 2, Pune</p>
            <p style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#FFFFFF', margin: '0 0 2px' }}>Saturday, 15 March · 11:00 AM</p>
            <p style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.5)', margin: 0 }}>Agent: Suresh Kumar</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {['Agent calendar updated', 'WhatsApp sent to Rahul', 'SMS confirmation sent', 'CRM record marked: Site Visit Scheduled'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6.5" fill="#22C55E" fillOpacity="0.12"/><path d="M4 7l2 2 4-4" stroke="#22C55E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ fontFamily: F, fontSize: 12, color: '#374766' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        {/* WhatsApp preview */}
        <div style={{ width: 140, flexShrink: 0 }}>
          <p style={{ fontFamily: F, fontSize: 10, color: '#7A8AA6', margin: '0 0 8px', letterSpacing: '0.04em' }}>WhatsApp preview</p>
          <div style={{ backgroundColor: '#DCF8C6', borderRadius: '10px 10px 0 10px', padding: '8px 10px' }}>
            <p style={{ fontFamily: F, fontSize: 10, color: '#1A2744', lineHeight: 1.5, margin: 0 }}>Hi Rahul! Your site visit at <strong>Skyview Phase 2</strong> is confirmed for <strong>Saturday, 11 AM</strong>. Our team will meet you at the entrance. 🏠</p>
            <p style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', margin: '4px 0 0', textAlign: 'right' }}>✓✓ 11:02 AM</p>
          </div>
        </div>
      </div>
    </div>,
  ]

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
        style={{ height: '100%' }}
      >
        {screens[step]}
      </motion.div>
    </AnimatePresence>
  )
}

function HowItWorksSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="how-it-works" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div className="rr-hiw-cols" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'center' }}>

        {/* Left — label, heading, step list */}
        <div>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            How it works
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 48px' }}>
            From first call to site visit in under five minutes.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {HIW_STEPS.map((step, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer',
                  padding: '20px 0',
                  borderTop: '1px solid rgba(0,13,16,0.08)',
                }}
              >
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: active === i ? '#bc7155' : '#8e8e95', flexShrink: 0, paddingTop: 2, transition: 'color 0.2s' }}>
                    0{i + 1}
                  </span>
                  <div>
                    <p style={{ fontFamily: F, fontSize: 17, fontWeight: active === i ? 700 : 400, color: active === i ? '#000d10' : '#8e8e95', margin: '0 0 6px', transition: 'all 0.2s', lineHeight: 1.3 }}>
                      {step.title}
                    </p>
                    <AnimatePresence initial={false}>
                      {active === i && (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
                          style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', lineHeight: 1.65, margin: 0 }}
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </button>
            ))}
            <div style={{ borderTop: '1px solid rgba(0,13,16,0.08)' }} />
          </div>
        </div>

        {/* Right — laptop mockup */}
        <div style={{ position: 'relative', width: '100%' }}>
          {/* Lid */}
          <div style={{
            background: 'linear-gradient(180deg, #4A4A4C 0%, #3A3A3C 100%)',
            borderRadius: '16px 16px 4px 4px',
            padding: '10px 14px 0',
            boxShadow: '0 30px 80px rgba(0,0,0,0.22), 0 8px 24px rgba(0,0,0,0.14)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#2A2A2C', border: '1px solid rgba(255,255,255,0.08)' }} />
            </div>
            <div style={{ backgroundColor: '#F6F7FA', borderRadius: '6px 6px 0 0', overflow: 'hidden', aspectRatio: '16/9' }}>
              <div style={{ backgroundColor: '#ECEEF3', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(0,13,16,0.08)' }}>
                <div style={{ display: 'flex', gap: 5 }}>
                  {['#FF5F57','#FEBC2E','#28C840'].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: c }} />)}
                </div>
                <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: 5, padding: '3px 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" stroke="#8e8e95" strokeWidth="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#8e8e95" strokeWidth="2"/></svg>
                  <span style={{ fontFamily: 'monospace', fontSize: 9, color: '#8e8e95' }}>app.realcx.ai/dashboard</span>
                </div>
              </div>
              <div style={{ display: 'flex', height: 'calc(100% - 29px)' }}>
                <div style={{ width: 148, backgroundColor: '#000d10', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
                  <div style={{ padding: '12px 14px 10px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.03em' }}>realcx<span style={{ color: '#bc7155' }}>.ai</span></span>
                  </div>
                  <nav style={{ padding: '8px 0', display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
                    {SIDEBAR_NAV.map((item, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '6px 14px',
                        backgroundColor: i === HIW_STEPS[active].activeNav ? 'rgba(188,113,85,0.12)' : 'transparent',
                        borderLeft: i === HIW_STEPS[active].activeNav ? '2px solid #bc7155' : '2px solid transparent',
                        color: i === HIW_STEPS[active].activeNav ? '#bc7155' : 'rgba(255,255,255,0.4)',
                      }}>
                        <span style={{ color: 'inherit', display: 'flex' }}>{item.icon}</span>
                        <span style={{ fontFamily: F, fontSize: 11, color: 'inherit' }}>{item.label}</span>
                      </div>
                    ))}
                  </nav>
                  <div style={{ padding: '10px 14px', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: 'rgba(188,113,85,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155' }}>SK</span>
                    </div>
                    <div>
                      <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.75)', margin: 0, lineHeight: 1.2 }}>Suresh Kumar</p>
                      <p style={{ fontFamily: F, fontSize: 9, color: 'rgba(255,255,255,0.35)', margin: 0 }}>Admin</p>
                    </div>
                  </div>
                </div>
                <div style={{ flex: 1, backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
                  <DashboardScreen step={active} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ height: 5, background: 'linear-gradient(180deg, #2A2A2C, #3A3A3C)', borderRadius: '0 0 2px 2px' }} />
          <div style={{ background: 'linear-gradient(180deg, #3D3D3F 0%, #333335 100%)', borderRadius: '0 0 12px 12px', height: 28, position: 'relative', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
            <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 80, height: 10, backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 4 }} />
          </div>
          <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.12) 20%, rgba(0,0,0,0.12) 80%, transparent)', borderRadius: '0 0 50% 50%' }} />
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
      { label: 'How it works',  href: '#how-it-works' },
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
  const [videoReady,  setVideoReady]  = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setTimeElapsed(true), 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const vid = document.querySelector('video')
    if (!vid) return
    if (vid.readyState >= 3) { setVideoReady(true); return }
    const handler = () => setVideoReady(true)
    vid.addEventListener('canplay', handler)
    return () => vid.removeEventListener('canplay', handler)
  }, [])

  const loaderVisible = !timeElapsed || !videoReady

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
        <StatementSection />
        <StorySection />
        <HowItWorksSectionLazy />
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
