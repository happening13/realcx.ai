'use client'

import React, { useRef, useEffect } from 'react'
import Image from 'next/image'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

// ── Beat data ──────────────────────────────────────────────────────────────────

const BEATS = [
  {
    step:     '01',
    time:     '11:51 PM',
    headline: 'Lead flood.',
    body:     '100 enquiries arrive together. Your sales team is offline. Every single one needs an immediate response.',
    img:      '/Image 1.png',
  },
  {
    step:     '02',
    time:     '11:51:47 PM',
    headline: 'AI instantly starts conversations.',
    body:     'realcx.ai calls every lead within 60 seconds. Warm, human-sounding, in their language, at the same time.',
    img:      '/Image 4.png',
  },
  {
    step:     '03',
    time:     '11:55 PM',
    headline: 'Qualified buyers become site visits.',
    body:     'Budget confirmed. Location matched. Calendar booked. Your team wakes up to a full pipeline.',
    img:      '/Image 5.png',
  },
]

const N = BEATS.length

// ── UI overlay cards ───────────────────────────────────────────────────────────

const LEAD_FLOOD_NAMES = ['Rahul S.','Priya K.','Amit V.','Sneha R.','Vikram D.','Meera P.','Arjun T.','Kavita N.','Ravi M.','Deepa L.','Suresh B.','Anita J.','Kiran C.','Lakshmi G.','Mohan H.','Sunita I.','Rajan F.','Pooja E.','Anil D.','Usha C.']

function OverlayLeadFlood() {
  return (
    <div style={{
      background: 'rgba(4,12,16,0.88)', backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      border: '1px solid rgba(255,255,255,0.09)', borderRadius: 16,
      padding: '20px 22px', width: 300,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.88)', margin: 0 }}>Incoming Enquiries</p>
          <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.3)', margin: '2px 0 0' }}>11:51 PM · Project Launch</p>
        </div>
        <div style={{ background: 'rgba(188,113,85,0.12)', border: '1px solid rgba(188,113,85,0.25)', borderRadius: 99, padding: '3px 10px' }}>
          <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: '#bc7155' }}>100</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {LEAD_FLOOD_NAMES.slice(0,8).map((name, i) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 0', borderBottom: i < 7 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: 'rgba(188,113,85,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontFamily: F, fontSize: 8, fontWeight: 700, color: '#bc7155' }}>{name[0]}</span>
              </div>
              <span style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>{name}</span>
            </div>
            <span style={{ fontFamily: F, fontSize: 9, color: 'rgba(255,255,255,0.25)', whiteSpace: 'nowrap' }}>just now</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10, padding: '7px 10px', background: 'rgba(188,113,85,0.06)', border: '1px solid rgba(188,113,85,0.15)', borderRadius: 8, textAlign: 'center' }}>
        <span style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>+92 more enquiries</span>
      </div>
    </div>
  )
}

function OverlayLeadReceived() {
  return (
    <div style={{
      background: 'rgba(4,12,16,0.82)', backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      border: '1px solid rgba(255,255,255,0.09)', borderRadius: 16,
      padding: '24px 26px', maxWidth: 320,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', backgroundColor: '#22C55E', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>
        </div>
        <div>
          <p style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.9)', margin: 0 }}>New Lead · WhatsApp</p>
          <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.35)', margin: '2px 0 0' }}>11:51 PM · just now</p>
        </div>
        <div style={{ marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E', flexShrink: 0 }} />
      </div>
      {[['Name','Rahul Sharma'],['Project','Skyline Residences'],['Budget','₹1.2 Cr']].map(([k,v]) => (
        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          <span style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{k}</span>
          <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>{v}</span>
        </div>
      ))}
      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.22)', borderRadius: 99, padding: '4px 11px' }}>
          <div style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#22C55E' }} />
          <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: '#22C55E', letterSpacing: '0.04em' }}>New Lead</span>
        </div>
      </div>
    </div>
  )
}

function OverlayAICalling() {
  const bars = [14,22,10,30,18,38,26,18,34,22,12,28,16,36,24,14,32,20,10,26]
  return (
    <div style={{
      background: 'rgba(4,12,16,0.82)', backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      border: '1px solid rgba(255,255,255,0.09)', borderRadius: 16,
      padding: '24px 26px', maxWidth: 320,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#bc7155,#d4896a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>
          </div>
          <div>
            <p style={{ fontFamily: F, fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.9)', margin: 0 }}>Calling Rahul Sharma</p>
            <p style={{ fontFamily: F, fontSize: 10, color: '#bc7155', margin: '2px 0 0', letterSpacing: '0.03em' }}>English Selected</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155', animation: 'story-wave 1.2s ease-in-out infinite' }} />
          <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: '#bc7155', letterSpacing: '0.06em' }}>LIVE</span>
        </div>
      </div>
      {/* Waveform */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 2.5, height: 44, margin: '0 0 20px', overflow: 'hidden' }}>
        {bars.map((h, idx) => (
          <div key={idx} className="story-wave-bar" style={{ width: 3, height: h, borderRadius: 2, backgroundColor: '#bc7155', opacity: 0.6 + (idx % 3) * 0.13, animationDelay: `${idx * 0.052}s` }} />
        ))}
      </div>
      {/* Conversation snippet */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ maxWidth: '80%', background: '#bc7155', borderRadius: '10px 10px 2px 10px', padding: '8px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 11, color: '#fff', lineHeight: 1.5, margin: 0 }}>Are you buying for self-use or investment?</p>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <div style={{ maxWidth: '78%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '2px 10px 10px 10px', padding: '8px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5, margin: 0 }}>Self-use, 3BHK</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function OverlayQualified() {
  const fields = [
    { label: 'Name',     value: 'Rahul Sharma'      },
    { label: 'Budget',   value: '₹1.5 Crore'        },
    { label: 'Location', value: 'Whitefield'         },
    { label: 'Timeline', value: 'Ready to move in'   },
    { label: 'Type',     value: '3BHK · Self-use'    },
  ]
  return (
    <div style={{
      background: 'rgba(4,12,16,0.82)', backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      border: '1px solid rgba(255,255,255,0.09)', borderRadius: 16,
      padding: '24px 26px', maxWidth: 320,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 4px' }}>CRM Record</p>
          <p style={{ fontFamily: F, fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.88)', margin: 0, letterSpacing: '-0.01em' }}>Skyline Residences</p>
        </div>
        <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.22)', borderRadius: 99, padding: '4px 11px' }}>
          <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: '#22C55E', letterSpacing: '0.04em' }}>SYNCED</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {fields.map(({ label, value }, i) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: i < fields.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
            <span style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{label}</span>
            <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.78)' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function OverlaySiteVisit() {
  return (
    <div style={{
      background: 'rgba(4,12,16,0.82)', backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      border: '1px solid rgba(255,255,255,0.09)', borderRadius: 16,
      padding: '24px 26px', maxWidth: 320,
    }}>
      <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 18px' }}>Site Visit Confirmed</p>
      <div style={{ background: 'rgba(188,113,85,0.08)', border: '1px solid rgba(188,113,85,0.18)', borderRadius: 12, padding: '18px', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ background: '#bc7155', borderRadius: 8, padding: '8px 13px', textAlign: 'center', flexShrink: 0 }}>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.08em', margin: '0 0 3px' }}>SAT</p>
            <p style={{ fontFamily: F, fontSize: 24, fontWeight: 700, color: '#fff', lineHeight: 1, margin: 0 }}>14</p>
          </div>
          <div>
            <p style={{ fontFamily: F, fontSize: 20, fontWeight: 700, color: '#bc7155', letterSpacing: '-0.02em', lineHeight: 1, margin: '0 0 4px' }}>11:00 AM</p>
            <p style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.78)', margin: '0 0 2px' }}>Nexus Niva</p>
            <p style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.38)', margin: 0 }}>Gachibowli, Hyderabad</p>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.16)', borderRadius: 8, padding: '10px 13px' }}>
        <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#22C55E', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>
        </div>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#22C55E', margin: '0 0 1px' }}>Confirmation sent via WhatsApp</p>
          <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.3)', margin: 0 }}>Rahul Sharma · 11:55 PM</p>
        </div>
      </div>
    </div>
  )
}

function DoubleTick() {
  return (
    <svg width="16" height="9" viewBox="0 0 16 9" fill="none" style={{ flexShrink: 0 }}>
      <path d="M1 4.5l2.5 2.5 4-4.5"   stroke="#53bdeb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5.5 4.5l2.5 2.5 4-4.5" stroke="#53bdeb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function OverlayWhatsApp() {
  return (
    <div style={{ borderRadius: 18, overflow: 'hidden', width: 300, boxShadow: '0 24px 64px rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.06)' }}>

      {/* Header */}
      <div style={{ background: '#1f2c34', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#bc7155,#d4896a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.88)', margin: 0, letterSpacing: '-0.01em' }}>realcx.ai</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#22C55E' }} />
            <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: '#22C55E' }}>Online</span>
          </div>
        </div>
      </div>

      {/* Chat body */}
      <div style={{ background: '#0d1a20', padding: '10px 10px 14px', display: 'flex', flexDirection: 'column', gap: 5 }}>

        {/* Message 1 — Confirmation */}
        <div data-wapp-msg style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: '#005c4b', borderRadius: '10px 10px 2px 10px', padding: '8px 10px 6px', maxWidth: '88%' }}>
            <p style={{ fontFamily: F, fontSize: 11.5, color: 'rgba(255,255,255,0.9)', lineHeight: 1.52, margin: '0 0 4px', whiteSpace: 'pre-line' }}>{'✓ Site visit confirmed!\nSat, Dec 14 · 11:00 AM\nSkyline Residences, Gachibowli'}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
              <span style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>11:56 PM</span>
              <DoubleTick />
            </div>
          </div>
        </div>

        {/* Message 2 — Location pin */}
        <div data-wapp-msg style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: '#005c4b', borderRadius: '10px 10px 2px 10px', overflow: 'hidden', maxWidth: '88%' }}>
            <div style={{ background: '#162833', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(34,197,94,0.14)', border: '1.5px solid rgba(34,197,94,0.38)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="#22C55E"/></svg>
              </div>
            </div>
            <div style={{ padding: '7px 10px 6px' }}>
              <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.88)', margin: '0 0 2px' }}>Skyline Residences</p>
              <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.38)', margin: '0 0 4px' }}>Gachibowli, Hyderabad</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                <span style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>11:56 PM</span>
                <DoubleTick />
              </div>
            </div>
          </div>
        </div>

        {/* Message 3 — Calendar invite */}
        <div data-wapp-msg style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: '#005c4b', borderRadius: '10px 10px 2px 10px', padding: '8px 10px 6px', maxWidth: '88%', display: 'flex', alignItems: 'flex-start', gap: 9 }}>
            <div style={{ width: 30, height: 30, borderRadius: 7, background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="rgba(255,255,255,0.65)"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.88)', margin: '0 0 2px' }}>Calendar Invite</p>
              <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.45)', margin: '0 0 5px' }}>Site Visit · Skyline Residences</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                <span style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>11:57 PM</span>
                <DoubleTick />
              </div>
            </div>
          </div>
        </div>

        {/* Message 4 — Reminder */}
        <div data-wapp-msg style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: '#005c4b', borderRadius: '10px 10px 2px 10px', padding: '8px 10px 6px', maxWidth: '88%' }}>
            <p style={{ fontFamily: F, fontSize: 11.5, color: 'rgba(255,255,255,0.9)', lineHeight: 1.52, margin: '0 0 4px' }}>{'⏰ Reminder set for tomorrow, 9 PM.\nSee you Saturday!'}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
              <span style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>11:57 PM</span>
              <DoubleTick />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

const OVERLAYS = [OverlayLeadFlood, OverlayAICalling, OverlaySiteVisit]

// ── Qualification signals — data for the persistent panel ─────────────────────

const QUAL_SIGNALS = [
  { label: 'Buyer Intent',  sub: 'Property Purchase',  threshold: 0.06 },
  { label: 'Budget',        sub: '₹1.5 Crore',         threshold: 0.80 },
  { label: 'Location',      sub: 'Whitefield',          threshold: 1.20 },
  { label: 'Site Visit',    sub: 'Sat, 11 AM · Booked', threshold: 1.70 },
]

// Score at each beat boundary: 12 → 67 → 92
const SCORE_STOPS = [12, 67, 92]

// ─── StorySection ─────────────────────────────────────────────────────────────

export function StorySection() {
  const outerRef    = useRef<HTMLDivElement>(null)
  const stickyRef   = useRef<HTMLDivElement>(null)
  const barRef      = useRef<HTMLDivElement>(null)
  const textRefs    = useRef<(HTMLDivElement | null)[]>([])
  const imgRefs     = useRef<(HTMLDivElement | null)[]>([])
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([])
  const dotsRef      = useRef<(HTMLDivElement | null)[]>([])
  const qualPanelRef = useRef<HTMLDivElement>(null)
  const scoreNumRef  = useRef<HTMLSpanElement>(null)
  const scoreBarRef  = useRef<HTMLDivElement>(null)
  const signalRefs   = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    let ctx: { revert: () => void } | null = null
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger)

        ctx = gsap.context(() => {
          const texts    = textRefs.current.filter((x): x is HTMLDivElement => x !== null)
          const imgs     = imgRefs.current.filter((x): x is HTMLDivElement => x !== null)
          const overlays = overlayRefs.current.filter((x): x is HTMLDivElement => x !== null)
          const dots     = dotsRef.current.filter((x): x is HTMLDivElement => x !== null)

          // Initial hidden states — opacity-only when the OS asks for reduced motion,
          // no zoom/parallax offsets to animate away from
          gsap.set(texts.slice(1),    { opacity: 0, y: reduceMotion ? 0 : 20 })
          gsap.set(imgs.slice(1),     { opacity: 0, scale: reduceMotion ? 1 : 1.04 })
          gsap.set(overlays.slice(1), { opacity: 0, y: reduceMotion ? 0 : 16 })
          // First image: barely zoomed, settles slowly (skipped under reduced motion)
          gsap.set(imgs[0], { scale: reduceMotion ? 1 : 1.04 })

          const tl = gsap.timeline()

          // Slow Ken Burns settle on first image — a real zoom, so skip it entirely for reduced motion
          if (!reduceMotion) {
            tl.to(imgs[0], { scale: 1, duration: 1.4, ease: 'power1.inOut' }, 0)
          }

          for (let i = 0; i < N - 1; i++) {
            // Text out — completes at i+0.50. Text in starts at i+0.52 (no overlap)
            tl.to(texts[i],       { opacity: 0, y: reduceMotion ? 0 : -10, duration: 0.28, ease: 'power2.in'  }, i + 0.22)
            tl.fromTo(texts[i+1], { opacity: 0, y: reduceMotion ? 0 : 14 },
                                  { opacity: 1, y: 0,   duration: 0.30, ease: 'power2.out' }, i + 0.52)

            // Images can overlap slightly — both fading simultaneously is fine
            tl.to(imgs[i],       { opacity: 0, scale: reduceMotion ? 1 : 1.01, duration: 0.34, ease: 'power2.in'  }, i + 0.24)
            tl.fromTo(imgs[i+1], { opacity: 0, scale: reduceMotion ? 1 : 1.02 },
                                  { opacity: 1, scale: 1,    duration: 0.40, ease: 'power2.out' }, i + 0.34)

            // Overlays: out then in, clean gap
            tl.to(overlays[i],       { opacity: 0, y: reduceMotion ? 0 : -6,  duration: 0.22, ease: 'power2.in'  }, i + 0.26)
            tl.fromTo(overlays[i+1], { opacity: 0, y: reduceMotion ? 0 : 10 },
                                      { opacity: 1, y: 0,  duration: 0.28, ease: 'power2.out' }, i + 0.60)
          }

          // WhatsApp messages — scrub-driven stagger within beat 5
          const wappMsgs = Array.from(
            stickyRef.current?.querySelectorAll('[data-wapp-msg]') ?? []
          ) as HTMLElement[]
          if (wappMsgs.length) {
            gsap.set(wappMsgs, { opacity: 0, y: reduceMotion ? 0 : 7 })
            wappMsgs.forEach((msg, mi) => {
              tl.fromTo(msg,
                { opacity: 0, y: reduceMotion ? 0 : 7 },
                { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' },
                (N - 1) - 0.28 + mi * 0.10
              )
            })
          }

          // Qualification panel — fades in on section entry, persists throughout
          if (qualPanelRef.current) gsap.set(qualPanelRef.current, { opacity: 0, y: reduceMotion ? 0 : 10 })
          tl.to(qualPanelRef.current, { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }, 0.08)

          // Progress bar
          tl.fromTo(barRef.current,
            { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: N - 1 }, 0)

          ScrollTrigger.create({
            trigger:    outerRef.current,
            start:      'top top',
            end:        'bottom bottom',
            pin:        stickyRef.current,
            pinSpacing: false,
            scrub:      0.9,
            animation:  tl,
            onUpdate(self) {
              const idx = Math.min(Math.floor(self.progress * N), N - 1)
              dots.forEach((dot, di) => {
                dot.style.backgroundColor = di === idx ? '#bc7155' : 'rgba(255,255,255,0.22)'
                dot.style.width           = di === idx ? '20px' : '6px'
              })

              // Interpolate score across 4 beat boundaries
              const raw = self.progress * (N - 1)
              const bi  = Math.floor(Math.min(raw, N - 2))
              const bf  = raw - bi
              const score = Math.round(SCORE_STOPS[bi] + (SCORE_STOPS[bi + 1] - SCORE_STOPS[bi]) * Math.min(1, bf))

              if (scoreNumRef.current) scoreNumRef.current.textContent = String(score)
              if (scoreBarRef.current) scoreBarRef.current.style.width = `${Math.round(score / 92 * 100)}%`

              // Reveal signals as raw progress crosses each threshold
              signalRefs.current.forEach((el, i) => {
                if (!el) return
                const appeared = raw >= QUAL_SIGNALS[i].threshold
                el.style.opacity   = appeared ? '1' : '0.15'
                el.style.transform = appeared ? 'translateX(0)' : 'translateX(-8px)'
              })
            },
          })
        }, outerRef)
      }
    )

    return () => { ctx?.revert() }
  }, [])

  return (
    <div ref={outerRef} style={{ height: `${N * 100}vh` }}>
      <div
        ref={stickyRef}
        style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}
      >
        {/* ── Full-bleed images ── */}
        {BEATS.map((beat, i) => (
          <div
            key={beat.step}
            ref={el => { imgRefs.current[i] = el }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Image
              src={beat.img}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        ))}

        {/* Left-weighted gradient keeps text readable */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
          background: 'linear-gradient(100deg, rgba(0,13,16,0.92) 0%, rgba(0,13,16,0.80) 40%, rgba(0,13,16,0.28) 62%, rgba(0,13,16,0.04) 100%)',
        }} />
        {/* Edge vignette */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 110% 90% at 50% 50%, transparent 30%, rgba(0,0,0,0.45) 100%)',
        }} />

        {/* Progress rail */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'rgba(255,255,255,0.06)', zIndex: 10 }}>
          <div ref={barRef} style={{ position: 'absolute', inset: 0, background: '#bc7155', transformOrigin: 'left', transform: 'scaleX(0)' }} />
        </div>

        {/* Eyebrow */}
        <p style={{ position: 'absolute', top: 36, left: 52, zIndex: 10, fontFamily: F, fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.16em', textTransform: 'uppercase', margin: 0 }}>
          A Lead. In Real Time.
        </p>

        {/* ── Content grid ── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 5,
          display: 'flex', alignItems: 'center',
        }}>
          <div className="rr-story-beat rr-story-wrap" style={{ maxWidth: 1100, width: '100%', margin: '0 auto', padding: '0 52px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>

            {/* Left — qualification panel above text, in flow so they never overlap */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

              {/* Qualification panel */}
              <div ref={qualPanelRef} className="rr-story-ambient" style={{ opacity: 0, flexShrink: 0 }}>
                <div style={{
                  background: 'rgba(2,8,11,0.76)', backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14,
                  padding: '16px 18px', width: 224,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.34)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Lead Score</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#22C55E' }} />
                      <span style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#22C55E', letterSpacing: '0.06em' }}>LIVE</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginBottom: 8 }}>
                    <span ref={scoreNumRef} style={{ fontFamily: F, fontSize: 40, fontWeight: 700, color: '#bc7155', letterSpacing: '-0.04em', lineHeight: 1 }}>12</span>
                    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.24)' }}>/100</span>
                  </div>
                  <div style={{ height: 2, background: 'rgba(255,255,255,0.07)', borderRadius: 1, marginBottom: 16, overflow: 'hidden' }}>
                    <div ref={scoreBarRef} style={{ height: '100%', width: '13%', background: 'linear-gradient(90deg,#bc7155,#d4896a)', borderRadius: 1, transition: 'width 0.08s linear' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {QUAL_SIGNALS.map((sig, i) => (
                      <div
                        key={sig.label}
                        ref={el => { signalRefs.current[i] = el }}
                        style={{ display: 'flex', alignItems: 'center', gap: 9, opacity: 0.15, transform: 'translateX(-8px)', transition: 'opacity 0.45s ease, transform 0.45s ease' }}
                      >
                        <div style={{ width: 15, height: 15, borderRadius: '50%', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <svg width="7" height="7" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-5" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                        <div>
                          <p style={{ fontFamily: F, fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.72)', margin: 0, lineHeight: 1 }}>{sig.label}</p>
                          <p style={{ fontFamily: F, fontSize: 9, color: 'rgba(255,255,255,0.28)', margin: '2px 0 0', lineHeight: 1 }}>{sig.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stacked text panels */}
              <div style={{ position: 'relative' }}>
                {BEATS.map((beat, i) => (
                  <div
                    key={beat.step}
                    ref={el => { textRefs.current[i] = el }}
                    style={{ position: i === 0 ? 'relative' : 'absolute', top: 0, left: 0, right: 0 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                      <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: '#bc7155', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{beat.step}</span>
                      <span style={{ width: 28, height: 1, background: 'rgba(188,113,85,0.45)', flexShrink: 0 }} />
                      <span style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.06em' }}>{beat.time}</span>
                    </div>
                    <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem,3.2vw,2.875rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.03em', lineHeight: 1.06, margin: '0 0 20px' }}>
                      {beat.headline}
                    </h2>
                    <p style={{ fontFamily: F, fontSize: 17, color: 'rgba(255,255,255,0.5)', lineHeight: 1.61, margin: 0, maxWidth: 400 }}>
                      {beat.body}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* Right — stacked overlay cards */}
            <div className="rr-story-visual" style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end' }}>
              {BEATS.map((beat, i) => {
                const Overlay = OVERLAYS[i]
                return (
                  <div
                    key={beat.step}
                    ref={el => { overlayRefs.current[i] = el }}
                    style={{ position: i === 0 ? 'relative' : 'absolute', top: 0, right: 0 }}
                  >
                    <Overlay />
                  </div>
                )
              })}
            </div>

          </div>
        </div>

        {/* Step dots */}
        <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 6, zIndex: 10 }}>
          {BEATS.map((_, i) => (
            <div key={i} ref={el => { dotsRef.current[i] = el }} style={{ height: 6, width: i === 0 ? 20 : 6, borderRadius: 3, backgroundColor: i === 0 ? '#bc7155' : 'rgba(255,255,255,0.22)', transition: 'width 0.35s ease, background-color 0.35s ease' }} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── PunchlineScrub — word-by-word GSAP scroll reveal ─────────────────────────

const LINE_A = ['Let', 'realcx.ai', 'handle', 'the', 'calling.']
const LINE_B = ['Your', 'team', 'can', 'handle', 'the', 'closing.']
const ALL_WORDS = [...LINE_A, ...LINE_B]

export function PunchlineScrub() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordsRef   = useRef<(HTMLSpanElement | null)[]>([])
  const ctaRef     = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    let ctx: { revert: () => void } | null = null

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        const words = wordsRef.current.filter((w): w is HTMLSpanElement => w !== null)

        gsap.fromTo(
          words,
          { opacity: 0.08 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start:   'top 75%',
              end:     'top 22%',
              scrub:   0.7,
            },
          }
        )

        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 14 },
          {
            opacity: 1, y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger:     sectionRef.current,
              start:       'top 30%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }, sectionRef)
    })

    return () => { ctx?.revert() }
  }, [])

  let wordIdx = 0

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 48 }}>

        <h2 style={{
          fontFamily: F,
          fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          lineHeight: 1.06,
          margin: 0,
          flex: 1,
        }}>
          {[LINE_A, LINE_B].map((line, li) => (
            <span key={li} style={{ display: 'block' }}>
              {line.map((word) => {
                const idx = wordIdx++
                return (
                  <span
                    key={idx}
                    ref={el => { wordsRef.current[idx] = el }}
                    style={{
                      display: 'inline-block',
                      marginRight: '0.26em',
                      color: word === 'realcx.ai' ? '#bc7155' : '#000d10',
                      opacity: 0.08,
                    }}
                  >
                    {word}
                  </span>
                )
              })}
            </span>
          ))}
        </h2>

        <a
          ref={ctaRef}
          href="/demo"
          style={{
            fontFamily: F, fontSize: 17, fontWeight: 700,
            color: '#ffffff', backgroundColor: '#000d10',
            padding: '14px 26px', borderRadius: 1000,
            textDecoration: 'none', display: 'inline-block',
            whiteSpace: 'nowrap', flexShrink: 0,
            opacity: 0,
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.82' }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
        >
          Book a Demo
        </a>
      </div>
    </section>
  )
}
