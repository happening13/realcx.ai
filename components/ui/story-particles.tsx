'use client'

import React, { useRef, useEffect } from 'react'

// Orthographic camera where world coords map to -1…+1 NDC.
// Node positions are therefore fractions of the viewport — aspect-ratio stable.

const NODES = [
  { x: -0.82, y:  0.04 }, // Lead
  { x: -0.26, y:  0.14 }, // AI
  { x:  0.30, y: -0.10 }, // Qualification
  { x:  0.80, y:  0.05 }, // Site Visit
]

// Bezier control-point pairs for each segment
const CTRL = [
  [{ x: -0.64, y: 0.30 }, { x: -0.46, y: 0.13 }], // Lead → AI
  [{ x:  0.00, y: 0.26 }, { x:  0.12, y: -0.22 }], // AI → Qual
  [{ x:  0.50, y: -0.26 }, { x:  0.66, y: 0.16 }], // Qual → Site Visit
]

// Resolve a cubic bezier at t ∈ [0,1]
function cubicBezier(
  p0x: number, p0y: number,
  p1x: number, p1y: number,
  p2x: number, p2y: number,
  p3x: number, p3y: number,
  t: number
): [number, number] {
  const mt = 1 - t
  const mt2 = mt * mt
  const t2 = t * t
  return [
    mt2 * mt * p0x + 3 * mt2 * t * p1x + 3 * mt * t2 * p2x + t2 * t * p3x,
    mt2 * mt * p0y + 3 * mt2 * t * p1y + 3 * mt * t2 * p2y + t2 * t * p3y,
  ]
}

const PATHS = NODES.slice(0, 3).map((n, i) => ({
  x0: n.x,         y0: n.y,
  x1: CTRL[i][0].x, y1: CTRL[i][0].y,
  x2: CTRL[i][1].x, y2: CTRL[i][1].y,
  x3: NODES[i + 1].x, y3: NODES[i + 1].y,
}))

const COUNT = 120

export function StoryParticles({
  outerRef,
}: {
  outerRef: React.RefObject<HTMLDivElement | null>
}) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mount = mountRef.current
    if (!mount) return

    let alive = true
    let cleanup: (() => void) | null = null

    import('three').then((THREE) => {
      if (!alive || !mount) return

      const W = mount.offsetWidth || window.innerWidth
      const H = mount.offsetHeight || window.innerHeight
      const dpr = Math.min(window.devicePixelRatio, 2)

      // Orthographic: world units = NDC (-1…1 x -1…1)
      const scene  = new THREE.Scene()
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
      camera.position.z = 1

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
      renderer.setSize(W, H)
      renderer.setPixelRatio(dpr)
      renderer.setClearColor(0x000000, 0)
      renderer.domElement.style.position = 'absolute'
      renderer.domElement.style.inset    = '0'
      mount.appendChild(renderer.domElement)

      const onResize = () => {
        const W = mount.offsetWidth
        const H = mount.offsetHeight
        renderer.setSize(W, H)
      }
      window.addEventListener('resize', onResize)

      // ── Particle data ───────────────────────────────────────────────────────
      type PData = { path: number; t: number; speed: number; size: number; tone: number }
      const pdata: PData[] = Array.from({ length: COUNT }, (_, i) => ({
        path:  i % 3,
        t:     Math.random(),
        speed: 0.045 + Math.random() * 0.07,
        size:  (1.8 + Math.random() * 1.8) * dpr,
        tone:  Math.random() > 0.72 ? 1 : 0, // 0 = copper, 1 = warm ash
      }))

      const posBuf  = new Float32Array(COUNT * 3)
      const opaBuf  = new Float32Array(COUNT)
      const sizeBuf = new Float32Array(COUNT)
      const toneBuf = new Float32Array(COUNT)

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(posBuf,  3))
      geo.setAttribute('aOpa',     new THREE.BufferAttribute(opaBuf,  1))
      geo.setAttribute('aSize',    new THREE.BufferAttribute(sizeBuf, 1))
      geo.setAttribute('aTone',    new THREE.BufferAttribute(toneBuf, 1))

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite:  false,
        vertexShader: `
          attribute float aOpa;
          attribute float aSize;
          attribute float aTone;
          varying float vOpa;
          varying float vTone;
          void main() {
            vOpa  = aOpa;
            vTone = aTone;
            gl_PointSize = aSize;
            gl_Position  = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying float vOpa;
          varying float vTone;
          void main() {
            float r = length(gl_PointCoord - 0.5) * 2.0;
            if (r > 1.0) discard;
            float a = (1.0 - r * r) * vOpa;
            // copper #bc7155 ↔ warm ash #9e9490
            vec3 copper = vec3(0.737, 0.443, 0.333);
            vec3 ash    = vec3(0.620, 0.580, 0.557);
            gl_FragColor = vec4(mix(copper, ash, vTone), a);
          }
        `,
      })

      scene.add(new THREE.Points(geo, mat))

      // ── Scroll progress ─────────────────────────────────────────────────────
      const scroll = { progress: 0 }
      const section = outerRef.current

      const onScroll = () => {
        if (!section) return
        const rect  = section.getBoundingClientRect()
        const total = section.offsetHeight - window.innerHeight
        scroll.progress = Math.max(0, Math.min(1, -rect.top / total))
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()

      // ── Animation loop ───────────────────────────────────────────────────────
      let lastT  = 0
      let rafId  = 0

      const frame = (t: number) => {
        if (!alive) return
        rafId = requestAnimationFrame(frame)
        const dt = Math.min((t - lastT) / 1000, 0.05)
        lastT = t

        const p = scroll.progress
        // Three path segments activate in sequence as story progresses
        const act = [
          Math.min(1, Math.max(0, p         / 0.32)),
          Math.min(1, Math.max(0, (p - 0.22) / 0.32)),
          Math.min(1, Math.max(0, (p - 0.50) / 0.32)),
        ]

        for (let i = 0; i < COUNT; i++) {
          const d = pdata[i]
          const activity = act[d.path]

          d.t = (d.t + d.speed * dt * (0.20 + activity * 0.80)) % 1

          const path = PATHS[d.path]
          const [px, py] = cubicBezier(
            path.x0, path.y0, path.x1, path.y1,
            path.x2, path.y2, path.x3, path.y3,
            d.t
          )

          posBuf[i * 3]     = px
          posBuf[i * 3 + 1] = py
          posBuf[i * 3 + 2] = 0

          // Fade in/out at path endpoints, scale by path activity
          const edgeFade = Math.sin(d.t * Math.PI)
          opaBuf[i]  = edgeFade * activity * 0.48
          sizeBuf[i] = d.size
          toneBuf[i] = d.tone
        }

        geo.attributes.position.needsUpdate = true
        geo.attributes.aOpa.needsUpdate     = true

        renderer.render(scene, camera)
      }

      rafId = requestAnimationFrame(frame)

      // ── Cleanup ──────────────────────────────────────────────────────────────
      cleanup = () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener('resize', onResize)
        window.removeEventListener('scroll', onScroll)
        geo.dispose()
        mat.dispose()
        renderer.dispose()
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
      }
    })

    return () => {
      alive = false
      cleanup?.()
    }
  }, [outerRef])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0,
        zIndex: 3,
        pointerEvents: 'none',
      }}
    />
  )
}
