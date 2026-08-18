'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

export default function ScaleSection() {
  const [leads, setLeads] = useState(300)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  // Comparison derived from enquiry volume
  const humanAnswered   = Math.min(leads, 5 * 3)             // 5 reps × 3 calls/hour
  const aiAnswered      = leads
  const humanQualified  = Math.round(humanAnswered * 0.30)
  const aiQualified     = Math.round(aiAnswered * 0.35)
  const humanVisits     = Math.round(humanQualified * 0.55)
  const aiVisits        = Math.round(aiQualified * 0.62)

  return (
    <section id="scale" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div ref={ref} style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Left copy + Right comparison side by side */}
        <div className="rr-roi-cols" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 72, alignItems: 'center' }}>

          {/* Left — copy */}
          <div>
            <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
              Built for Scale
            </p>
            <h2 style={{ fontFamily: F, fontSize: 'clamp(2.2rem, 4vw, 3.25rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 24px' }}>
              Answer Everyone.
              <span style={{ display: 'block', color: '#bc7155', marginTop: 8 }}>Instantly.</span>
            </h2>
            <p style={{ fontFamily: F, fontSize: 20, color: '#8e8e95', lineHeight: 1.61, margin: 0 }}>
              On a launch day, your project can receive hundreds of enquiries within the same hour. Your sales team handles a handful. realcx.ai starts a conversation with every single one, instantly, in their language, without a queue.
            </p>
          </div>

          {/* Right — comparison */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
            style={{ padding: '0 0 0 48px' }}
          >
            {/* Slider */}
            <div style={{ marginBottom: 48, paddingBottom: 40, borderBottom: '1px solid rgba(0,13,16,0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 }}>
                <div>
                  <p style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 6px' }}>
                    Monthly Enquiries
                  </p>
                  <p style={{ fontFamily: F, fontSize: 'clamp(2.4rem, 4vw, 3.5rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.04em', lineHeight: 1, margin: 0, fontVariantNumeric: 'tabular-nums' }}>
                    {leads.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 4, transform: 'translateY(-50%)', borderRadius: 2, pointerEvents: 'none', background: `linear-gradient(90deg, #bc7155 ${((leads - 50) / 1950) * 100}%, rgba(0,13,16,0.08) ${((leads - 50) / 1950) * 100}%)` }} />
                <input type="range" min={50} max={2000} step={50} value={leads} onChange={e => setLeads(Number(e.target.value))} aria-label="Monthly enquiries" className="rr-slider" style={{ position: 'relative', zIndex: 1, background: 'transparent' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <span style={{ fontFamily: F, fontSize: 12, color: 'rgba(0,13,16,0.3)' }}>50</span>
                <span style={{ fontFamily: F, fontSize: 12, color: 'rgba(0,13,16,0.3)' }}>2,000</span>
              </div>
            </div>

            {/* Comparison — header row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 0, marginBottom: 4 }}>
              <div />
              <p style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: 'rgba(0,13,16,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 16px', textAlign: 'right' }}>Sales Team</p>
              <p style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#bc7155', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 16px', textAlign: 'right' }}>realcx.ai</p>
            </div>

            {/* Comparison rows */}
            {[
              { label: 'Enquiries answered', human: humanAnswered.toLocaleString('en-IN'), ai: aiAnswered.toLocaleString('en-IN') },
              { label: 'Qualified buyers',   human: humanQualified.toLocaleString('en-IN'), ai: aiQualified.toLocaleString('en-IN') },
              { label: 'Site visits booked', human: humanVisits.toLocaleString('en-IN'),    ai: aiVisits.toLocaleString('en-IN') },
              { label: 'Avg. response time', human: '2–4 hours',                            ai: '< 60 sec' },
            ].map((row, i) => (
              <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 0, padding: '20px 0', borderTop: '1px solid rgba(0,13,16,0.07)' }}>
                <p style={{ fontFamily: F, fontSize: 15, fontWeight: 500, color: 'rgba(0,13,16,0.5)', margin: 0, alignSelf: 'center' }}>{row.label}</p>
                <p style={{ fontFamily: F, fontSize: 17, fontWeight: 600, color: 'rgba(0,13,16,0.2)', margin: 0, textAlign: 'right', fontVariantNumeric: 'tabular-nums', alignSelf: 'center' }}>{row.human}</p>
                <p style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#000d10', margin: 0, textAlign: 'right', fontVariantNumeric: 'tabular-nums', alignSelf: 'center' }}>{row.ai}</p>
              </div>
            ))}

            <div style={{ marginTop: 48 }}>
              <a
                href="#pricing"
                style={{ fontFamily: F, fontSize: 17, fontWeight: 700, backgroundColor: '#bc7155', color: '#ffffff', padding: '15px 32px', borderRadius: 1000, textDecoration: 'none', display: 'inline-block', transition: 'opacity 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
              >
                Get Your Custom Proposal
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
