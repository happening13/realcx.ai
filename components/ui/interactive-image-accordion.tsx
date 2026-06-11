'use client'

import React, { useState } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface AccordionItemData {
  id: number
  title: string
  imageUrl: string
}

interface AccordionPanelProps {
  item: AccordionItemData
  isActive: boolean
  onMouseEnter: () => void
}

// ─── Feature data — sourced from site content ─────────────────────────────────

const accordionItems: AccordionItemData[] = [
  {
    id: 1,
    title: 'Instant Lead Responses',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'AI-Trained on Your Data',
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'CRM & Dialer Integration',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Smart Lead Qualification',
    imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Automated Follow-Ups',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop',
  },
]

// ─── Single panel ─────────────────────────────────────────────────────────────

const AccordionPanel: React.FC<AccordionPanelProps> = ({ item, isActive, onMouseEnter }) => (
  <div
    className={`
      relative overflow-hidden cursor-pointer flex-shrink-0
      transition-all duration-700 ease-in-out
      ${isActive ? 'w-[340px]' : 'w-[54px]'}
    `}
    style={{ height: '480px', borderRadius: '16px' }}
    onMouseEnter={onMouseEnter}
  >
    {/* Photo */}
    <img
      src={item.imageUrl}
      alt={item.title}
      className="absolute inset-0 w-full h-full object-cover"
      onError={(e) => {
        const t = e.target as HTMLImageElement
        t.onerror = null
        t.src = 'https://placehold.co/340x480/ede4d4/2c2420?text=...'
      }}
    />

    {/* Warm charcoal overlay */}
    <div
      className="absolute inset-0"
      style={{ background: 'rgba(44, 36, 32, 0.38)' }}
    />

    {/* Label */}
    <span
      className={`
        absolute whitespace-nowrap
        transition-all duration-500 ease-in-out
        ${isActive
          ? 'bottom-5 left-1/2 -translate-x-1/2 rotate-0'
          : 'bottom-24 left-1/2 -translate-x-1/2 rotate-90'
        }
      `}
      style={{
        fontFamily: 'var(--font-instrument-sans), "Instrument Sans", sans-serif',
        fontWeight: 600,
        fontSize: '13px',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        color: '#faf8f4',
      }}
    >
      {item.title}
    </span>
  </div>
)

// ─── Exported accordion ───────────────────────────────────────────────────────

export function ImageAccordion() {
  const [activeIndex, setActiveIndex] = useState(2)

  return (
    <div className="flex flex-row items-center gap-3">
      {accordionItems.map((item, index) => (
        <AccordionPanel
          key={item.id}
          item={item}
          isActive={index === activeIndex}
          onMouseEnter={() => setActiveIndex(index)}
        />
      ))}
    </div>
  )
}
