"use client"

import React, { useRef, useState } from "react"
import { motion } from "framer-motion"

// ─── Types ────────────────────────────────────────────────────────────────────

type Position = { left: number; width: number; opacity: number }

interface TabItem {
  label: string
  href: string
}

// ─── Tab data ─────────────────────────────────────────────────────────────────

const NAV_TABS: TabItem[] = [
  { label: "How It Works",  href: "#how-it-works" },
  { label: "Capabilities",  href: "#capabilities" },
  { label: "Use Cases",     href: "#use-cases" },
  { label: "Pricing",       href: "#pricing" },
  { label: "FAQ",           href: "#faq" },
  { label: "Contact Us",    href: "#contact" },
]

// ─── Single tab ───────────────────────────────────────────────────────────────

function Tab({
  item,
  setPosition,
}: {
  item: TabItem
  setPosition: React.Dispatch<React.SetStateAction<Position>>
}) {
  const ref = useRef<HTMLLIElement>(null)

  const handleMouseEnter = () => {
    if (!ref.current) return
    const { width } = ref.current.getBoundingClientRect()
    setPosition({ width, opacity: 1, left: ref.current.offsetLeft })
  }

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.querySelector(item.href)
    target?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <li
      ref={ref}
      onMouseEnter={handleMouseEnter}
      className="relative z-10 block cursor-pointer"
      style={{ listStyle: "none" }}
    >
      <a
        href={item.href}
        onClick={handleClick}
        style={{
          display: "block",
          padding: "7px 14px",
          fontFamily: 'var(--font-instrument-sans), "Instrument Sans", sans-serif',
          fontSize: "13px",
          fontWeight: 500,
          letterSpacing: "-0.01em",
          color: "#1A2744",
          whiteSpace: "nowrap",
        }}
      >
        {item.label}
      </a>
    </li>
  )
}

// ─── Sliding cursor ───────────────────────────────────────────────────────────

function Cursor({ position }: { position: Position }) {
  return (
    <motion.li
      animate={position}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      style={{
        position: "absolute",
        top: "3px",
        zIndex: 0,
        height: "calc(100% - 6px)",
        borderRadius: "9999px",
        backgroundColor: "rgba(26, 39, 68, 0.09)",
        border: "1px solid rgba(26, 39, 68, 0.10)",
        listStyle: "none",
      }}
    />
  )
}

// ─── Exported component ───────────────────────────────────────────────────────

export function NavTabs() {
  const [position, setPosition] = useState<Position>({ left: 0, width: 0, opacity: 0 })

  return (
    <ul
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        listStyle: "none",
        padding: "3px",
        margin: 0,
      }}
      onMouseLeave={() => setPosition(pv => ({ ...pv, opacity: 0 }))}
    >
      {NAV_TABS.map(tab => (
        <Tab key={tab.label} item={tab} setPosition={setPosition} />
      ))}
      <Cursor position={position} />
    </ul>
  )
}
