"use client";

import { useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DottedMap from "dotted-map";
import Image from "next/image";

interface MapPoint {
  lat: number;
  lng: number;
  label?: string;
  labelOffset?: { x?: number; y?: number };
}

interface MapProps {
  dots?: Array<{ start: MapPoint; end: MapPoint }>;
  lineColor?: string;
  showLabels?: boolean;
  animationDuration?: number;
  loop?: boolean;
}

export function WorldMap({
  dots = [],
  lineColor = "#bc7155",
  showLabels = true,
  animationDuration = 2,
  loop = true,
}: MapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  const map = useMemo(() => new DottedMap({ height: 100, grid: "diagonal" }), []);

  const svgMap = useMemo(
    () =>
      map.getSVG({
        radius: 0.22,
        color: "#00000028",
        shape: "circle",
        backgroundColor: "white",
      }),
    [map]
  );

  const projectPoint = (lat: number, lng: number) => ({
    x: (lng + 180) * (800 / 360),
    y: (90 - lat) * (400 / 180),
  });

  const createCurvedPath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - 50;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  // Deduplicate cities — first occurrence of each label wins for position & offset
  const uniqueCities = useMemo(() => {
    const seen = new Map<string, MapPoint & { label: string }>();
    for (const dot of dots) {
      if (dot.start.label && !seen.has(dot.start.label)) {
        seen.set(dot.start.label, { ...dot.start, label: dot.start.label });
      }
      if (dot.end.label && !seen.has(dot.end.label)) {
        seen.set(dot.end.label, { ...dot.end, label: dot.end.label });
      }
    }
    return Array.from(seen.values());
  }, [dots]);

  const staggerDelay = 0.3;
  const totalAnimationTime = dots.length * staggerDelay + animationDuration;
  const pauseTime = 2;
  const fullCycleDuration = totalAnimationTime + pauseTime;

  return (
    <div className="w-full aspect-[2/1] md:aspect-[2.5/1] lg:aspect-[2/1] bg-white relative font-sans overflow-hidden">
      <Image
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] pointer-events-none select-none object-cover"
        alt="world map"
        height="495"
        width="1056"
        draggable={false}
        priority
      />
      <svg
        ref={svgRef}
        viewBox="0 0 800 400"
        className="w-full h-full absolute inset-0 pointer-events-auto select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="white"     stopOpacity="0" />
            <stop offset="5%"   stopColor={lineColor} stopOpacity="1" />
            <stop offset="95%"  stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor="white"     stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feMorphology operator="dilate" radius="0.5" />
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── Animated connection arcs ── */}
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint   = projectPoint(dot.end.lat,   dot.end.lng);
          const startTime  = (i * staggerDelay) / fullCycleDuration;
          const endTime    = (i * staggerDelay + animationDuration) / fullCycleDuration;
          const resetTime  = totalAnimationTime / fullCycleDuration;
          const pathD      = createCurvedPath(startPoint, endPoint);

          return (
            <g key={`arc-${i}`}>
              <motion.path
                d={pathD}
                fill="none"
                stroke="url(#path-gradient)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={loop ? { pathLength: [0, 0, 1, 1, 0] } : { pathLength: 1 }}
                transition={
                  loop
                    ? { duration: fullCycleDuration, times: [0, startTime, endTime, resetTime, 1], ease: "easeInOut", repeat: Infinity }
                    : { duration: animationDuration, delay: i * staggerDelay, ease: "easeInOut" }
                }
              />
              {loop && (
                <motion.circle
                  r="4"
                  fill={lineColor}
                  initial={{ offsetDistance: "0%", opacity: 0 }}
                  animate={{ offsetDistance: [null, "0%", "100%", "100%", "100%"], opacity: [0, 0, 1, 0, 0] }}
                  transition={{ duration: fullCycleDuration, times: [0, startTime, endTime, resetTime, 1], ease: "easeInOut", repeat: Infinity }}
                  style={{ offsetPath: `path('${pathD}')` }}
                />
              )}
            </g>
          );
        })}

        {/* ── City dots + labels — deduplicated ── */}
        {uniqueCities.map((city, i) => {
          const pt = projectPoint(city.lat, city.lng);
          // Default label position: centered above the dot
          const ox = city.labelOffset?.x ?? 0;
          const oy = city.labelOffset?.y ?? 0;
          const lx = pt.x - 50 + ox;
          const ly = pt.y - 33 + oy;

          return (
            <g key={`city-${city.label}`}>
              {/* Pulse ring */}
              <motion.circle
                cx={pt.x} cy={pt.y} r={5}
                fill="none"
                stroke={lineColor}
                strokeWidth={1}
                initial={{ scale: 1, opacity: 0.55 }}
                animate={{ scale: 2.8, opacity: 0 }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.35, ease: "easeOut" }}
              />
              {/* Dot */}
              <motion.g
                onHoverStart={() => setHoveredLocation(city.label || "")}
                onHoverEnd={() => setHoveredLocation(null)}
                className="cursor-pointer"
                whileHover={{ scale: 1.25 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <circle cx={pt.x} cy={pt.y} r="3.5" fill={lineColor} filter="url(#glow)" />
              </motion.g>
              {/* Label */}
              {showLabels && city.label && (
                <motion.g
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.45 }}
                  className="pointer-events-none"
                >
                  <foreignObject x={lx} y={ly} width="100" height="28" className="block overflow-visible">
                    <div className="flex items-center justify-center h-full">
                      <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-white/96 text-gray-700 border border-gray-200 shadow-sm whitespace-nowrap leading-none">
                        {city.label}
                      </span>
                    </div>
                  </foreignObject>
                </motion.g>
              )}
            </g>
          );
        })}
      </svg>

      <AnimatePresence>
        {hoveredLocation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-4 bg-white/90 text-gray-800 px-3 py-2 rounded-lg text-sm font-medium backdrop-blur-sm sm:hidden border border-gray-200 shadow"
          >
            {hoveredLocation}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
