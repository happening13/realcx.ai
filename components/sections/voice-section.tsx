'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const F = 'HelveticaNowDisplay, var(--font-inter), ui-sans-serif, system-ui, sans-serif'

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

export default function VoiceSection() {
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

        <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
          Voice Experience
        </p>
        <h2 style={{ fontFamily: F, fontSize: 'clamp(2.5rem, 4.5vw, 4rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.025em', lineHeight: 1.06, margin: '0 0 20px', maxWidth: 680 }}>
          Conversations that feel real.
        </h2>
        <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: '0 0 72px', maxWidth: 560 }}>
          Leads ask questions. They interrupt. They go off-script. Priya handles it, and most leads never realise they&apos;re not talking to a person.
        </p>

        <div className="rr-voice-cols" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 72, alignItems: 'start' }}>

          {/* LEFT — player */}
          <div style={{ position: 'sticky', top: 100 }}>

            <div style={{ backgroundColor: '#151623', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>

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

          {/* RIGHT — feature list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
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
