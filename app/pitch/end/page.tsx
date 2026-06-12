'use client'

import { useRef } from 'react'

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'

function Soundwave() {
  const bars = [12, 20, 28, 20, 12]
  return (
    <svg width="50" height="28" viewBox="0 0 50 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 12}
          y={(28 - h) / 2}
          width={2}
          height={h}
          rx={1}
          fill="#C9A86C"
        />
      ))}
    </svg>
  )
}

function EndScreen() {
  return (
    <div style={{
      width: 1280, height: 720,
      backgroundColor: '#1A2744',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        {/* Soundwave */}
        <div style={{ marginBottom: 32 }}>
          <Soundwave />
        </div>

        {/* Wordmark */}
        <div style={{
          fontFamily: F,
          fontSize: 52,
          fontWeight: 400,
          letterSpacing: '-0.02em',
          lineHeight: 1,
        }}>
          <span style={{ color: '#FFFFFF' }}>RealCX</span>
          <span style={{ color: '#C9A86C' }}>.ai</span>
        </div>

        {/* Tagline */}
        <p style={{
          fontFamily: F,
          fontSize: 22,
          fontWeight: 400,
          color: '#FFFFFF',
          letterSpacing: '0.01em',
          margin: '20px 0 0',
        }}>
          Every Lead Answered.
        </p>

        {/* Sub-tagline */}
        <p style={{
          fontFamily: F,
          fontSize: 14,
          fontWeight: 400,
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '0.03em',
          margin: '12px 0 0',
        }}>
          Conversational AI for Modern Real Estate Sales
        </p>

        {/* URL */}
        <p style={{
          fontFamily: F,
          fontSize: 13,
          fontWeight: 600,
          color: '#C9A86C',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          margin: '24px 0 0',
        }}>
          realcx.ai
        </p>
      </div>
    </div>
  )
}

export default function EndPage() {
  const screenRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!screenRef.current) return
    const html2canvas = (await import('html2canvas')).default
    const canvas = await html2canvas(screenRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    })
    const link = document.createElement('a')
    link.download = 'end-frame.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#080d14',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2rem',
      padding: '2rem',
    }}>
      <div ref={screenRef} style={{ borderRadius: 8, overflow: 'hidden' }}>
        <EndScreen />
      </div>
      <button
        onClick={handleDownload}
        style={{
          fontFamily: F, fontSize: 13, fontWeight: 600,
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: '#1A2744', backgroundColor: '#C9A86C',
          border: 'none', borderRadius: 10,
          padding: '0.75rem 1.75rem', cursor: 'pointer',
        }}
      >
        Download PNG
      </button>
    </div>
  )
}
