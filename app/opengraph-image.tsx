import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'realcx.ai — AI Voice Agent for Real Estate'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#000d10',
          padding: '80px 96px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: 40, fontWeight: 700, color: '#ffffff', letterSpacing: -1 }}>
            realcx<span style={{ color: '#bc7155' }}>.ai</span>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontSize: 66,
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: -2,
              lineHeight: 1.1,
              maxWidth: 900,
            }}
          >
            AI Voice Agent for Real Estate
          </span>
          <span
            style={{
              marginTop: 28,
              fontSize: 28,
              fontWeight: 400,
              color: 'rgba(213,211,212,0.88)',
              maxWidth: 820,
            }}
          >
            Calls, qualifies, and books every lead in under 60 seconds.
          </span>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {['AI Sales Agent', 'Lead Qualification', 'Appointment Booking'].map((label) => (
            <div
              key={label}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.18)',
                color: 'rgba(255,255,255,0.75)',
                fontSize: 20,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
