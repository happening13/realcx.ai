"use client";

import React from "react";
import { FaSalesforce, FaWhatsapp } from "react-icons/fa";
import { SiHubspot, SiZapier, SiZoho, SiNotion, SiTwilio, SiSlack } from "react-icons/si";

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif";

type LogoCfg =
  | { type: "icon"; Icon: React.ElementType; color: string; label: string }
  | { type: "text"; text: string; color: string; bg: string; label: string };

const CRM_LOGOS: LogoCfg[] = [
  { type: "icon",  Icon: FaSalesforce,  color: "#00A1E0", label: "Salesforce"   },
  { type: "icon",  Icon: SiHubspot,     color: "#FF7A59", label: "HubSpot"      },
  { type: "icon",  Icon: SiZoho,        color: "#C8202C", label: "Zoho CRM"     },
  { type: "icon",  Icon: SiNotion,      color: "#1A2744", label: "Notion"       },
  { type: "icon",  Icon: SiTwilio,     color: "#F22F46", label: "Twilio"      },
  { type: "icon",  Icon: SiSlack,      color: "#4A154B", label: "Slack"       },
  { type: "icon",  Icon: FaWhatsapp,    color: "#25D366", label: "WhatsApp"     },
  { type: "icon",  Icon: SiZapier,      color: "#FF4A00", label: "Zapier"       },
];

// Row 2 is the same set in reversed order for visual variety
const ROW1 = CRM_LOGOS;
const ROW2 = [...CRM_LOGOS].reverse();

const repeat = (logos: LogoCfg[], times = 4) =>
  Array.from({ length: times }).flatMap(() => logos);

function LogoBadge({ cfg }: { cfg: LogoCfg }) {
  const isText = cfg.type === "text";
  return (
    <div style={{
      width: 64, height: 64, flexShrink: 0,
      borderRadius: 0,
      backgroundColor: isText ? cfg.bg : "#FFFFFF",
      border: isText ? "none" : "1px solid rgba(0,13,16,0.1)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      {cfg.type === "icon" ? (
        <cfg.Icon size={28} color={cfg.color} title={cfg.label} />
      ) : (
        <span style={{ fontFamily: F, fontSize: 13, fontWeight: 700, color: cfg.color, lineHeight: 1, letterSpacing: "0.01em" }}>
          {cfg.text}
        </span>
      )}
    </div>
  );
}

export default function IntegrationHero() {
  return (
    <section style={{
      backgroundColor: "#FFFFFF",
      padding: "48px 0 120px",
      overflowX: "hidden",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 64px' }}>
          <p style={{
            fontFamily: F, fontSize: 17, fontWeight: 400,
            color: '#8e8e95', letterSpacing: '0.2px',
            textTransform: 'uppercase', margin: '0 0 16px',
          }}>
            Integrations
          </p>

          <h2 style={{
            fontFamily: F,
            fontSize: "clamp(2rem, 3.2vw, 2.75rem)",
            fontWeight: 700,
            color: "#000d10",
            letterSpacing: "-0.02em",
            lineHeight: 1.09,
            margin: "0 0 20px",
          }}>
            Every call becomes structured data your team can act on.
          </h2>

          <p style={{
            fontFamily: F,
            fontSize: 20,
            fontWeight: 400,
            color: "#8e8e95",
            lineHeight: 1.61,
            margin: 0,
          }}>
            Every call ends with a full data profile in your CRM. Not a note. Not a voicemail. A structured record your team can actually act on.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div style={{ width: "100%", position: "relative", overflow: "hidden", paddingBottom: 8 }}>
        {/* Row 1 — scrolls left */}
        <div className="integration-scroll-left" style={{ display: "flex", gap: 24, whiteSpace: "nowrap" }}>
          {repeat(ROW1).map((cfg, i) => <LogoBadge key={i} cfg={cfg} />)}
        </div>

        {/* Row 2 — scrolls right */}
        <div className="integration-scroll-right" style={{ display: "flex", gap: 24, whiteSpace: "nowrap", marginTop: 24 }}>
          {repeat(ROW2).map((cfg, i) => <LogoBadge key={i} cfg={cfg} />)}
        </div>

        {/* Fade overlays */}
        <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: 120, pointerEvents: "none", background: "linear-gradient(to right, #FFFFFF, transparent)" }} />
        <div style={{ position: "absolute", right: 0, top: 0, height: "100%", width: 120, pointerEvents: "none", background: "linear-gradient(to left, #FFFFFF, transparent)" }} />
      </div>

      <style>{`
        @keyframes integration-scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes integration-scroll-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .integration-scroll-left  { animation: integration-scroll-left  30s linear infinite; }
        .integration-scroll-right { animation: integration-scroll-right 30s linear infinite; }
      `}</style>
    </section>
  );
}
