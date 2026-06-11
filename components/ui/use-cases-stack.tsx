"use client"

import { ContainerScroll, CardSticky } from "@/components/ui/cards-stack"
import { Zap, Radio, RotateCcw, Building2, Check, PhoneCall } from "lucide-react"

const F = 'var(--font-instrument-sans),"Instrument Sans",sans-serif'

const USE_CASES = [
  {
    id: "uc-1",
    num: "01",
    tag: "Inbound Qualification",
    title: "Portal & Website Lead Response",
    body: "Auto-call every inquiry from MagicBricks, 99acres, Housing.com, or your website within 60 seconds. Qualify intent, capture preferences, and book site visits before the lead calls your competitor.",
    metrics: [{ val: "60s", label: "Response Time" }, { val: "4×", label: "More Qualified Leads" }],
    icon: Zap,
  },
  {
    id: "uc-2",
    num: "02",
    tag: "New Launch Campaigns",
    title: "High-Volume Launch Calling",
    body: "When you release a new project and leads flood in, realcx.ai scales instantly, handling thousands of simultaneous calls with perfect consistency and capturing complete data from every conversation.",
    metrics: [{ val: "∞", label: "Concurrent Calls" }, { val: "100%", label: "Lead Coverage" }],
    icon: Radio,
  },
  {
    id: "uc-3",
    num: "03",
    tag: "Lead Nurture",
    title: "Long-Cycle Investor Follow-Up",
    body: "Real estate decisions take months. realcx.ai runs intelligent nurture sequences: checking in, sharing new inventory, and re-qualifying prospects as their situation evolves, so your team only calls when the timing is right.",
    metrics: [{ val: "5×", label: "More Follow-Ups" }, { val: "0", label: "Dropped Leads" }],
    icon: RotateCcw,
  },
  {
    id: "uc-4",
    num: "04",
    tag: "Resale & Rental",
    title: "Property Management & Tenant Queries",
    body: "Handle inbound tenant inquiries, maintenance requests, lease renewal conversations, and rental property tours, with automated scheduling and full documentation of every interaction.",
    metrics: [{ val: "24/7", label: "Availability" }, { val: "80%", label: "Auto-Resolved" }],
    icon: Building2,
  },
]

export function UseCasesStack() {
  return (
    <div className="grid md:grid-cols-2 md:gap-12">

      {/* ── Sticky left panel ── */}
      <div className="md:sticky md:top-24 md:h-[calc(100vh-6rem)] md:flex md:flex-col md:justify-center">
        <h2 style={{ fontFamily: F, fontWeight: 400, color: "#1A2744", lineHeight: 1.08, letterSpacing: "-0.03em", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", marginBottom: "1.25rem" }}>
          Built for every stage of the{" "}
          <span style={{ color: "#C9A86C" }}>real estate funnel.</span>
        </h2>
        <p style={{ fontFamily: F, fontSize: "16px", color: "#374766", lineHeight: 1.6, maxWidth: "32rem" }}>
          From the first inquiry to the final close: realcx.ai handles every conversation, at every stage, so your team only steps in when it counts.
        </p>

        {/* step indicators */}
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
          {USE_CASES.map((uc) => {
            const Icon = uc.icon
            return (
              <div key={uc.id} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", border: "1px solid rgba(26,39,68,0.09)", borderRadius: "9999px", backgroundColor: "#fff" }}>
                <Icon size={12} style={{ color: "#C9A86C" }} />
                <span style={{ fontFamily: F, fontSize: "12px", color: "#374766", fontWeight: 500 }}>{uc.tag}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Scrolling sticky cards ── */}
      <ContainerScroll className="py-8 md:py-12" style={{ minHeight: "calc(4 * 60vh)" }}>
        {USE_CASES.map((uc, index) => {
          const Icon = uc.icon
          return (
            <CardSticky
              key={uc.id}
              index={index}
              incrementY={18}
              incrementZ={8}
              className="mb-4"
              style={{
                background: "#FFFFFF",
                border: "1px solid rgba(26,39,68,0.09)",
                borderRadius: "20px",
                padding: "2rem",
              }}
            >
              {/* card header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: "rgba(26,39,68,0.06)", border: "1px solid rgba(26,39,68,0.09)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={16} style={{ color: "#1A2744" }} strokeWidth={1.75} />
                  </div>
                  <span style={{ fontFamily: F, fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "#C9A86C" }}>
                    {uc.tag}
                  </span>
                </div>
                <span style={{ fontFamily: "monospace", fontSize: "1.5rem", fontWeight: 700, color: "rgba(26,39,68,0.10)", letterSpacing: "-0.04em", lineHeight: 1 }}>
                  {uc.num}
                </span>
              </div>

              {/* title + body */}
              <h3 style={{ fontFamily: F, fontSize: "1.1875rem", fontWeight: 600, color: "#1A2744", letterSpacing: "-0.025em", lineHeight: 1.3, marginBottom: "0.75rem" }}>
                {uc.title}
              </h3>
              <p style={{ fontFamily: F, fontSize: "14px", color: "#374766", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                {uc.body}
              </p>

              {/* divider */}
              <div style={{ height: "1px", backgroundColor: "rgba(26,39,68,0.07)", marginBottom: "1.25rem" }} />

              {/* metrics */}
              <div style={{ display: "flex", gap: "2.5rem" }}>
                {uc.metrics.map((m) => (
                  <div key={m.label}>
                    <p style={{ fontFamily: F, fontSize: "1.5rem", fontWeight: 700, color: "#1A2744", lineHeight: 1, letterSpacing: "-0.04em" }}>
                      {m.val}
                    </p>
                    <p style={{ fontFamily: F, fontSize: "11px", color: "#7A8AA6", marginTop: "4px", letterSpacing: "0.04em", textTransform: "uppercase" as const }}>
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardSticky>
          )
        })}
      </ContainerScroll>

    </div>
  )
}
