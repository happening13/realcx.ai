'use client'

import { motion, type Variants } from 'framer-motion'
import { ArrowRight, PlayCircle, Phone, MicIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

// ─── Types ────────────────────────────────────────────────────────────────────

type Point = { x: number; y: number }

interface WaveConfig {
  offset: number
  amplitude: number
  frequency: number
  color: string
  opacity: number
}

// ─── Wave palette (unchanged) ─────────────────────────────────────────────────

const WAVE_BG_TOP    = '#FFFFFF'
const WAVE_BG_BOTTOM = '#FFFFFF'

const WAVE_PALETTE: WaveConfig[] = [
  { offset: 0,             amplitude: 62, frequency: 0.003,  color: 'rgba(26, 39, 68, 0.20)',   opacity: 0.40 },
  { offset: Math.PI / 2,   amplitude: 82, frequency: 0.0026, color: 'rgba(26, 39, 68, 0.13)',   opacity: 0.32 },
  { offset: Math.PI,       amplitude: 52, frequency: 0.0034, color: 'rgba(26, 39, 68, 0.10)',   opacity: 0.28 },
  { offset: Math.PI * 1.5, amplitude: 72, frequency: 0.0022, color: 'rgba(26, 39, 68, 0.07)',   opacity: 0.22 },
  { offset: Math.PI * 2,   amplitude: 46, frequency: 0.004,  color: 'rgba(122, 138, 166, 0.18)',opacity: 0.16 },
]

// ─── Design tokens ────────────────────────────────────────────────────────────

const COSMOS: React.CSSProperties = {
  fontFamily: 'var(--font-instrument-sans), "Instrument Sans", sans-serif',
}

const LABEL: React.CSSProperties = {
  ...COSMOS,
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
  color: '#C9A86C',
}

// ─── Proof strip data ─────────────────────────────────────────────────────────

const stats = [
  { value: '< 60s',   label: 'Lead Response Time' },
  { value: '24/7',    label: 'Always On' },
  { value: '3× More', label: 'Conversations Per Agent' },
  { value: '80%',     label: 'Ops Cost Reduction' },
]

// ─── Sample call transcript ───────────────────────────────────────────────────

type Speaker = 'agent' | 'lead'

interface Turn {
  id: number
  speaker: Speaker
  text: string
  delay: number  // ms from previous message
}

const TRANSCRIPT: Turn[] = [
  { id:  1, speaker: 'agent', text: 'Hi, this is Priya calling from RealCX. Am I speaking with Rahul?', delay: 0 },
  { id:  2, speaker: 'lead',  text: 'Yes, this is Rahul speaking.',                                     delay: 0 },
  { id:  3, speaker: 'agent', text: 'Hi Rahul! You recently enquired about a 3BHK apartment in Pune. Is this a good time to talk?', delay: 0 },
  { id:  4, speaker: 'lead',  text: 'Yes, go ahead.',                                                   delay: 0 },
  { id:  5, speaker: 'agent', text: 'Are you buying for self-use or as an investment?',                 delay: 0 },
  { id:  6, speaker: 'lead',  text: 'Self-use. It\'s for my family.',                                   delay: 0 },
  { id:  7, speaker: 'agent', text: 'Got it. And roughly what\'s your budget range?',                   delay: 0 },
  { id:  8, speaker: 'lead',  text: 'Somewhere between 80 and 90 lakhs.',                               delay: 0 },
  { id:  9, speaker: 'agent', text: 'Perfect. We have two projects that match: Skyview Phase 2 and Emerald Heights. Both have ready possession. Can I book a site visit for you this weekend?', delay: 0 },
  { id: 10, speaker: 'lead',  text: 'Saturday works for me.',                                           delay: 0 },
  { id: 11, speaker: 'agent', text: 'Done! Site visit confirmed for Saturday at 11 AM. You\'ll receive a confirmation SMS shortly. Anything else I can help with?', delay: 0 },
  { id: 12, speaker: 'lead',  text: 'No, that\'s all. Thanks.',                                         delay: 0 },
  { id: 13, speaker: 'agent', text: 'Thank you, Rahul. Our team will be there to receive you. Have a great day!', delay: 0 },
]

// One audio segment per agent turn (indices 0,2,4,6,8,10,12 in TRANSCRIPT)
const AUDIO_SEGMENTS = [
  '/audio/Priya audio 1 hero.mp3',
  '/audio/Priya audio 2 hero.mp3',
  '/audio/Priya audio 3 hero.mp3',
  '/audio/Priya audio 4 hero.mp3',
  '/audio/Priya audio 5 hero.mp3',
  '/audio/Priya audio 6 hero.mp3',
  '/audio/Priya audio 7 hero.mp3',
]

// Gap (ms) between audio ending and the lead's reply bubble appearing
const GAP_AFTER_AGENT = 480
// Gap (ms) between lead's reply appearing and next agent audio starting
const GAP_AFTER_LEAD  = 700

// ─── Motion variants ──────────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.10 } },
}

const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

// ─── Transcript panel ─────────────────────────────────────────────────────────

function TranscriptPanel({ onPlay, onReset, playing, done, visibleCount }:{
  onPlay: () => void
  onReset: () => void
  playing: boolean
  done: boolean
  visibleCount: number
}) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [visibleCount])

  const visibleTurns = TRANSCRIPT.slice(0, visibleCount)

  return (
    <div
      style={{
        width: '380px',
        height: '380px',       /* fixed — panel never grows */
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid rgba(26, 39, 68, 0.12)',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      {/* Panel header */}
      <div
        style={{
          padding: '14px 18px',
          borderBottom: '1px solid rgba(26, 39, 68, 0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: 'rgba(26, 39, 68, 0.04)',
        }}
      >
        <div
          style={{
            width: '32px', height: '32px',
            borderRadius: '50%',
            backgroundColor: '#1A2744',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Phone size={14} style={{ color: '#FFFFFF' }} />
        </div>
        <div>
          <div style={{ ...COSMOS, fontSize: '13px', fontWeight: 600, color: '#1A2744', lineHeight: 1 }}>
            RealCX Voice Agent
          </div>
          <div style={{ ...COSMOS, fontSize: '11px', fontWeight: 400, color: '#7A8AA6', marginTop: '2px' }}>
            Appointment Booking · Hindi / English
          </div>
        </div>
        {/* Live indicator */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span
            style={{
              width: '7px', height: '7px', borderRadius: '50%',
              backgroundColor: playing ? '#2D5A3D' : '#7A8AA6',
              animation: playing ? 'pulse 1.4s infinite' : 'none',
              display: 'block',
            }}
          />
          <span style={{ ...COSMOS, fontSize: '10px', fontWeight: 600, color: playing ? '#2D5A3D' : '#7A8AA6', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {done ? 'Ended' : playing ? 'Live' : 'Ready'}
          </span>
        </div>
      </div>

      {/* Messages — fixed height, ~2-3 bubbles visible, rest scrolls */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          scrollBehavior: 'smooth',
        }}
      >
        {visibleCount === 0 && (
          <div style={{ ...COSMOS, fontSize: '13px', color: '#7A8AA6', textAlign: 'center', marginTop: '48px' }}>
            Press play to hear a sample lead call
          </div>
        )}

        {visibleTurns.map((turn, i) => (
          <motion.div
            key={turn.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: turn.speaker === 'lead' ? 'flex-end' : 'flex-start',
            }}
          >
            <div
              style={{
                ...COSMOS,
                fontSize: '13px',
                fontWeight: 400,
                lineHeight: 1.5,
                color: '#1A2744',
                backgroundColor: turn.speaker === 'agent'
                  ? 'rgba(26, 39, 68, 0.08)'
                  : 'rgba(26, 39, 68, 0.14)',
                borderRadius: turn.speaker === 'agent' ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
                padding: '9px 13px',
                maxWidth: '88%',
              }}
            >
              {turn.text}
            </div>
            <span style={{ ...COSMOS, fontSize: '10px', color: '#7A8AA6', marginTop: '3px', fontWeight: 400 }}>
              {turn.speaker === 'agent' ? 'Priya · AI Agent' : 'Rahul · Lead'}
            </span>
          </motion.div>
        ))}

        {/* Typing indicator */}
        {playing && visibleCount < TRANSCRIPT.length && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', paddingLeft: '4px' }}>
            {[0, 1, 2].map(i => (
              <span
                key={i}
                style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  backgroundColor: '#7A8AA6',
                  display: 'block',
                  animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer / play button */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid rgba(26, 39, 68, 0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <button
          onClick={onPlay}
          disabled={playing || done}
          style={{
            ...COSMOS,
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px 16px',
            borderRadius: '12px',
            border: 'none',
            backgroundColor: done ? 'rgba(26,39,68,0.06)' : '#1A2744',
            color: done ? '#7A8AA6' : '#FFFFFF',
            fontSize: '13px',
            fontWeight: 600,
            cursor: playing || done ? 'default' : 'pointer',
            transition: 'opacity 0.15s',
            opacity: playing ? 0.6 : 1,
          }}
        >
          {playing
            ? <><MicIcon size={13} /> Speaking...</>
            : done
            ? 'Call Complete'
            : <><PlayCircle size={13} /> Play Sample Call</>
          }
        </button>
        {done && (
          <button
            onClick={onReset}
            style={{
              ...COSMOS,
              padding: '10px 12px',
              borderRadius: '12px',
              border: '1px solid rgba(26,39,68,0.12)',
              backgroundColor: 'transparent',
              color: '#1A2744',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Replay
          </button>
        )}
      </div>
    </div>
  )
}

// ─── Main hero component ──────────────────────────────────────────────────────

export function GlowyWavesHero() {
  const canvasRef      = useRef<HTMLCanvasElement | null>(null)
  const mouseRef       = useRef<Point>({ x: 0, y: 0 })
  const targetMouseRef = useRef<Point>({ x: 0, y: 0 })
  const timeoutsRef    = useRef<ReturnType<typeof setTimeout>[]>([])
  const audioRef       = useRef<HTMLAudioElement | null>(null)

  const [visibleCount, setVisibleCount] = useState(0)
  const [playing, setPlaying]           = useState(false)
  const [done, setDone]                 = useState(false)

  // Canvas animation (unchanged)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resizeCanvas = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    const recenterMouse = () => {
      const c = { x: canvas.width / 2, y: canvas.height / 2 }
      mouseRef.current = { ...c }; targetMouseRef.current = { ...c }
    }
    const handleResize     = () => { resizeCanvas(); recenterMouse() }
    const handleMouseMove  = (e: MouseEvent) => { targetMouseRef.current = { x: e.clientX, y: e.clientY } }
    const handleMouseLeave = () => recenterMouse()

    resizeCanvas(); recenterMouse()
    window.addEventListener('resize', handleResize)

    if (prefersReducedMotion) {
      return () => window.removeEventListener('resize', handleResize)
    }

    const mouseInfluence  = 60
    const influenceRadius = 320
    const smoothing       = 0.1

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    const drawWave = (wave: WaveConfig) => {
      ctx.save(); ctx.beginPath()
      for (let x = 0; x <= canvas.width; x += 4) {
        const dx = x - mouseRef.current.x
        const dy = canvas.height / 2 - mouseRef.current.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const influence = Math.max(0, 1 - distance / influenceRadius)
        const mouseEffect = influence * mouseInfluence * Math.sin(time * 0.001 + x * 0.01 + wave.offset)
        const y = canvas.height / 2
          + Math.sin(x * wave.frequency + time * 0.002 + wave.offset) * wave.amplitude
          + Math.sin(x * wave.frequency * 0.4 + time * 0.003) * (wave.amplitude * 0.45)
          + mouseEffect
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.lineWidth = 2.5; ctx.strokeStyle = wave.color
      ctx.globalAlpha = wave.opacity; ctx.shadowBlur = 0
      ctx.stroke(); ctx.restore()
    }

    const animate = () => {
      time += 1
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * smoothing
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * smoothing
      const bg = ctx.createLinearGradient(0, 0, 0, canvas.height)
      bg.addColorStop(0, WAVE_BG_TOP); bg.addColorStop(1, WAVE_BG_BOTTOM)
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = 1; WAVE_PALETTE.forEach(drawWave)
      animationId = window.requestAnimationFrame(animate)
    }

    animationId = window.requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animationId)
    }
  }, [])

  // Cleanup audio + timeouts on unmount
  useEffect(() => () => {
    timeoutsRef.current.forEach(clearTimeout)
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null }
  }, [])

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.onended = null
      audioRef.current = null
    }
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
    setPlaying(false)
    setDone(false)
    setVisibleCount(0)
  }

  const handlePlay = () => {
    if (playing || done) return
    setPlaying(true)

    // Recursive: plays agent turn at transcriptIdx, using audioSegments[audioIdx]
    const playTurn = (transcriptIdx: number, audioIdx: number) => {
      setVisibleCount(transcriptIdx + 1)

      const audio = new Audio(AUDIO_SEGMENTS[audioIdx])
      audioRef.current = audio
      audio.play().catch(() => {})

      audio.onended = () => {
        audioRef.current = null
        const leadIdx = transcriptIdx + 1

        if (leadIdx >= TRANSCRIPT.length) {
          setPlaying(false); setDone(true); return
        }

        // Show lead reply after a natural pause
        const t1 = setTimeout(() => {
          setVisibleCount(leadIdx + 1)

          const nextAgentIdx = leadIdx + 1
          if (nextAgentIdx >= TRANSCRIPT.length) {
            setPlaying(false); setDone(true); return
          }

          // Start next agent turn after lead's reply settles
          const t2 = setTimeout(() => playTurn(nextAgentIdx, audioIdx + 1), GAP_AFTER_LEAD)
          timeoutsRef.current.push(t2)
        }, GAP_AFTER_AGENT)
        timeoutsRef.current.push(t1)
      }
    }

    playTurn(0, 0)
  }

  return (
    <section
      aria-label="Hero"
      style={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingTop: '7rem',
        paddingBottom: '4rem',
      }}
    >
      {/* Canvas wave — full background */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Two-column layout */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 'var(--max-w)',
          marginInline: 'auto',
          paddingInline: 'var(--section-px)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'center',
        }}
      >
        {/* ── Left: text content ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ maxWidth: '38rem' }}
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} style={{ marginBottom: '2rem' }}>
            <span style={LABEL}>AI Sales Agent for Real Estate</span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            variants={itemVariants}
            style={{
              ...COSMOS,
              fontWeight: 400,
              color: '#1A2744',
              lineHeight: 0.90,
              letterSpacing: '-0.05em',
              fontSize: 'clamp(2.5rem, 5vw, 68px)',
              marginBottom: '1.75rem',
            }}
          >
            Never Miss a Lead.{' '}
            <span style={{ color: '#C9A86C' }}>Ever Again.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            style={{
              ...COSMOS,
              color: '#374766',
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: 1.6,
              letterSpacing: '-0.01em',
              marginBottom: '2.25rem',
            }}
          >
            RealCX.ai deploys AI voice agents that call, qualify, and capture
            every inbound and outbound lead, automatically. Full conversations
            in Hindi, English, and regional languages. Real data in your CRM.
            Zero human lag.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}
          >
            <Link
              href="/demo"
              style={{
                ...COSMOS,
                display: 'inline-flex', alignItems: 'center',
                backgroundColor: '#1A2744', color: '#FFFFFF',
                fontSize: '15px', fontWeight: 600,
                padding: '12px 24px', borderRadius: '9999px',
                transition: 'opacity 0.25s cubic-bezier(0.25,1,0.5,1), transform 0.25s cubic-bezier(0.25,1,0.5,1)',
                letterSpacing: '-0.01em',
              }}
              onMouseEnter={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '0.82'; a.style.transform = 'scale(0.97)' }}
              onMouseLeave={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.opacity = '1'; a.style.transform = 'scale(1)' }}
            >
              Book a Demo
            </Link>

            <button
              onClick={handlePlay}
              style={{
                ...COSMOS,
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                backgroundColor: 'transparent', color: '#1A2744',
                fontSize: '15px', fontWeight: 600,
                padding: '12px 22px', borderRadius: '9999px',
                border: '1px solid rgba(26, 39, 68, 0.18)',
                cursor: playing || done ? 'default' : 'pointer',
                transition: 'border-color 0.3s cubic-bezier(0.32,0.72,0,1)',
                opacity: playing || done ? 0.6 : 1,
                letterSpacing: '-0.01em',
              }}
              onMouseEnter={(e) => { if (!playing && !done) (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(26,39,68,0.40)' }}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(26,39,68,0.18)')}
            >
              <PlayCircle size={15} />
              {playing ? 'Playing…' : done ? 'Call Played' : 'Hear a Sample Call'}
            </button>
          </motion.div>

          {/* Microcopy */}
          <motion.p
            variants={itemVariants}
            style={{ ...COSMOS, color: '#7A8AA6', fontSize: '1rem', fontWeight: 400 }}
          >
            No complex setup. Upload your data and start.
          </motion.p>
        </motion.div>

        {/* ── Right: transcript panel ── */}
        <div className="hidden lg:flex" style={{ justifyContent: 'center', alignItems: 'center' }}>
          <TranscriptPanel
            onPlay={handlePlay}
            onReset={handleReset}
            playing={playing}
            done={done}
            visibleCount={visibleCount}
          />
        </div>
      </div>
    </section>
  )
}
