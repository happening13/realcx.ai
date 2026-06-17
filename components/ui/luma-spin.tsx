'use client'

import React from 'react'

export function LumaSpin({ color = '#1a2744' }: { color?: string }) {
  const base: React.CSSProperties = {
    position: 'absolute',
    borderRadius: 50,
    boxShadow: `inset 0 0 0 3px ${color}`,
    animation: 'loaderAnim 2.5s infinite',
  }

  return (
    <div style={{ position: 'relative', width: 65, height: 65, flexShrink: 0 }}>
      <span style={base} />
      <span style={{ ...base, animationDelay: '-1.25s' }} />
    </div>
  )
}
