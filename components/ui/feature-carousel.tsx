"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  SmartPhone01Icon,
  MagicWandIcon,
  DashboardSquare01Icon,
  GlobalSearchIcon,
  CheckmarkCircle01Icon,
  AiCloudIcon,
  CommandFreeIcons,
  UserSharingIcon,
  ChartAverageIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";

const FEATURES = [
  {
    id: "response",
    label: "Sub-60 Second Response",
    icon: SmartPhone01Icon,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200",
    description: "Calls every new lead within 60 seconds — weekends, 2 AM, peak campaign spikes. No exceptions.",
  },
  {
    id: "voice",
    label: "Natural Voice Conversations",
    icon: MagicWandIcon,
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200",
    description: "Human-like cadence in Hindi, English and regional languages. No robotic prompts. No IVR trees.",
  },
  {
    id: "scoring",
    label: "Intelligent Lead Scoring",
    icon: DashboardSquare01Icon,
    image: "https://images.unsplash.com/photo-1551288049-bbda38a10ad5?q=80&w=1200",
    description: "Surfaces budget, timeline, decision authority and urgency — tells your team who to call first.",
  },
  {
    id: "crm",
    label: "Seamless CRM Integration",
    icon: GlobalSearchIcon,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200",
    description: "Native sync with Salesforce, Zoho, LeadSquared and Sell.do. Zero additional data entry.",
  },
  {
    id: "booking",
    label: "Automated Appointment Booking",
    icon: CheckmarkCircle01Icon,
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200",
    description: "Books site visits directly into your agents' calendars with instant WhatsApp confirmations.",
  },
  {
    id: "followup",
    label: "Smart Follow-Up Sequences",
    icon: AiCloudIcon,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200",
    description: "Leads not ready today enter structured nurture flows — callbacks and re-engagement run automatically.",
  },
  {
    id: "handoff",
    label: "Warm Human Handoff",
    icon: UserSharingIcon,
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200",
    description: "The receiving agent sees lead score, conversation summary and key data before they say hello.",
  },
  {
    id: "outbound",
    label: "Outbound Campaign Dialler",
    icon: CommandFreeIcons,
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200",
    description: "High-volume outbound for project launches with smart retry logic and TRAI / DND compliance built in.",
  },
  {
    id: "analytics",
    label: "Real-Time Analytics",
    icon: ChartAverageIcon,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200",
    description: "Call volumes, qualification rates and conversion funnel performance — optimise with data, not instinct.",
  },
];

const AUTO_PLAY_INTERVAL = 3000;
const ITEM_HEIGHT = 65;

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export function FeatureCarousel() {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentIndex = ((step % FEATURES.length) + FEATURES.length) % FEATURES.length;

  const nextStep = useCallback(() => setStep((prev) => prev + 1), []);

  const handleChipClick = (index: number) => {
    const diff = (index - currentIndex + FEATURES.length) % FEATURES.length;
    if (diff > 0) setStep((s) => s + diff);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [nextStep, isPaused]);

  const getCardStatus = (index: number) => {
    const diff = index - currentIndex;
    const len = FEATURES.length;
    let d = diff;
    if (diff > len / 2) d -= len;
    if (diff < -len / 2) d += len;
    if (d === 0) return "active";
    if (d === -1) return "prev";
    if (d === 1) return "next";
    return "hidden";
  };

  return (
    <div className="w-full max-w-7xl mx-auto md:p-8">
      <div className="relative overflow-hidden rounded-[2.5rem] lg:rounded-[4rem] flex flex-col lg:flex-row min-h-[600px] lg:aspect-video border border-border/40">

        {/* Left panel — feature list */}
        <div
          className="w-full lg:w-[40%] min-h-[350px] md:min-h-[450px] lg:h-full relative z-30 flex flex-col items-start justify-center overflow-hidden px-8 md:px-16 lg:pl-16"
          style={{ backgroundColor: "#1A2744" }}
        >
          {/* Top + bottom fade */}
          <div className="absolute inset-x-0 top-0 h-12 md:h-20 lg:h-16 z-40" style={{ background: "linear-gradient(to bottom, #1A2744, transparent)" }} />
          <div className="absolute inset-x-0 bottom-0 h-12 md:h-20 lg:h-16 z-40" style={{ background: "linear-gradient(to top, #1A2744, transparent)" }} />

          <div className="relative w-full h-full flex items-center justify-center lg:justify-start z-20">
            {FEATURES.map((feature, index) => {
              const isActive = index === currentIndex;
              const distance = index - currentIndex;
              const wrappedDistance = wrap(-(FEATURES.length / 2), FEATURES.length / 2, distance);

              return (
                <motion.div
                  key={feature.id}
                  style={{ height: ITEM_HEIGHT, width: "fit-content" }}
                  animate={{
                    y: wrappedDistance * ITEM_HEIGHT,
                    opacity: 1 - Math.abs(wrappedDistance) * 0.25,
                  }}
                  transition={{ type: "spring", stiffness: 90, damping: 22, mass: 1 }}
                  className="absolute flex items-center justify-start"
                >
                  <button
                    onClick={() => handleChipClick(index)}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className={cn(
                      "relative flex items-center gap-4 px-6 md:px-10 lg:px-8 py-3.5 md:py-5 lg:py-4 rounded-full transition-all duration-700 text-left group border",
                      isActive
                        ? "border-white z-10"
                        : "bg-transparent text-white/60 border-white/20 hover:border-white/40 hover:text-white"
                    )}
                    style={isActive ? { backgroundColor: "#FFFFFF", color: "#1A2744" } : undefined}
                  >
                    <div className={cn("flex items-center justify-center transition-colors duration-500", isActive ? "" : "text-white/40")}
                      style={isActive ? { color: "#C9A86C" } : undefined}
                    >
                      <HugeiconsIcon icon={feature.icon} size={18} strokeWidth={2} />
                    </div>
                    <span className="font-normal text-sm md:text-[15px] tracking-tight whitespace-nowrap uppercase"
                      style={{ fontFamily: 'var(--font-instrument-sans)' }}
                    >
                      {feature.label}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right panel — image card */}
        <div className="flex-1 min-h-[500px] md:min-h-[600px] lg:h-full relative flex items-center justify-center py-16 md:py-24 lg:py-16 px-6 md:px-12 lg:px-10 overflow-hidden border-t lg:border-t-0 lg:border-l border-border/20"
          style={{ backgroundColor: "#F6F4EF" }}
        >
          <div className="relative w-full max-w-[420px] aspect-[4/5] flex items-center justify-center">
            {FEATURES.map((feature, index) => {
              const status = getCardStatus(index);
              const isActive = status === "active";
              const isPrev = status === "prev";
              const isNext = status === "next";

              return (
                <motion.div
                  key={feature.id}
                  initial={false}
                  animate={{
                    x: isActive ? 0 : isPrev ? -100 : isNext ? 100 : 0,
                    scale: isActive ? 1 : isPrev || isNext ? 0.85 : 0.7,
                    opacity: isActive ? 1 : isPrev || isNext ? 0.4 : 0,
                    rotate: isPrev ? -3 : isNext ? 3 : 0,
                    zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 25, mass: 0.8 }}
                  className="absolute inset-0 rounded-[2rem] md:rounded-[2.8rem] overflow-hidden border-4 md:border-8 origin-center"
                  style={{ borderColor: "#FFFFFF", backgroundColor: "#FFFFFF" }}
                >
                  <img
                    src={feature.image}
                    alt={feature.label}
                    className={cn(
                      "w-full h-full object-cover transition-all duration-700",
                      isActive ? "grayscale-0 blur-0" : "grayscale blur-[2px] brightness-75"
                    )}
                  />

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute inset-x-0 bottom-0 p-10 pt-32 flex flex-col justify-end pointer-events-none"
                        style={{ background: "linear-gradient(to top, rgba(26,39,68,0.92), rgba(26,39,68,0.3), transparent)" }}
                      >
                        <div className="px-4 py-1.5 rounded-full text-[11px] font-normal uppercase tracking-[0.2em] w-fit mb-3 border"
                          style={{
                            backgroundColor: "#FFFFFF", color: "#1A2744",
                            borderColor: "rgba(26,39,68,0.12)",
                            fontFamily: 'var(--font-instrument-sans)',
                          }}
                        >
                          {index + 1} • {feature.label}
                        </div>
                        <p className="font-normal text-xl md:text-2xl leading-tight tracking-tight"
                          style={{ color: "#FFFFFF", fontFamily: 'var(--font-instrument-sans)' }}
                        >
                          {feature.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className={cn("absolute top-8 left-8 flex items-center gap-3 transition-opacity duration-300", isActive ? "opacity-100" : "opacity-0")}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#C9A86C", boxShadow: "0 0 8px #C9A86C" }} />
                    <span className="text-white/80 text-[10px] font-normal uppercase tracking-[0.3em] font-mono">
                      Live Session
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureCarousel;
