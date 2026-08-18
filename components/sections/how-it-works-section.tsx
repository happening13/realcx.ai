'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

const WAVEFORM = Array.from({ length: 18 }, (_, i) => ({
  h: 4 + Math.sin(i * 0.8) * 6 + ((i * 7 + 3) % 5) * 0.8,
  delay: (i % 6) * 0.07,
}))

const TRANSCRIPT = [
  { role: 'Lead', lang: 'EN', text: 'Looking for a 3 BHK in Gachibowli?' },
  { role: 'Lead', lang: 'TE', text: 'బడ్జెట్ ఎంత ఉంది?', switched: true },
  { role: 'Priya (AI)', lang: 'TE', text: 'తప్పకుండా! గచ్చిబౌలిలో 3 BHK ధర ₹1.5Cr నుండి మొదలవుతుంది.' },
]

function LiveTranscript() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % TRANSCRIPT.length), 2600)
    return () => clearInterval(id)
  }, [])

  const line = TRANSCRIPT[index]

  return (
    <div style={{ minHeight: 88 }}>
      <AnimatePresence mode="wait">
        {line.switched && (
          <motion.div
            key="switch-badge"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              backgroundColor: 'rgba(188,113,85,0.15)', border: '1px solid rgba(188,113,85,0.3)',
              borderRadius: 1000, padding: '3px 9px', marginBottom: 8,
            }}
          >
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#bc7155" strokeWidth="2.5"><path d="M5 8l4 4-4 4M19 16l-4-4 4-4"/></svg>
            <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: '#bc7155', letterSpacing: '0.04em' }}>
              Auto-switched to Telugu
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '10px 12px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <span style={{
              fontFamily: F, fontSize: 10, fontWeight: 700,
              color: line.role === 'Priya (AI)' ? '#bc7155' : 'rgba(255,255,255,0.4)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              {line.role}
            </span>
            <span style={{
              fontFamily: F, fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.4)',
              border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4, padding: '1px 4px',
            }}>
              {line.lang}
            </span>
          </div>
          <p style={{
            fontFamily: line.lang === 'TE' ? 'var(--font-telugu), sans-serif' : F,
            fontSize: 13, fontStyle: line.lang === 'TE' ? 'normal' : 'italic',
            color: 'rgba(255,255,255,0.7)', margin: 0, lineHeight: 1.5,
          }}>
            &ldquo;{line.text}&rdquo;
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const STEPS = [
  {
    title: 'Set up your AI agent',
    body: 'Pick a name, pick a voice, and set the qualification rules. Live in minutes, not days.',
  },
  {
    title: 'Connect your CRM / Upload your data',
    body: 'Link Sell.do, LeadSquared, or any CRM you already use, or just upload a lead sheet. No custom development required.',
  },
  {
    title: 'AI calls',
    body: "60 seconds. That's the window. No hold music, no scripts, no missed moments.",
  },
  {
    title: 'Site visit booked',
    body: 'Hot lead? Site visit booked and confirmed over WhatsApp. Your agent walks in prepared.',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Heading — full width, above the steps/cards row */}
        <div style={{ marginBottom: 68 }}>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            How It Works
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2.2rem, 4vw, 3.25rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.09, margin: 0 }}>
            From first call to site visit in
            <span style={{ display: 'block', color: '#bc7155' }}>under five minutes.</span>
          </h2>
        </div>

        {/* Steps + cards — centered against each other */}
        <div className="rr-hiw-cols" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>

        {/* Left — steps */}
        <div>
          <div>
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] }}
                style={{ display: 'flex', gap: 24 }}
              >
                {/* Number + connecting line */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    backgroundColor: '#000d10', color: '#ffffff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: F, fontSize: 15, fontWeight: 700, flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div style={{ width: 1, flex: 1, minHeight: 48, backgroundColor: 'rgba(0,13,16,0.12)', margin: '8px 0' }} />
                  )}
                </div>

                {/* Text */}
                <div style={{ paddingBottom: i < STEPS.length - 1 ? 40 : 0 }}>
                  <h3 style={{ fontFamily: F, fontSize: 22, fontWeight: 700, color: '#000d10', letterSpacing: '-0.01em', margin: '4px 0 10px' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: 0, maxWidth: 420 }}>
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right — small floating UI assets */}
        <div className="rr-hiw-visual" style={{ position: 'relative', minHeight: 520 }}>

          {/* AI Voice Agent — call in progress */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
            style={{
              position: 'absolute', top: 0, left: 0, width: 280,
              backgroundColor: '#0f0f1c', borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.35)',
              padding: '20px 20px 18px', zIndex: 3,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                AI Voice Agent
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#bc7155' }} />
                <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: '#bc7155', letterSpacing: '0.06em' }}>LIVE</span>
              </div>
            </div>
            <p style={{ fontFamily: F, fontSize: 16, fontWeight: 700, color: '#ffffff', margin: '0 0 12px' }}>
              Calling Priya Sharma
            </p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 28, marginBottom: 14 }}>
              {WAVEFORM.map((bar, i) => (
                <div
                  key={i}
                  className="story-wave-bar"
                  style={{ width: 2.5, height: bar.h, borderRadius: 1, backgroundColor: '#bc7155', opacity: 0.6 + (i % 3) * 0.13, animationDelay: `${bar.delay}s` }}
                />
              ))}
            </div>
            <LiveTranscript />
          </motion.div>

          {/* Lead Qualified */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.25, 1, 0.5, 1] }}
            style={{
              position: 'absolute', top: 175, right: 0, width: 250,
              backgroundColor: '#151623', borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.35)',
              padding: '18px 20px', zIndex: 2,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                border: '1px solid rgba(188,113,85,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-5" stroke="#bc7155" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#ffffff', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Lead Qualified
              </span>
            </div>
            {[
              { label: 'Budget', value: '₹1.5Cr – ₹2Cr' },
              { label: 'Configuration', value: '3 BHK' },
              { label: 'Location', value: 'Gachibowli' },
            ].map((row, i) => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderTop: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                <span style={{ fontFamily: F, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{row.label}</span>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#ffffff' }}>{row.value}</span>
              </div>
            ))}
          </motion.div>

          {/* Site Visit Confirmed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.25, 1, 0.5, 1] }}
            style={{
              position: 'absolute', top: 350, left: 24, width: 260,
              backgroundColor: '#0f0f1c', borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.35)',
              padding: '18px 20px', zIndex: 1,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                backgroundColor: 'rgba(188,113,85,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#bc7155" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              </div>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: '#ffffff', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Site Visit Confirmed
              </span>
            </div>
            <p style={{ fontFamily: F, fontSize: 15, fontWeight: 700, color: '#ffffff', margin: '0 0 2px' }}>Saturday, 11:00 AM</p>
            <p style={{ fontFamily: F, fontSize: 13, color: 'rgba(255,255,255,0.4)', margin: '0 0 14px' }}>Nexus Niva, Gachibowli</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#22C55E"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.07L2 22l5.07-1.33A9.96 9.96 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
              <span style={{ fontFamily: F, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>WhatsApp confirmation sent</span>
            </div>
          </motion.div>

        </div>

        </div>
      </div>
    </section>
  )
}
