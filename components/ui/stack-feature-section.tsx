"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaWhatsapp, FaSalesforce, FaEnvelope } from "react-icons/fa";
import { SiHubspot, SiZapier } from "react-icons/si";

type IconCfg =
  | { type: "icon"; Icon: React.ElementType; color: string; label: string }
  | { type: "text"; text: string; color: string; bg: string; label: string };

const iconConfigs: IconCfg[] = [
  { type: "icon", Icon: FaSalesforce, color: "#00A1E0", label: "Salesforce"   },
  { type: "text", text: "Z",          color: "#FFFFFF", bg: "#E42527", label: "Zoho CRM"    },
  { type: "text", text: "LS",         color: "#FFFFFF", bg: "#FF5722", label: "LeadSquared" },
  { type: "icon", Icon: SiHubspot,    color: "#FF7A59", label: "HubSpot"      },
  { type: "text", text: "API",        color: "#1A2744", bg: "#E8DFCA", label: "Custom API"  },
  { type: "icon", Icon: FaWhatsapp,   color: "#25D366", label: "WhatsApp"     },
  { type: "icon", Icon: FaEnvelope,   color: "#C9A86C", label: "Email"        },
  { type: "icon", Icon: SiZapier,     color: "#FF4A00", label: "Zapier"       },
];

// Row 1: 3 items · Row 2: 5 items (matches the narrower-top / wider-bottom image pattern)
const ROWS = [
  iconConfigs.slice(0, 3),
  iconConfigs.slice(3, 8),
];

const F = 'var(--font-instrument-sans), "Instrument Sans", sans-serif';

// Stable per-logo float params so rows don't thrash between renders
const FLOAT_PARAMS = iconConfigs.map((_, i) => ({
  amplitude: 6 + (i % 3) * 3,          // 6 / 9 / 12 px
  duration:  3.2 + (i % 4) * 0.5,      // 3.2 – 4.7 s
  delay:     i * 0.25,                  // staggered start
  enterDelay: i * 0.07,                 // entrance stagger
}));

function LogoCard({ cfg, globalIndex }: { cfg: IconCfg; globalIndex: number }) {
  const p = FLOAT_PARAMS[globalIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: p.enterDelay, duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
    >
      <motion.div
        animate={{ y: [0, -p.amplitude, 0] }}
        transition={{
          duration: p.duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: p.delay,
        }}
        title={cfg.label}
        style={{
          width: 80,
          height: 80,
          borderRadius: 20,
          backgroundColor: "#FFFFFF",
          boxShadow:
            "0 4px 18px rgba(26,39,68,0.09), 0 1px 4px rgba(26,39,68,0.05)",
          border: "1px solid rgba(26,39,68,0.07)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "default",
        }}
      >
        {cfg.type === "icon" ? (
          <cfg.Icon size={30} color={cfg.color} />
        ) : (
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 11,
              backgroundColor: cfg.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: F,
                fontSize: cfg.text.length > 2 ? 10 : 15,
                fontWeight: 700,
                color: cfg.color,
                letterSpacing: "0.01em",
                lineHeight: 1,
              }}
            >
              {cfg.text}
            </span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function StackFeatureSection() {
  return (
    <section style={{ backgroundColor: "#FFFFFF", padding: "120px 0 140px" }}>
      <div
        style={{
          maxWidth: 860,
          margin: "0 auto",
          padding: "0 2rem",
          textAlign: "center",
        }}
      >
        {/* Label with orange square indicator */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: 3,
              backgroundColor: "#E54D2E",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: F,
              fontSize: 11,
              fontWeight: 600,
              color: "#6B7280",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Integrations
          </span>
        </div>

        {/* Heading */}
        <h2
          style={{
            fontFamily: F,
            fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
            fontWeight: 400,
            color: "#1A2744",
            letterSpacing: "-0.04em",
            lineHeight: 1.15,
            margin: "0 auto 64px",
            maxWidth: 600,
          }}
        >
          Every call becomes structured data your team can act on.
        </h2>

        {/* Logo grid */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            alignItems: "center",
            marginBottom: 72,
          }}
        >
          {ROWS.map((row, rowIdx) => {
            const baseGlobal = ROWS.slice(0, rowIdx).reduce(
              (acc, r) => acc + r.length,
              0
            );
            return (
              <div
                key={rowIdx}
                style={{
                  display: "flex",
                  gap: 18,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {row.map((cfg, i) => (
                  <LogoCard
                    key={cfg.label}
                    cfg={cfg}
                    globalIndex={baseGlobal + i}
                  />
                ))}
              </div>
            );
          })}

          {/* Bottom fade to white, mimicking the image's fade-out */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 48,
              background:
                "linear-gradient(to bottom, transparent, rgba(255,255,255,0.85))",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Body text */}
        <p
          style={{
            fontFamily: F,
            fontSize: 16,
            color: "#374766",
            lineHeight: 1.6,
            margin: "0 auto 40px",
            maxWidth: 500,
          }}
        >
          realcx.ai doesn&apos;t just talk to leads: it listens, extracts, and
          delivers a complete data profile for every conversation. Your CRM
          becomes a source of truth, not a graveyard of stale contacts.
        </p>

        {/* CTA */}
        <Link
          href="/demo"
          style={{
            fontFamily: F,
            fontSize: 16,
            fontWeight: 600,
            color: "#FFFFFF",
            backgroundColor: "#1A2744",
            padding: "14px 28px",
            borderRadius: 16,
            textDecoration: "none",
            display: "inline-block",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.opacity = "0.82";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
          }}
        >
          Book a Demo
        </Link>
      </div>
    </section>
  );
}
