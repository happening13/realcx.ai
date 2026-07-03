'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

const HIW_STEPS = [
  {
    title: 'Set up your AI agent',
    nav: 'Agent setup',
    description: 'Pick a name. Pick a voice. Set the rules. Done in minutes, not days.',
    activeNav: 6,
  },
  {
    title: 'Lead arrives',
    nav: 'Lead arrives',
    description: 'Buyer fills the form. Priya is already queued to call. No one has to lift a finger.',
    activeNav: 1,
  },
  {
    title: 'AI calls in 60 seconds',
    nav: 'AI calls',
    description: "60 seconds. That's the window. No hold music, no scripts, no missed moments.",
    activeNav: 2,
  },
  {
    title: 'Lead is qualified',
    nav: 'Qualification',
    description: 'Budget. Timeline. Decision-maker. All pulled from the conversation, no forms, no surveys.',
    activeNav: 1,
  },
  {
    title: 'CRM is auto-updated',
    nav: 'CRM sync',
    description: 'Full call transcript, lead score, and key data, in your CRM before your team even sees the name.',
    activeNav: 4,
  },
  {
    title: 'Site visit booked',
    nav: 'Visit booked',
    description: 'Hot lead? Site visit booked. WhatsApp confirmation sent. Your agent just walks in prepared.',
    activeNav: 3,
  },
]

const SIDEBAR_NAV = [
  { label: 'Dashboard',    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg> },
  { label: 'Lead Queue',   icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
  { label: 'Active Calls', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.35 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.29 6.29l.86-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> },
  { label: 'Calendar',     icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
  { label: 'CRM Sync',     icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg> },
  { label: 'Analytics',    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> },
  { label: 'Settings',     icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> },
]

function DashboardScreen({ step }: { step: number }) {
  const screens = [
    /* Step 0 — Agent Setup */
    <div key="setup" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      <div style={{ padding: '11px 18px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 10, color: '#7A8AA6', margin: '0 0 1px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Agent Configuration</p>
          <h3 style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#1A2744', margin: 0 }}>Set up your AI voice agent</h3>
        </div>
        <div style={{ backgroundColor: '#1A2744', color: '#bc7155', fontFamily: F, fontSize: 10, fontWeight: 700, padding: '5px 14px', borderRadius: 6, cursor: 'pointer' }}>
          Save &amp; Activate →
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 8px' }}>Identity</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 3 }}>Agent name</label>
                <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.12)', borderRadius: 5, padding: '5px 9px', fontFamily: F, fontSize: 11, color: '#1A2744', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  Priya <span style={{ color: '#bc7155', fontSize: 9 }}>✎</span>
                </div>
              </div>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 3 }}>Gender</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['Female', 'Male'].map((g, gi) => (
                    <div key={g} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', borderRadius: 4, backgroundColor: gi === 0 ? 'rgba(26,39,68,0.06)' : 'transparent', border: `1px solid ${gi === 0 ? '#1A2744' : 'rgba(26,39,68,0.12)'}` }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', border: `1.5px solid ${gi === 0 ? '#1A2744' : '#C0C8D8'}`, backgroundColor: gi === 0 ? '#1A2744' : 'transparent', flexShrink: 0 }} />
                      <span style={{ fontFamily: F, fontSize: 10, color: gi === 0 ? '#1A2744' : '#7A8AA6' }}>{g}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 3 }}>Languages</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {['Hindi', 'English', 'Telugu', '+4'].map((l, li) => (
                    <span key={l} style={{ fontFamily: F, fontSize: 9, padding: '2px 7px', borderRadius: 99, backgroundColor: li < 3 ? 'rgba(201,168,108,0.12)' : 'rgba(26,39,68,0.06)', color: li < 3 ? '#A07840' : '#7A8AA6', border: `1px solid ${li < 3 ? 'rgba(201,168,108,0.3)' : 'rgba(26,39,68,0.1)'}` }}>{l}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 8px' }}>Voice &amp; Speech</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <div>
                <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', display: 'block', marginBottom: 4 }}>Select voice</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[{ name: 'Priya, Warm', active: true }, { name: 'Anika, Crisp', active: false }, { name: 'Meera, Calm', active: false }].map(v => (
                    <div key={v.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 8px', borderRadius: 5, backgroundColor: v.active ? 'rgba(26,39,68,0.06)' : 'transparent', border: `1px solid ${v.active ? '#1A2744' : 'rgba(26,39,68,0.08)'}` }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: v.active ? '#1A2744' : 'rgba(26,39,68,0.2)' }} />
                        <span style={{ fontFamily: F, fontSize: 10, color: v.active ? '#1A2744' : '#7A8AA6' }}>{v.name}</span>
                      </div>
                      <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: 'rgba(26,39,68,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="7" height="7" viewBox="0 0 10 10" fill="#374766"><polygon points="3,1 9,5 3,9"/></svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <label style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6' }}>Speaking speed</label>
                  <span style={{ fontFamily: F, fontSize: 9, color: '#1A2744', fontWeight: 600 }}>1.0×</span>
                </div>
                <div style={{ height: 4, backgroundColor: 'rgba(26,39,68,0.08)', borderRadius: 2, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '50%', backgroundColor: '#1A2744', borderRadius: 2 }} />
                  <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 8, height: 8, borderRadius: '50%', backgroundColor: '#1A2744', border: '1.5px solid #fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
          <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 7px' }}>Agent Instructions</p>
          <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.10)', borderRadius: 5, padding: '7px 10px', minHeight: 44 }}>
            <p style={{ fontFamily: F, fontSize: 10, color: '#374766', lineHeight: 1.55, margin: 0 }}>
              You are Priya, a friendly voice agent for <strong style={{ color: '#1A2744' }}>Skyview Developers</strong>. Your goal is to qualify leads and book site visits. Ask about budget, timeline, and purpose. Always speak in the buyer&apos;s preferred language. Do not discuss pricing unless asked.
            </p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 8px' }}>Post-call Actions</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { label: 'Schedule site visit', on: true },
                { label: 'Send WhatsApp confirmation', on: true },
                { label: 'Update CRM record', on: true },
                { label: 'Email call summary', on: true },
                { label: 'Schedule follow-up if unqualified', on: false },
              ].map(a => (
                <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div style={{ width: 13, height: 13, borderRadius: 3, backgroundColor: a.on ? '#1A2744' : 'transparent', border: `1.5px solid ${a.on ? '#1A2744' : 'rgba(26,39,68,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {a.on && <svg width="7" height="7" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l2 2 3-3" stroke="#bc7155" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  <span style={{ fontFamily: F, fontSize: 10, color: a.on ? '#1A2744' : '#7A8AA6' }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px' }}>
              <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 7px' }}>Knowledge Base</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {['Skyview_Brochure.pdf', 'Pricing_2024.pdf', 'FAQ_Doc.pdf'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 7px', backgroundColor: '#F6F7FA', borderRadius: 4 }}>
                    <svg width="10" height="11" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#7A8AA6" strokeWidth="1.5"/><polyline points="14 2 14 8 20 8" stroke="#7A8AA6" strokeWidth="1.5"/></svg>
                    <span style={{ fontFamily: F, fontSize: 9, color: '#374766', flex: 1 }}>{f}</span>
                    <svg width="8" height="8" viewBox="0 0 10 10" fill="none"><line x1="1" y1="1" x2="9" y2="9" stroke="#C0C8D8" strokeWidth="1.3" strokeLinecap="round"/><line x1="9" y1="1" x2="1" y2="9" stroke="#C0C8D8" strokeWidth="1.3" strokeLinecap="round"/></svg>
                  </div>
                ))}
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                  <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(26,39,68,0.07)' }} />
                  <span style={{ fontFamily: F, fontSize: 9, color: '#bc7155', cursor: 'pointer' }}>+ Upload file</span>
                </div>
              </div>
            </div>
            <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px', flex: 1 }}>
              <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 7px' }}>Working Hours</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', gap: 3 }}>
                  {['M','T','W','T','F','S','S'].map((d, di) => (
                    <div key={di} style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: di < 6 ? '#1A2744' : 'rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: F, fontSize: 8, fontWeight: 700, color: di < 6 ? '#bc7155' : '#C0C8D8' }}>{d}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.1)', borderRadius: 4, padding: '3px 7px', fontFamily: F, fontSize: 9, color: '#1A2744' }}>09:00 AM</div>
                  <span style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6' }}>to</span>
                  <div style={{ backgroundColor: '#F6F7FA', border: '1px solid rgba(26,39,68,0.1)', borderRadius: 4, padding: '3px 7px', fontFamily: F, fontSize: 9, color: '#1A2744' }}>09:00 PM</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[{ label: 'Call immediately on lead', on: true }, { label: 'Schedule for next window', on: false }].map(opt => (
                    <div key={opt.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', border: `1.5px solid ${opt.on ? '#1A2744' : '#C0C8D8'}`, backgroundColor: opt.on ? '#1A2744' : 'transparent' }} />
                      <span style={{ fontFamily: F, fontSize: 9, color: opt.on ? '#1A2744' : '#7A8AA6' }}>{opt.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ border: '1px solid rgba(26,39,68,0.10)', borderRadius: 8, padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 2px' }}>Email Summaries</p>
            <p style={{ fontFamily: F, fontSize: 10, color: '#374766', margin: 0 }}>After every call: send full summary, transcript, and lead score to <span style={{ color: '#1A2744', fontWeight: 600 }}>team@skyviewdev.com</span></p>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: F, fontSize: 9, color: '#374766' }}>After every call</span>
            <div style={{ width: 28, height: 15, backgroundColor: '#1A2744', borderRadius: 99, position: 'relative' }}>
              <div style={{ position: 'absolute', right: 2, top: 2, width: 11, height: 11, borderRadius: '50%', backgroundColor: '#bc7155' }} />
            </div>
          </div>
        </div>
      </div>
    </div>,

    /* Step 1 — Lead Queue */
    <div key="0" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lead Queue</p>
          <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Live Incoming Leads</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <motion.div animate={{ opacity: [1,0.3,1] }} transition={{ repeat: Infinity, duration: 1.4 }} style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E' }} />
          <span style={{ fontFamily: F, fontSize: 11, fontWeight: 600, color: '#22C55E' }}>LIVE</span>
        </div>
      </div>
      <div style={{ padding: '0 20px', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(26,39,68,0.07)' }}>
              {['Name', 'Phone', 'Interest', 'Source', 'Status'].map(h => (
                <th key={h} style={{ fontFamily: F, fontSize: 10, fontWeight: 600, color: '#7A8AA6', textAlign: 'left', padding: '8px 8px 8px 0', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { name: 'Rahul Mehta', phone: '+91 98765 43210', interest: '3BHK · Pune', source: 'Housing.com', status: 'Calling in 0:37', hot: true },
              { name: 'Anjali Sharma', phone: '+91 87654 32109', interest: '2BHK · Bengaluru', source: 'IVR', status: 'Queued', hot: false },
              { name: 'Vikram Rao', phone: '+91 76543 21098', interest: '4BHK · Mumbai', source: 'Facebook Ad', status: 'Queued', hot: false },
              { name: 'Pooja Nair', phone: '+91 65432 10987', interest: 'Plot · Hyderabad', source: 'Portal', status: 'Queued', hot: false },
            ].map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid rgba(26,39,68,0.05)', backgroundColor: row.hot ? 'rgba(201,168,108,0.06)' : 'transparent' }}>
                <td style={{ fontFamily: F, fontSize: 12, fontWeight: row.hot ? 600 : 400, color: '#1A2744', padding: '9px 8px 9px 0' }}>{row.name}</td>
                <td style={{ fontFamily: F, fontSize: 11, color: '#374766', padding: '9px 8px 9px 0' }}>{row.phone}</td>
                <td style={{ fontFamily: F, fontSize: 11, color: '#374766', padding: '9px 8px 9px 0' }}>{row.interest}</td>
                <td style={{ fontFamily: F, fontSize: 11, color: '#374766', padding: '9px 8px 9px 0' }}>{row.source}</td>
                <td style={{ padding: '9px 0' }}>
                  <span style={{ fontFamily: F, fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 99, backgroundColor: row.hot ? 'rgba(201,168,108,0.15)' : 'rgba(26,39,68,0.06)', color: row.hot ? '#A07840' : '#7A8AA6' }}>{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>,

    /* Step 2 — Active Call */
    <div key="1" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Active Call</p>
          <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Rahul Mehta · +91 98765 43210</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#374766' }}>0:47</span>
          <div style={{ backgroundColor: '#FEE2E2', color: '#DC2626', fontFamily: F, fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 99, letterSpacing: '0.06em' }}>● LIVE</div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { role: 'AI', text: 'Hi, this is Priya calling from RealCX. Am I speaking with Rahul?' },
          { role: 'Lead', text: 'Yes, this is Rahul.' },
          { role: 'AI', text: 'Hi Rahul! You recently enquired about a 3BHK in Pune. Is this a good time to talk?' },
          { role: 'Lead', text: 'Yes, go ahead.' },
          { role: 'AI', text: 'Are you buying for self-use or as an investment?' },
          { role: 'Lead', text: "Self-use. It's for my family." },
          { role: 'AI', text: "Got it. And roughly what's your budget range?" },
        ].map((msg, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0, width: 22, height: 22, borderRadius: '50%', backgroundColor: msg.role === 'AI' ? '#1A2744' : '#E2E4EA', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
              <span style={{ fontSize: 9, color: msg.role === 'AI' ? '#bc7155' : '#374766', fontWeight: 700 }}>{msg.role === 'AI' ? 'AI' : 'R'}</span>
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontFamily: F, fontSize: 10, color: '#7A8AA6', display: 'block', marginBottom: 2 }}>{msg.role === 'AI' ? 'Priya · AI Agent' : 'Rahul · Lead'}</span>
              <p style={{ fontFamily: F, fontSize: 12, color: '#1A2744', lineHeight: 1.5, margin: 0 }}>{msg.text}</p>
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 4, paddingLeft: 30 }}>
          {[0,1,2].map(i => <motion.div key={i} animate={{ opacity: [1,0.3,1] }} transition={{ repeat: Infinity, duration: 1.2, delay: i*0.2 }} style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#bc7155' }} />)}
        </div>
      </div>
    </div>,

    /* Step 3 — Lead Qualification */
    <div key="2" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)' }}>
        <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lead Profile</p>
        <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Rahul Mehta, Qualification Summary</h3>
      </div>
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { label: 'Budget', value: '₹80–90 Lakhs', done: true },
          { label: 'Timeline', value: '3 months', done: true },
          { label: 'Purpose', value: 'Self-use (family)', done: true },
          { label: 'Decision Maker', value: 'Yes', done: true },
          { label: 'Project Interest', value: '3BHK · Skyview Phase 2, Pune', done: true },
          { label: 'Site Visit Ready', value: 'Saturday preferred', done: true },
        ].map(f => (
          <div key={f.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', backgroundColor: 'rgba(26,39,68,0.03)', borderRadius: 8 }}>
            <span style={{ fontFamily: F, fontSize: 12, color: '#374766' }}>{f.label}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: F, fontSize: 12, fontWeight: 600, color: '#1A2744' }}>{f.value}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6.5" fill="#22C55E" fillOpacity="0.15"/><path d="M4 7l2 2 4-4" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 8, padding: '12px 16px', backgroundColor: '#1A2744', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.55)', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lead Score</p>
            <p style={{ fontFamily: F, fontSize: 22, fontWeight: 400, color: '#FFFFFF', margin: 0, letterSpacing: '-0.03em' }}>87 <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>/ 100</span></p>
          </div>
          <span style={{ fontFamily: F, fontSize: 11, fontWeight: 700, backgroundColor: '#bc7155', color: '#FFFFFF', padding: '4px 12px', borderRadius: 99, letterSpacing: '0.06em' }}>HOT LEAD</span>
        </div>
      </div>
    </div>,

    /* Step 4 — CRM Sync */
    <div key="3" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>CRM Sync</p>
          <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Zoho CRM · Rahul Mehta</h3>
        </div>
        <span style={{ fontFamily: F, fontSize: 11, color: '#22C55E', fontWeight: 600 }}>● Synced just now</span>
      </div>
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 7 }}>
        {[
          'Contact record created',
          'Lead score: 87 populated',
          'Budget range: ₹80–90L saved',
          'Call recording attached (0:47)',
          'Full conversation transcript saved',
          'Tags: Hot Lead, Site Visit Ready',
          'Next action: Schedule site visit',
          'Assigned to: Suresh Kumar (Agent)',
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '1px solid rgba(26,39,68,0.05)' }}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="7" fill="#22C55E" fillOpacity="0.12"/><path d="M4.5 7.5l2 2 4-4" stroke="#22C55E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span style={{ fontFamily: F, fontSize: 12, color: '#374766' }}>{item}</span>
          </div>
        ))}
      </div>
    </div>,

    /* Step 5 — Site Visit Booked */
    <div key="4" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(26,39,68,0.08)' }}>
        <p style={{ fontFamily: F, fontSize: 11, color: '#7A8AA6', margin: '0 0 2px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Calendar · Site Visit</p>
        <h3 style={{ fontFamily: F, fontSize: 15, fontWeight: 600, color: '#1A2744', margin: 0 }}>Appointment Confirmed</h3>
      </div>
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', gap: 16 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ backgroundColor: '#1A2744', borderRadius: 12, padding: '16px 18px', color: '#fff' }}>
            <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.5)', margin: '0 0 8px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Site Visit Details</p>
            <p style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#FFFFFF', margin: '0 0 4px' }}>Rahul Mehta</p>
            <p style={{ fontFamily: F, fontSize: 12, color: '#bc7155', margin: '0 0 8px' }}>Skyview Phase 2, Pune</p>
            <p style={{ fontFamily: F, fontSize: 13, fontWeight: 600, color: '#FFFFFF', margin: '0 0 2px' }}>Saturday, 15 March · 11:00 AM</p>
            <p style={{ fontFamily: F, fontSize: 11, color: 'rgba(255,255,255,0.5)', margin: 0 }}>Agent: Suresh Kumar</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {['Agent calendar updated', 'WhatsApp sent to Rahul', 'SMS confirmation sent', 'CRM record marked: Site Visit Scheduled'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6.5" fill="#22C55E" fillOpacity="0.12"/><path d="M4 7l2 2 4-4" stroke="#22C55E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ fontFamily: F, fontSize: 12, color: '#374766' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ width: 140, flexShrink: 0 }}>
          <p style={{ fontFamily: F, fontSize: 10, color: '#7A8AA6', margin: '0 0 8px', letterSpacing: '0.04em' }}>WhatsApp preview</p>
          <div style={{ backgroundColor: '#DCF8C6', borderRadius: '10px 10px 0 10px', padding: '8px 10px' }}>
            <p style={{ fontFamily: F, fontSize: 10, color: '#1A2744', lineHeight: 1.5, margin: 0 }}>Hi Rahul! Your site visit at <strong>Skyview Phase 2</strong> is confirmed for <strong>Saturday, 11 AM</strong>. Our team will meet you at the entrance. 🏠</p>
            <p style={{ fontFamily: F, fontSize: 9, color: '#7A8AA6', margin: '4px 0 0', textAlign: 'right' }}>✓✓ 11:02 AM</p>
          </div>
        </div>
      </div>
    </div>,
  ]

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
        style={{ height: '100%' }}
      >
        {screens[step]}
      </motion.div>
    </AnimatePresence>
  )
}

export default function HowItWorksSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="how-it-works" style={{ backgroundColor: '#ffffff', padding: '120px 2rem' }}>
      <div className="rr-hiw-cols" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'center' }}>

        {/* Left — label, heading, step list */}
        <div>
          <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 20px' }}>
            How it works
          </p>
          <h2 style={{ fontFamily: F, fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', fontWeight: 700, color: '#000d10', letterSpacing: '-0.02em', lineHeight: 1.09, margin: '0 0 48px' }}>
            From first call to site visit in under five minutes.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {HIW_STEPS.map((step, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer',
                  padding: '20px 0',
                  borderTop: '1px solid rgba(0,13,16,0.08)',
                }}
              >
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: active === i ? '#bc7155' : '#8e8e95', flexShrink: 0, paddingTop: 2, transition: 'color 0.2s' }}>
                    0{i + 1}
                  </span>
                  <div>
                    <p style={{ fontFamily: F, fontSize: 17, fontWeight: active === i ? 700 : 400, color: active === i ? '#000d10' : '#8e8e95', margin: '0 0 6px', transition: 'all 0.2s', lineHeight: 1.3 }}>
                      {step.title}
                    </p>
                    {/* opacity + y only — no height animation, avoids layout thrash */}
                    <AnimatePresence initial={false}>
                      {active === i && (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
                          style={{ fontFamily: F, fontSize: 15, color: '#8e8e95', lineHeight: 1.65, margin: 0 }}
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </button>
            ))}
            <div style={{ borderTop: '1px solid rgba(0,13,16,0.08)' }} />
          </div>
        </div>

        {/* Right — laptop mockup */}
        <div style={{ position: 'relative', width: '100%' }}>
          <div style={{
            background: 'linear-gradient(180deg, #4A4A4C 0%, #3A3A3C 100%)',
            borderRadius: '16px 16px 4px 4px',
            padding: '10px 14px 0',
            boxShadow: '0 30px 80px rgba(0,0,0,0.22), 0 8px 24px rgba(0,0,0,0.14)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#2A2A2C', border: '1px solid rgba(255,255,255,0.08)' }} />
            </div>
            <div style={{ backgroundColor: '#F6F7FA', borderRadius: '6px 6px 0 0', overflow: 'hidden', aspectRatio: '16/9' }}>
              <div style={{ backgroundColor: '#ECEEF3', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(0,13,16,0.08)' }}>
                <div style={{ display: 'flex', gap: 5 }}>
                  {['#FF5F57','#FEBC2E','#28C840'].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: c }} />)}
                </div>
                <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: 5, padding: '3px 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" stroke="#8e8e95" strokeWidth="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#8e8e95" strokeWidth="2"/></svg>
                  <span style={{ fontFamily: 'monospace', fontSize: 9, color: '#8e8e95' }}>app.realcx.ai/dashboard</span>
                </div>
              </div>
              <div style={{ display: 'flex', height: 'calc(100% - 29px)' }}>
                <div style={{ width: 148, backgroundColor: '#000d10', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
                  <div style={{ padding: '12px 14px 10px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.03em' }}>realcx<span style={{ color: '#bc7155' }}>.ai</span></span>
                  </div>
                  <nav style={{ padding: '8px 0', display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
                    {SIDEBAR_NAV.map((item, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '6px 14px',
                        backgroundColor: i === HIW_STEPS[active].activeNav ? 'rgba(188,113,85,0.12)' : 'transparent',
                        borderLeft: i === HIW_STEPS[active].activeNav ? '2px solid #bc7155' : '2px solid transparent',
                        color: i === HIW_STEPS[active].activeNav ? '#bc7155' : 'rgba(255,255,255,0.4)',
                      }}>
                        <span style={{ color: 'inherit', display: 'flex' }}>{item.icon}</span>
                        <span style={{ fontFamily: F, fontSize: 11, color: 'inherit' }}>{item.label}</span>
                      </div>
                    ))}
                  </nav>
                  <div style={{ padding: '10px 14px', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: 'rgba(188,113,85,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontFamily: F, fontSize: 9, fontWeight: 700, color: '#bc7155' }}>SK</span>
                    </div>
                    <div>
                      <p style={{ fontFamily: F, fontSize: 10, color: 'rgba(255,255,255,0.75)', margin: 0, lineHeight: 1.2 }}>Suresh Kumar</p>
                      <p style={{ fontFamily: F, fontSize: 9, color: 'rgba(255,255,255,0.35)', margin: 0 }}>Admin</p>
                    </div>
                  </div>
                </div>
                <div style={{ flex: 1, backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
                  <DashboardScreen step={active} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ height: 5, background: 'linear-gradient(180deg, #2A2A2C, #3A3A3C)', borderRadius: '0 0 2px 2px' }} />
          <div style={{ background: 'linear-gradient(180deg, #3D3D3F 0%, #333335 100%)', borderRadius: '0 0 12px 12px', height: 28, position: 'relative', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
            <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 80, height: 10, backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 4 }} />
          </div>
          <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.12) 20%, rgba(0,0,0,0.12) 80%, transparent)', borderRadius: '0 0 50% 50%' }} />
        </div>

      </div>
    </section>
  )
}
