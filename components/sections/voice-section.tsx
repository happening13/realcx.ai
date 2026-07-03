'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

type VoiceDemo = { flag: string; name: string; rtl?: boolean; audioSrc: string; waveform: number[]; lines: { role: 'AI' | 'LEAD'; text: string }[] }

const VOICE_DEMOS: Record<string, VoiceDemo> = {
  English: {
    flag: '🇬🇧', name: 'English', audioSrc: '/audio/English 1.mp3',
    waveform: [3,6,11,15,9,18,12,7,20,14,8,22,16,10,24,18,12,20,15,9,22,16,11,18,13,8,15,19,10,16,12,7,14,18,11,9],
    lines: [{ role: 'AI', text: "Hi Mr. Rahul, did you recently enquire about a property in Whitefield, Bengaluru?" }],
  },
  Hindi: {
    flag: '🇮🇳', name: 'Hindi', audioSrc: '/audio/Hindi 1.mp3',
    waveform: [5,12,8,18,14,22,9,16,11,20,7,15,19,10,24,13,8,21,16,12,20,9,17,14,8,22,15,11,18,13,7,19,12,16,10,20],
    lines: [{ role: 'AI', text: "रमेश जी, क्या आपने हाल ही में बेंगलुरु में किसी प्रॉपर्टी के बारे में पूछताछ की थी?" }],
  },
  Telugu: {
    flag: '🇮🇳', name: 'Telugu', audioSrc: '/audio/Telugu 1.wav',
    waveform: [8,14,18,11,22,16,9,20,13,7,24,15,10,19,12,17,14,8,22,16,11,20,9,18,13,7,21,15,10,24,12,17,14,8,20,16],
    lines: [{ role: 'AI', text: "రమేష్ గారు, మీరు ఇటీవల బెంగళూరులో ఏదైనా ప్రాపర్టీ గురించి విచారణ చేశారా?" }],
  },
  Kannada: {
    flag: '🇮🇳', name: 'Kannada', audioSrc: '/audio/Kannada 2.mp3',
    waveform: [6,16,9,20,13,18,11,24,15,8,22,12,17,10,19,14,7,21,16,9,20,13,18,11,24,15,8,22,12,17,10,19,14,7,21,16],
    lines: [{ role: 'AI', text: "ರಮೇಶ್ ಅವರೆ, ನೀವು ಇತ್ತೀಚೆಗೆ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಒಂದು ಪ್ರಾಪರ್ಟಿ ಬಗ್ಗೆ ವಿಚಾರಣೆ ಮಾಡಿದ್ದೀರಾ?" }],
  },
  Arabic: {
    flag: '🇦🇪', name: 'Arabic', rtl: true, audioSrc: '/audio/Arabic 1.mp3',
    waveform: [11,7,20,14,8,22,16,10,18,13,24,9,17,12,20,15,8,22,14,7,19,11,16,10,24,13,18,12,20,15,9,21,14,8,22,16],
    lines: [{ role: 'AI', text: "أستاذ خالد، هل استفسرت مؤخراً عن عقار في دبي هيلز؟" }],
  },
}

const GREETINGS: Record<string, string> = {
  English: 'hello!',
  Hindi:   'नमस्ते!',
  Telugu:  'నమస్కారం!',
  Kannada: 'ನಮಸ್ಕಾರ!',
  Arabic:  'مرحباً!',
}

const DEMO_KEYS = Object.keys(VOICE_DEMOS)

const LANG_CAPABILITIES = [
  {
    title: 'Switches Languages Instantly',
    desc: 'English, Hindi, Telugu, Kannada, and Arabic. Mid-call language switching with no drop in quality.',
  },
  {
    title: 'Qualifies Every Buyer',
    desc: 'Captures budget, preferred location, purchase timeline, and buying intent automatically.',
  },
  {
    title: 'Answers Project Questions',
    desc: 'Responds instantly with accurate information about pricing, availability, amenities, and configurations.',
  },
  {
    title: 'Hands Off Qualified Leads',
    desc: 'Books site visits, schedules callbacks, or transfers hot buyers to your sales team with full context.',
  },
]

function CheckIcon() {
  return (
    <div style={{
      width: 32, height: 32, borderRadius: '50%',
      border: '1px solid rgba(188,113,85,0.25)',
      backgroundColor: 'rgba(188,113,85,0.06)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
        <path d="M3 7l2.5 2.5L11 4" stroke="#bc7155" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  )
}

export default function VoiceSection() {
  const [activeLang, setActiveLang] = useState('English')
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const demo = VOICE_DEMOS[activeLang]

  const stopPlayback = () => {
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
    audio.addEventListener('ended', () => setPlaying(false), { once: true })
    setPlaying(true)
  }

  const togglePlay = () => playing ? stopPlayback() : startPlayback()

  useEffect(() => { stopPlayback() }, [activeLang]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { return () => { audioRef.current?.pause() } }, [])

  return (
    <section id="capability" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 72px' }}>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            Language Capability
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.6vw, 3rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.08, margin: '0 0 20px' }}>
            Your AI agent speaks every buyer&apos;s language.{' '}
            <span style={{ color: '#bc7155' }}>Fluently.</span>
          </h2>
          <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: 0 }}>
            Five languages, natural conversations, zero scripts. Most leads never realise they&apos;re not speaking to a person.
          </p>
        </div>

        <div>

          {/* TOP — centered demo */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 72 }}>

            {/* Waveform */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLang}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'flex', alignItems: 'center', gap: 3, height: 100, width: '100%', maxWidth: 600 }}
              >
                {demo.waveform.map((h, i) => (
                  <motion.div
                    key={i}
                    style={{
                      flex: 1, borderRadius: 1, minWidth: 0,
                      backgroundColor: playing
                        ? (i % 3 === 0 ? '#bc7155' : i % 3 === 1 ? 'rgba(188,113,85,0.5)' : 'rgba(188,113,85,0.22)')
                        : 'rgba(0,13,16,0.1)',
                      transition: 'background-color 0.4s ease',
                    }}
                    animate={playing
                      ? { height: [`${h * 2.8}px`, `${h * 0.5}px`, `${h * 3.4}px`, `${h * 0.7}px`, `${h * 2.6}px`] }
                      : { height: `${Math.max(h * 0.65, 3)}px` }
                    }
                    transition={playing
                      ? { duration: 0.48 + (i % 7) * 0.06, repeat: Infinity, ease: 'easeInOut', delay: i * 0.026 }
                      : { duration: 0.45, ease: [0.25, 1, 0.5, 1] }
                    }
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Play button + status */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 32 }}>
              <motion.button
                onClick={togglePlay}
                aria-label={playing ? `Pause ${demo.name} demo` : `Play ${demo.name} demo`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  width: 64, height: 64, borderRadius: 1000,
                  backgroundColor: '#bc7155', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <AnimatePresence mode="wait">
                  {playing ? (
                    <motion.svg key="pause" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.14 }} width="18" height="18" viewBox="0 0 24 24" fill="white">
                      <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
                    </motion.svg>
                  ) : (
                    <motion.svg key="play" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.14 }} width="18" height="18" viewBox="0 0 24 24" fill="white">
                      <polygon points="6,3 20,12 6,21"/>
                    </motion.svg>
                  )}
                </AnimatePresence>
              </motion.button>

              <AnimatePresence mode="wait">
                {!playing ? (
                  <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', margin: 0 }}>
                    Press play to hear your AI agent in {demo.name}
                  </motion.p>
                ) : (
                  <motion.div key="live" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    {Array.from({ length: 9 }).map((_, j) => (
                      <motion.div
                        key={j}
                        animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.55 + j * 0.04, repeat: Infinity, ease: 'easeInOut', delay: j * 0.06 }}
                        style={{ width: 2, height: 12, backgroundColor: '#bc7155', borderRadius: 1, transformOrigin: 'center' }}
                      />
                    ))}
                    <span style={{ fontFamily: F, fontSize: 13, color: '#bc7155', fontWeight: 600, marginLeft: 8 }}>
                      Speaking in {demo.name}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Language chips */}
            <div style={{ display: 'flex', gap: 10, marginTop: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
              {DEMO_KEYS.map(key => {
                const isActive = key === activeLang
                return (
                  <button
                    key={key}
                    onClick={() => setActiveLang(key)}
                    aria-label={`Play demo in ${key}`}
                    aria-pressed={isActive}
                    style={{
                      padding: '12px 28px',
                      borderRadius: 1000,
                      border: `1.5px solid ${isActive ? '#000d10' : 'rgba(0,13,16,0.1)'}`,
                      backgroundColor: isActive ? '#000d10' : '#f5f4f2',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      fontFamily: F,
                      fontSize: 'clamp(1rem, 1.6vw, 1.3rem)',
                      fontWeight: 700,
                      color: isActive ? '#ffffff' : '#000d10',
                      letterSpacing: '-0.01em',
                      lineHeight: 1,
                    }}
                    onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = 'rgba(0,13,16,0.3)'; e.currentTarget.style.backgroundColor = '#eeeceb' } }}
                    onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = 'rgba(0,13,16,0.1)'; e.currentTarget.style.backgroundColor = '#f5f4f2' } }}
                  >
                    {GREETINGS[key]}
                  </button>
                )
              })}
            </div>

            {/* Per-language transcript */}
            <div style={{ marginTop: 24, width: '100%', maxWidth: 560 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLang}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
                  style={{
                    padding: '20px 0',
                    borderTop: '1px solid rgba(0,13,16,0.08)',
                    direction: demo.rtl ? 'rtl' : 'ltr',
                    textAlign: 'center',
                  }}
                >
                  {demo.lines.map((line, i) => (
                    <p key={i} style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', lineHeight: 1.65, margin: 0, fontStyle: 'italic' }}>
                      &ldquo;{line.text}&rdquo;
                    </p>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* BOTTOM — capability cards full width */}
          <div className="rr-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, backgroundColor: 'rgba(0,13,16,0.06)' }}>
            {LANG_CAPABILITIES.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.42, delay: i * 0.06, ease: [0.25, 1, 0.5, 1] }}
                style={{ backgroundColor: '#ffffff', padding: '32px 28px' }}
              >
                <CheckIcon />
                <p style={{ fontFamily: F, fontSize: 15, fontWeight: 700, color: '#000d10', margin: '16px 0 8px', lineHeight: 1.3, letterSpacing: '-0.01em' }}>
                  {cap.title}
                </p>
                <p style={{ fontFamily: F, fontSize: 14, color: '#8e8e95', margin: 0, lineHeight: 1.62 }}>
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
