"use client"

import { RotateCcw, Building2, Radio, Check, Calendar, Zap } from "lucide-react"

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif'

const card  = "rounded-2xl border overflow-hidden" as const
const dcard = "rounded-2xl overflow-hidden" as const

const TAG: React.CSSProperties = {
  fontFamily: F, fontSize: "10px", fontWeight: 600,
  letterSpacing: "0.12em", textTransform: "uppercase" as const,
  color: "#C9A86C", marginBottom: "0.5rem", display: "block",
}
const TITLE: React.CSSProperties = {
  fontFamily: F, fontSize: "1.0625rem", fontWeight: 600,
  color: "#1A2744", letterSpacing: "-0.02em", lineHeight: 1.3, marginBottom: "0.375rem",
}
const BODY: React.CSSProperties = {
  fontFamily: F, fontSize: "13px", color: "#7A8AA6", lineHeight: 1.65,
}

export function UseCasesFeatures() {
  return (
    <div className="grid grid-cols-6 gap-3">

      {/* ── Card 1 · dark stat · col-span-2 ── */}
      <div
        className={`col-span-6 lg:col-span-2 flex flex-col ${dcard}`}
        style={{ backgroundColor: "#1A2744", border: "1px solid rgba(26,39,68,0.09)" }}
      >
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="relative mb-4">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 220 90" fill="none">
              <ellipse cx="110" cy="45" rx="105" ry="40" stroke="rgba(201,168,108,0.18)" strokeWidth="1.5"/>
              <ellipse cx="110" cy="45" rx="76"  ry="28" stroke="rgba(201,168,108,0.10)" strokeWidth="1"/>
            </svg>
            <span style={{ fontFamily: F, fontSize: "3.25rem", fontWeight: 700, color: "#C9A86C", letterSpacing: "-0.04em", lineHeight: 1, position: "relative", display: "block", padding: "1rem 3rem" }}>
              &lt;60s
            </span>
          </div>
          <p style={{ fontFamily: F, fontSize: "1rem", fontWeight: 600, color: "#FFFFFF", marginBottom: "0.375rem" }}>Instant Response</p>
          <p style={{ fontFamily: F, fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: 1.6, maxWidth: "180px" }}>
            Every lead called before a competitor can respond
          </p>
        </div>
        <div className="mx-5 mb-5 px-3 py-2 rounded-xl" style={{ backgroundColor: "rgba(201,168,108,0.12)" }}>
          <span style={{ ...TAG, marginBottom: 0 }}>Inbound Qualification</span>
        </div>
      </div>

      {/* ── Card 2 · ∞ concurrent calls · col-span-2 ── */}
      <div
        className={`col-span-6 sm:col-span-3 lg:col-span-2 p-7 ${card}`}
        style={{ backgroundColor: "#fff", borderColor: "rgba(26,39,68,0.09)" }}
      >
        <div className="flex flex-col items-center text-center gap-5">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full" style={{ border: "1.5px solid rgba(26,39,68,0.08)" }}/>
            <div className="absolute rounded-full" style={{ inset: "14px", border: "1.5px solid rgba(26,39,68,0.10)" }}/>
            <div className="w-13 h-13 rounded-full flex items-center justify-center" style={{ width: "52px", height: "52px", backgroundColor: "#1A2744" }}>
              <Radio size={20} style={{ color: "#C9A86C" }}/>
            </div>
          </div>
          <div>
            <span style={TAG}>New Launch Campaigns</span>
            <h3 style={TITLE}>∞ Concurrent Calls</h3>
            <p style={BODY}>Scales instantly for high-volume launch days — 100% lead coverage, every time.</p>
          </div>
        </div>
      </div>

      {/* ── Card 3 · chart · col-span-2 ── */}
      <div
        className={`col-span-6 sm:col-span-3 lg:col-span-2 p-7 ${card}`}
        style={{ backgroundColor: "#fff", borderColor: "rgba(26,39,68,0.09)" }}
      >
        <div className="mb-5">
          <svg className="w-full" viewBox="0 0 220 80" fill="none">
            <path d="M0 72 C40 72 55 28 90 22 C125 16 140 52 170 36 C195 22 210 12 220 6" stroke="rgba(201,168,108,0.25)" strokeWidth="2"/>
            <path d="M0 76 C40 76 55 32 90 26 C125 20 140 56 170 40 C195 26 210 16 220 10" stroke="#C9A86C" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M0 76 C40 76 55 32 90 26 C125 20 140 56 170 40 C195 26 210 16 220 10 L220 80 L0 80 Z" fill="url(#goldG)"/>
            <defs>
              <linearGradient id="goldG" x1="0" y1="10" x2="0" y2="80" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#C9A86C" stopOpacity="0.14"/>
                <stop offset="1" stopColor="#C9A86C" stopOpacity="0.01"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span style={TAG}>Lead Nurture</span>
        <h3 style={TITLE}>5× More Follow-Ups</h3>
        <p style={BODY}>Intelligent sequences re-engage cold leads automatically — zero dropped opportunities.</p>
      </div>

      {/* ── Card 4 · nurture timeline · col-span-3 ── */}
      <div
        className={`col-span-6 lg:col-span-3 p-7 grid sm:grid-cols-2 gap-6 ${card}`}
        style={{ backgroundColor: "#fff", borderColor: "rgba(26,39,68,0.09)" }}
      >
        <div className="flex flex-col justify-between">
          <div className="flex items-center justify-center mb-6"
            style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(26,39,68,0.06)", border: "1px solid rgba(26,39,68,0.09)" }}>
            <RotateCcw size={16} style={{ color: "#1A2744" }} strokeWidth={1.75}/>
          </div>
          <div>
            <span style={TAG}>Long-Cycle Investor Follow-Up</span>
            <h3 style={TITLE}>No lead ever goes cold</h3>
            <p style={BODY}>Real estate decisions take months. realcx.ai keeps the conversation alive until your prospect is ready.</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 justify-center pl-5"
          style={{ borderLeft: "1px solid rgba(26,39,68,0.08)" }}>
          {[
            { day: "Day 1",  label: "Initial call completed",   done: true  },
            { day: "Day 3",  label: "WhatsApp follow-up sent",  done: true  },
            { day: "Day 7",  label: "Re-engagement call",       done: false },
            { day: "Day 14", label: "New inventory update",     done: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="shrink-0 flex items-center justify-center rounded-full"
                style={{ width: "22px", height: "22px", backgroundColor: item.done ? "#1A2744" : "rgba(26,39,68,0.06)", border: `1.5px solid ${item.done ? "#1A2744" : "rgba(26,39,68,0.14)"}` }}>
                {item.done && <Check size={10} style={{ color: "#fff" }}/>}
              </div>
              <span className="flex-1" style={{ fontFamily: F, fontSize: "12px", color: item.done ? "#374766" : "#7A8AA6" }}>{item.label}</span>
              <span style={{ fontFamily: "monospace", fontSize: "10px", color: "#7A8AA6", letterSpacing: "0.06em" }}>{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Card 5 · property management · col-span-3 ── */}
      <div
        className={`col-span-6 lg:col-span-3 p-7 grid sm:grid-cols-2 gap-6 ${card}`}
        style={{ backgroundColor: "#fff", borderColor: "rgba(26,39,68,0.09)" }}
      >
        <div className="flex flex-col justify-between">
          <div className="flex items-center justify-center mb-6"
            style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(26,39,68,0.06)", border: "1px solid rgba(26,39,68,0.09)" }}>
            <Building2 size={16} style={{ color: "#1A2744" }} strokeWidth={1.75}/>
          </div>
          <div>
            <span style={TAG}>Resale & Rental</span>
            <h3 style={TITLE}>Property management, automated</h3>
            <p style={BODY}>Tenant queries, maintenance requests, lease renewals — handled 24/7 with full documentation.</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 justify-center">
          {[
            { val: "24/7", label: "Always Available",     icon: Calendar },
            { val: "80%",  label: "Auto-Resolved",        icon: Check    },
            { val: "4×",   label: "More Qualified Leads", icon: Zap      },
          ].map(({ val, label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ backgroundColor: "rgba(26,39,68,0.03)", border: "1px solid rgba(26,39,68,0.07)" }}>
              <div className="shrink-0 flex items-center justify-center rounded-lg"
                style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(201,168,108,0.1)" }}>
                <Icon size={15} style={{ color: "#C9A86C" }}/>
              </div>
              <div>
                <p style={{ fontFamily: F, fontSize: "1.125rem", fontWeight: 700, color: "#1A2744", lineHeight: 1, letterSpacing: "-0.03em" }}>{val}</p>
                <p style={{ fontFamily: F, fontSize: "11px", color: "#7A8AA6", marginTop: "2px" }}>{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
