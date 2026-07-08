'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { getCalTriggerProps } from '@/lib/cal-config'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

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

export default function FooterCTASection() {
  return (
    <section id="contact" style={{ position: 'relative', overflow: 'hidden', minHeight: '68vh', display: 'flex', flexDirection: 'column' }}>

      {/* Background image */}
      <Image
        src="/Footer.png"
        alt=""
        aria-hidden="true"
        fill
        loading="lazy"
        sizes="100vw"
        style={{ objectFit: 'cover', objectPosition: 'center 18%', zIndex: 0 }}
      />

      {/* Layered dark overlays for text legibility */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to bottom, rgba(0,13,16,0.46) 0%, rgba(0,13,16,0.6) 45%, rgba(0,13,16,0.88) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse 80% 80% at 25% 15%, transparent 30%, rgba(0,13,16,0.45) 100%)',
      }} />

      {/* Top content: headline + subheading (left) / trust list (right) */}
      <div style={{
        position: 'relative', zIndex: 2, flex: 1,
        padding: 'clamp(32px, 5vw, 64px) 2rem',
      }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 40,
      }}>

        <div style={{ maxWidth: 860 }}>
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: 'rgba(213,211,212,0.88)', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}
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
                fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
                margin: 0,
              }}
            >
              <span style={{ whiteSpace: 'nowrap' }}>A 24/7 AI Sales Team</span><br />That Delivers More, for Less
            </motion.h2>
          </div>

          {/* Trust list */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16, flexShrink: 0 }}
          >
            {FOOTER_TRUST_BADGES.map(badge => (
              <div key={badge.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {badge.label}
                </span>
                {badge.icon}
              </div>
            ))}
          </motion.div>

        </div>
      </div>

        {/* Bottom CTA: phone (left) / action buttons (right) — directly on the image */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.25, 1, 0.5, 1] }}
          style={{
            position: 'relative', zIndex: 2,
            padding: 'clamp(24px, 4vw, 40px) 2rem clamp(40px, 6vw, 64px)',
          }}
        >
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24,
        }}>
          <div>
            <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#8e8e95', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 10px' }}>
              Or call us directly
            </p>
            <a
              href="tel:+918106355111"
              style={{
                fontFamily: F,
                fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
                fontWeight: 700,
                color: '#bc7155',
                textDecoration: 'none',
                letterSpacing: '-0.025em',
                display: 'flex', alignItems: 'center', gap: 12,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.72' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" fill="#bc7155"/>
              </svg>
              +91 81063 55111
            </a>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              {...getCalTriggerProps('footer_cta')}
              style={{
                fontFamily: F, fontSize: 17, fontWeight: 700,
                backgroundColor: '#ffffff', color: '#000d10',
                padding: '15px 30px', borderRadius: 1000,
                textDecoration: 'none',
                border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 9,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.85' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}
            >
              Book a Demo
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="#000d10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>

            <a
              href="https://wa.me/918106355111"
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
          </div>
        </div>
        </motion.div>

    </section>
  )
}
