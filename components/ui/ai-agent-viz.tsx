'use client'

import React, { useRef, useEffect } from 'react'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

const NODES = [
  { label: 'Buyer Intent',  sub: 'Property Purchase' },
  { label: 'Budget',        sub: '₹1.5 Crore'        },
  { label: 'Location',      sub: 'Whitefield'         },
  { label: 'Timeline',      sub: 'Ready to move in'   },
  { label: 'Lead Score',    sub: '92 / 100'           },
  { label: 'Site Visit',    sub: 'Saturday, 11 AM'    },
]

const V_PAD = 0.1

function yFrac(i: number) {
  return V_PAD + (i / (NODES.length - 1)) * (1 - 2 * V_PAD)
}

function lerpRGB(a: number[], b: number[], t: number) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}
const RGB_INACTIVE = [142, 142, 149]
const RGB_COPPER   = [188, 113,  85]

export function AIAgentViz({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>
}) {
  const wrapRef     = useRef<HTMLDivElement>(null)
  const canvasRef   = useRef<HTMLCanvasElement>(null)
  const progressRef = useRef(0)

  // Scroll driver
  useEffect(() => {
    if (typeof window === 'undefined') return
    const section = sectionRef.current
    if (!section) return

    const update = () => {
      const rect = section.getBoundingClientRect()
      const vh   = window.innerHeight
      const raw  = 1 - (rect.top - vh * 0.05) / (vh * 0.65)
      progressRef.current = Math.max(0, Math.min(1, raw)) * (NODES.length - 1)
    }

    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [sectionRef])

  // Canvas scene
  useEffect(() => {
    if (typeof window === 'undefined') return
    const canvas = canvasRef.current
    const wrap   = wrapRef.current
    if (!canvas || !wrap) return

    const dpr = Math.min(window.devicePixelRatio, 2)
    const ctx = canvas.getContext('2d')!

    const activation = new Array(NODES.length).fill(0)
    const glowPhase  = NODES.map((_, i) => i * 1.05)

    const N_PART = 6
    const SPEED  = 0.18
    const phases = Array.from({ length: N_PART }, (_, i) => i / N_PART)

    let rafId = 0
    let alive = true

    const tick = (ms: number) => {
      if (!alive) return
      rafId = requestAnimationFrame(tick)

      // Re-read dimensions every frame so canvas always matches the container
      const W = wrap.offsetWidth
      const H = wrap.offsetHeight
      if (!W || !H) return

      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width        = W * dpr
        canvas.height       = H * dpr
        canvas.style.width  = `${W}px`
        canvas.style.height = `${H}px`
        ctx.scale(dpr, dpr)
      }

      const positions = NODES.map((_, i) => ({ x: W / 2, y: H * yFrac(i) }))

      const t        = ms * 0.001
      const unlocked = progressRef.current

      ctx.clearRect(0, 0, W, H)

      for (let i = 0; i < NODES.length; i++) {
        const target  = i <= unlocked ? 1 : 0
        activation[i] += (target - activation[i]) * 0.04
      }

      // Rails
      for (let i = 0; i < NODES.length - 1; i++) {
        const a   = positions[i]
        const b   = positions[i + 1]
        const seg = Math.min(activation[i], activation[i + 1])
        const [r, g, bv] = lerpRGB(RGB_INACTIVE, RGB_COPPER, seg)
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = `rgba(${r},${g},${bv},${0.3 + seg * 0.5})`
        ctx.lineWidth   = 1.5
        ctx.stroke()
      }

      // Nodes
      for (let i = 0; i < NODES.length; i++) {
        const { x, y } = positions[i]
        const a = activation[i]
        const [r, g, bv] = lerpRGB(RGB_INACTIVE, RGB_COPPER, a)

        if (a > 0.05) {
          const pulse       = 0.5 + 0.5 * Math.sin(t * 0.85 + glowPhase[i])
          const glowOpacity = a * (0.07 + pulse * 0.07)
          const grd = ctx.createRadialGradient(x, y, 0, x, y, 24)
          grd.addColorStop(0, `rgba(188,113,85,${glowOpacity})`)
          grd.addColorStop(1, 'rgba(188,113,85,0)')
          ctx.fillStyle = grd
          ctx.beginPath()
          ctx.arc(x, y, 24, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(x, y, 11, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${r},${g},${bv},${0.45 + a * 0.55})`
        ctx.lineWidth   = 1.5
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(x, y, 3.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${bv},${0.45 + a * 0.55})`
        ctx.fill()
      }

      // Particles
      for (let p = 0; p < N_PART; p++) {
        const raw  = (t * SPEED + phases[p] * (NODES.length - 1)) % (NODES.length - 1)
        const seg  = Math.floor(raw)
        const frac = raw - seg

        if (raw > unlocked) continue

        const a  = positions[seg]
        const b  = positions[Math.min(seg + 1, NODES.length - 1)]
        const px = a.x + (b.x - a.x) * frac
        const py = a.y + (b.y - a.y) * frac

        const pgrd = ctx.createRadialGradient(px, py, 0, px, py, 9)
        pgrd.addColorStop(0, 'rgba(188,113,85,0.25)')
        pgrd.addColorStop(1, 'rgba(188,113,85,0)')
        ctx.fillStyle = pgrd
        ctx.beginPath()
        ctx.arc(px, py, 9, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(px, py, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(188,113,85,0.9)'
        ctx.fill()
      }
    }

    requestAnimationFrame(tick)
    return () => { alive = false; cancelAnimationFrame(rafId) }
  }, [])

  return (
    <div
      ref={wrapRef}
      style={{ position: 'relative', width: '100%', height: '100%', minHeight: 480, overflow: 'hidden' }}
    >
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />

      <div style={{ position: 'absolute', top: 20, left: 0, right: 0, textAlign: 'center', pointerEvents: 'none' }}>
        <p style={{ fontFamily: F, fontSize: 10, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: 0 }}>
          Conversation Signals
        </p>
      </div>

      <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, textAlign: 'center', pointerEvents: 'none' }}>
        <p style={{ fontFamily: F, fontSize: 10, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: 0 }}>
          Qualified Opportunity
        </p>
      </div>

      {NODES.map((node, i) => {
        const yPct    = yFrac(i) * 100
        const onRight = i % 2 === 0
        return (
          <div
            key={node.label}
            style={{
              position: 'absolute',
              top: `${yPct}%`,
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              ...(onRight
                ? { left: 'calc(50% + 32px)' }
                : { right: 'calc(50% + 32px)', textAlign: 'right' }
              ),
            }}
          >
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 400, color: '#8e8e95', margin: 0, letterSpacing: '0.2px', textTransform: 'uppercase', lineHeight: 1 }}>
              {node.label}
            </p>
            <p style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#000d10', margin: '3px 0 0', lineHeight: 1.2, letterSpacing: '-0.01em' }}>
              {node.sub}
            </p>
          </div>
        )
      })}
    </div>
  )
}
