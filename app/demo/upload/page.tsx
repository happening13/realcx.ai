'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  Upload, Database, Zap, HelpCircle, X, Check,
  ArrowRight, ArrowLeft, FileText, Building2,
  Clock, Brain, Star, Cloud, MapPin, DollarSign,
  Home, Sparkles, ChevronDown,
} from 'lucide-react'

// ─── Design tokens ─────────────────────────────────────────────────────────────

const GEIST: React.CSSProperties = { fontFamily: 'var(--font-geist), sans-serif' }

const EDITORIAL: React.CSSProperties = {
  fontFamily: "'Editorial New', 'PP Editorial New', Georgia, serif",
  fontStyle: 'italic',
  fontWeight: 400,
}

const LABEL: React.CSSProperties = {
  ...GEIST,
  fontSize: '0.6875rem',
  fontWeight: 500,
  letterSpacing: '0.1em',
  textTransform: 'uppercase' as const,
}

// AI accent colors — Aether Blue / purple for visual accents on dark surfaces
const AI = {
  blue:      'oklch(0.54 0.19 264)',
  purple:    'oklch(0.49 0.21 290)',
  gradient:  'linear-gradient(135deg, oklch(0.54 0.19 264) 0%, oklch(0.49 0.21 290) 100%)',
  dimBg:     'oklch(0.54 0.19 264 / 0.10)',
  dimBorder: 'oklch(0.54 0.19 264 / 0.25)',
  dimText:   'oklch(0.70 0.12 264)',
  muted:     'oklch(0.58 0.09 265)',
  glow:      '0 0 32px oklch(0.54 0.19 264 / 0.22)',
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Introduction' },
  { id: 2, label: 'Upload Knowledge Base' },
  { id: 3, label: 'AI Processing' },
  { id: 4, label: 'AI Ready' },
]

function ProgressBar() {
  return (
    <div
      style={{
        backgroundColor: '#08090a',
        borderBottom: '1px solid #23252a',
        padding: '0 clamp(1.25rem, 4vw, 3rem)',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          paddingBlock: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: 0,
        }}
      >
        {STEPS.map((step, i) => {
          const done   = step.id < 2
          const active = step.id === 2
          const future = step.id > 2
          return (
            <div key={step.id} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: done ? AI.gradient : active ? AI.gradient : '#161718',
                    border: future ? '1.5px solid #23252a' : 'none',
                    boxShadow: active ? AI.glow : 'none',
                    flexShrink: 0,
                    transition: 'all 0.3s',
                  }}
                >
                  {done
                    ? <Check size={13} style={{ color: '#fff' }} />
                    : <span style={{ ...GEIST, fontSize: '0.6875rem', fontWeight: 600, color: active ? '#fff' : '#62666d' }}>
                        {step.id}
                      </span>
                  }
                </div>
                <span
                  className="step-label"
                  style={{
                    ...GEIST,
                    fontSize: '0.75rem',
                    fontWeight: active ? 600 : 400,
                    color: done ? AI.dimText : active ? AI.blue : '#62666d',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: '1.5px',
                    marginInline: '0.5rem',
                    background: done ? AI.gradient : '#23252a',
                    borderRadius: '2px',
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function DemoNav() {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'oklch(0.07 0 0 / 0.92)',
        borderBottom: '1px solid oklch(0.22 0 0 / 0.70)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          height: '3.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: AI.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 0 14px oklch(0.54 0.19 264 / 0.45)',
            }}
          >
            <Zap size={13} style={{ color: '#fff' }} />
          </div>
          <span
            style={{
              ...GEIST,
              fontWeight: 700,
              color: '#f7f8f8',
              fontSize: '1.0625rem',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            ReachReply AI
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <a
            href="#"
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              color: '#8a8f98',
              fontSize: '0.8125rem',
              padding: '0.5rem 0.875rem',
              borderRadius: 'var(--r-full)',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#f7f8f8')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#8a8f98')}
          >
            <HelpCircle size={14} />
            Help
          </a>
          <Link
            href="/"
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              color: '#8a8f98',
              fontSize: '0.8125rem',
              padding: '0.5rem 0.875rem',
              borderRadius: 'var(--r-full)',
              border: '1px solid #23252a',
              transition: 'color 0.15s, border-color 0.15s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.color = '#f7f8f8'
              el.style.borderColor = '#383b3f'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.color = '#8a8f98'
              el.style.borderColor = '#23252a'
            }}
          >
            <X size={13} />
            Exit Demo
          </Link>
        </div>
      </div>
    </nav>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <div
      style={{
        position: 'relative',
        background: `radial-gradient(ellipse 60% 80% at 50% 0%, oklch(0.54 0.19 264 / 0.08) 0%, transparent 70%), #08090a`,
        borderBottom: '1px solid #23252a',
        overflow: 'hidden',
        padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 4vw, 3rem)',
      }}
    >
      <BackgroundNetwork />

      <div style={{ maxWidth: '72rem', marginInline: 'auto', position: 'relative', zIndex: 1 }}>
        <h1
          style={{
            ...GEIST,
            fontWeight: 600,
            color: '#f7f8f8',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
            marginBottom: '1rem',
          }}
        >
          Train Your AI Agent with{' '}
          <span style={{ ...EDITORIAL, color: AI.dimText }}>the Right Information</span>
        </h1>

        <p
          style={{
            ...GEIST,
            color: '#8a8f98',
            fontSize: 'clamp(1rem, 1.8vw, 1.125rem)',
            lineHeight: 1.7,
            maxWidth: '48rem',
          }}
        >
          Upload project files, connect your CRM, or quickly add basic project details to start
          training your AI sales agent.
        </p>
      </div>
    </div>
  )
}

function BackgroundNetwork() {
  const n = (delay: string): React.CSSProperties => ({
    animation: `demo-node-pulse 4s ease-in-out infinite ${delay}`,
  })
  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity: 0.5,
      }}
      viewBox="0 0 1200 220"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 20 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * 68 + 20}
            cy={row * 32 + 12}
            r="1.5"
            fill={AI.blue}
            opacity="0.20"
            style={n(`${(row * 20 + col) * 0.08}s`)}
          />
        ))
      )}
      <line x1="20" y1="12" x2="156" y2="76" stroke={AI.blue} strokeWidth="0.5" strokeDasharray="4 8" opacity="0.25" />
      <line x1="292" y1="44" x2="428" y2="12" stroke={AI.purple} strokeWidth="0.5" strokeDasharray="4 8" opacity="0.20" />
      <line x1="700" y1="76" x2="836" y2="44" stroke={AI.blue} strokeWidth="0.5" strokeDasharray="4 8" opacity="0.18" />
      <line x1="972" y1="12" x2="1108" y2="76" stroke={AI.purple} strokeWidth="0.5" strokeDasharray="4 8" opacity="0.20" />
      <circle cx="156" cy="76" r="4" fill={AI.blue} opacity="0.22" style={n('0.4s')} />
      <circle cx="428" cy="12" r="4" fill={AI.purple} opacity="0.18" style={n('1.2s')} />
      <circle cx="700" cy="76" r="4" fill={AI.blue} opacity="0.20" style={n('0.8s')} />
      <circle cx="1108" cy="44" r="4" fill={AI.purple} opacity="0.18" style={n('1.6s')} />
    </svg>
  )
}

// ─── Upload Zone ───────────────────────────────────────────────────────────────

interface UploadedFile {
  name: string
  size: string
}

function UploadZone({
  files,
  onFiles,
}: {
  files: UploadedFile[]
  onFiles: (f: UploadedFile[]) => void
}) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const dropped = Array.from(e.dataTransfer.files).map((f) => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(0)} KB`,
      }))
      if (dropped.length) onFiles([...files, ...dropped])
    },
    [files, onFiles]
  )

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files ?? []).map((f) => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(0)} KB`,
      }))
      if (selected.length) onFiles([...files, ...selected])
    },
    [files, onFiles]
  )

  const formats = ['PDF', 'DOCX', 'XLSX', 'PPT']
  const success = files.length > 0

  return (
    <div
      style={{
        backgroundColor: '#0f1011',
        borderRadius: 'var(--r-lg)',
        border: '1px solid #23252a',
        overflow: 'hidden',
        boxShadow: 'rgba(0,0,0,0.4) 0px 2px 4px 0px',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '1.5rem 1.75rem 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--r-sm)',
              background: AI.dimBg,
              border: `1px solid ${AI.dimBorder}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Upload size={15} style={{ color: AI.blue }} />
          </div>
          <div>
            <h2 style={{ ...GEIST, fontWeight: 600, color: '#f7f8f8', fontSize: '1rem', letterSpacing: '-0.015em' }}>
              Upload Project Files
            </h2>
            <p style={{ ...GEIST, fontSize: '0.8125rem', color: '#8a8f98' }}>
              Drop brochures, floor plans, pricing sheets, FAQs, or sales documents.
            </p>
          </div>
        </div>

        {success && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              background: 'oklch(0.20 0.06 145)',
              border: '1px solid oklch(0.35 0.10 145)',
              borderRadius: 'var(--r-full)',
              padding: '0.3125rem 0.75rem',
            }}
          >
            <Check size={11} style={{ color: 'oklch(0.70 0.17 145)' }} />
            <span style={{ ...LABEL, color: 'oklch(0.70 0.17 145)', fontSize: '0.5625rem' }}>
              {files.length} {files.length === 1 ? 'file' : 'files'} uploaded
            </span>
          </div>
        )}
      </div>

      {/* Drop zone */}
      <div style={{ padding: '1.25rem 1.75rem 1.75rem' }}>
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          style={{
            border: `2px dashed ${isDragging ? AI.blue : success ? 'oklch(0.35 0.10 145)' : '#23252a'}`,
            borderRadius: 'var(--r-md)',
            background: isDragging ? AI.dimBg : success ? 'oklch(0.15 0.04 145)' : '#08090a',
            padding: '2.5rem 1.5rem',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            transition: 'border-color 0.2s, background 0.2s',
          }}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
            style={{ display: 'none' }}
            onChange={handleInput}
          />

          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: isDragging ? AI.gradient : success ? 'oklch(0.25 0.08 145)' : AI.dimBg,
              border: `1.5px solid ${isDragging ? AI.blue : success ? 'oklch(0.35 0.10 145)' : AI.dimBorder}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isDragging ? AI.glow : 'none',
              transition: 'all 0.2s',
            }}
          >
            {success
              ? <Check size={22} style={{ color: 'oklch(0.72 0.17 145)' }} />
              : <Cloud size={22} style={{ color: isDragging ? '#fff' : AI.blue }} />
            }
          </div>

          {success ? (
            <div style={{ textAlign: 'center' }}>
              <p style={{ ...GEIST, fontWeight: 600, color: 'oklch(0.72 0.17 145)', fontSize: '0.9375rem', marginBottom: '0.25rem' }}>
                {files.length === 1 ? '1 file' : `${files.length} files`} uploaded successfully
              </p>
              <p style={{ ...GEIST, color: '#62666d', fontSize: '0.8125rem' }}>
                Click or drop more files to add them
              </p>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <p style={{ ...GEIST, fontWeight: 500, color: isDragging ? AI.blue : '#f7f8f8', fontSize: '0.9375rem', marginBottom: '0.25rem' }}>
                {isDragging ? 'Drop files here' : 'Drag & drop files here'}
              </p>
              <p style={{ ...GEIST, color: '#62666d', fontSize: '0.8125rem' }}>
                or{' '}
                <span style={{ color: AI.blue, fontWeight: 500 }}>browse files</span>
              </p>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {formats.map((f) => (
              <span
                key={f}
                style={{
                  ...GEIST,
                  fontSize: '0.6875rem',
                  fontWeight: 500,
                  color: '#62666d',
                  backgroundColor: '#161718',
                  border: '1px solid #23252a',
                  borderRadius: 'var(--r-full)',
                  padding: '0.1875rem 0.625rem',
                  letterSpacing: '0.03em',
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {files.length > 0 && (
          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {files.map((f, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.625rem 0.875rem',
                  borderRadius: 'var(--r-sm)',
                  backgroundColor: '#161718',
                  border: '1px solid rgba(35,37,42,0.8)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                  <FileText size={14} style={{ color: AI.blue, flexShrink: 0 }} />
                  <span style={{ ...GEIST, fontSize: '0.8125rem', color: '#f7f8f8', fontWeight: 500 }}>
                    {f.name}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ ...GEIST, fontSize: '0.75rem', color: '#62666d' }}>{f.size}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onFiles(files.filter((_, j) => j !== i))
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#62666d',
                      display: 'flex',
                      padding: '2px',
                      borderRadius: '4px',
                      transition: 'color 0.15s',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = '#f7f8f8')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = '#62666d')}
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <p
          style={{
            ...GEIST,
            fontSize: '0.75rem',
            color: '#62666d',
            marginTop: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
          }}
        >
          <span style={{ color: AI.muted }}>⬤</span>
          Your files are securely processed to build your AI knowledge base.
        </p>
      </div>
    </div>
  )
}

// ─── CRM Section ──────────────────────────────────────────────────────────────

const CRM_LIST = [
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Import contacts, deals, and conversations from HubSpot CRM.',
    color: 'oklch(0.72 0.16 35)',
    dimBg: 'oklch(0.62 0.16 35 / 0.10)',
    dimBorder: 'oklch(0.62 0.16 35 / 0.28)',
    initial: 'H',
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Sync leads, opportunities, and activity logs from Salesforce.',
    color: 'oklch(0.65 0.18 240)',
    dimBg: 'oklch(0.52 0.18 240 / 0.10)',
    dimBorder: 'oklch(0.52 0.18 240 / 0.28)',
    initial: 'S',
  },
  {
    id: 'zoho',
    name: 'Zoho CRM',
    description: 'Pull sales pipelines and lead records from Zoho CRM.',
    color: 'oklch(0.65 0.16 145)',
    dimBg: 'oklch(0.52 0.16 145 / 0.10)',
    dimBorder: 'oklch(0.52 0.16 145 / 0.28)',
    initial: 'Z',
  },
]

function CRMSection({ connected, onConnect }: { connected: string | null; onConnect: (id: string) => void }) {
  return (
    <div
      style={{
        backgroundColor: '#0f1011',
        borderRadius: 'var(--r-lg)',
        border: '1px solid #23252a',
        overflow: 'hidden',
        boxShadow: 'rgba(0,0,0,0.4) 0px 2px 4px 0px',
      }}
    >
      <div style={{ padding: '1.5rem 1.75rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.5rem' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--r-sm)',
              background: AI.dimBg,
              border: `1px solid ${AI.dimBorder}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Database size={15} style={{ color: AI.blue }} />
          </div>
          <div>
            <h2 style={{ ...GEIST, fontWeight: 600, color: '#f7f8f8', fontSize: '1rem', letterSpacing: '-0.015em' }}>
              Or Connect Your CRM
            </h2>
            <p style={{ ...GEIST, fontSize: '0.8125rem', color: '#8a8f98' }}>
              Import leads, conversations, and sales information directly.
            </p>
          </div>
        </div>
      </div>

      <div style={{ padding: '1.25rem 1.75rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {CRM_LIST.map((crm) => {
          const isConnected = connected === crm.id
          return (
            <div
              key={crm.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--r-md)',
                border: isConnected ? `1.5px solid ${crm.dimBorder}` : '1px solid #23252a',
                backgroundColor: isConnected ? crm.dimBg : '#161718',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: crm.dimBg,
                    border: `1px solid ${crm.dimBorder}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span style={{ ...GEIST, fontSize: '0.875rem', fontWeight: 700, color: crm.color }}>
                    {crm.initial}
                  </span>
                </div>
                <div>
                  <p style={{ ...GEIST, fontWeight: 600, color: '#f7f8f8', fontSize: '0.875rem', marginBottom: '0.125rem' }}>
                    {crm.name}
                  </p>
                  <p style={{ ...GEIST, color: '#62666d', fontSize: '0.75rem', lineHeight: 1.5 }}>
                    {crm.description}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onConnect(isConnected ? '' : crm.id)}
                style={{
                  ...GEIST,
                  flexShrink: 0,
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--r-full)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  transition: 'all 0.18s',
                  border: isConnected ? `1px solid ${crm.dimBorder}` : `1px solid ${AI.dimBorder}`,
                  backgroundColor: isConnected ? crm.dimBg : 'transparent',
                  color: isConnected ? crm.color : AI.dimText,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                }}
              >
                {isConnected ? <><Check size={12} /> Connected</> : <>Connect</>}
              </button>
            </div>
          )
        })}

        {connected && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--r-sm)',
              background: AI.dimBg,
              border: `1px solid ${AI.dimBorder}`,
            }}
          >
            <Zap size={13} style={{ color: AI.blue, flexShrink: 0 }} />
            <p style={{ ...GEIST, fontSize: '0.8125rem', color: AI.dimText }}>
              <strong>CRM connected.</strong> The AI will import your leads and sales history automatically.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Manual Entry Form ────────────────────────────────────────────────────────

interface FormData {
  projectName: string
  location: string
  startingPrice: string
  propertyType: string
  amenities: string
}

const PROPERTY_TYPES = ['Apartment', 'Villa', 'Plotted Development', 'Commercial', 'Mixed Use']

function ManualEntryForm({
  data,
  onChange,
}: {
  data: FormData
  onChange: (d: FormData) => void
}) {
  const set = (key: keyof FormData) => (val: string) => onChange({ ...data, [key]: val })

  const inputStyle: React.CSSProperties = {
    ...GEIST,
    width: '100%',
    padding: '0.6875rem 0.875rem',
    borderRadius: 'var(--r-sm)',
    border: '1.5px solid #23252a',
    backgroundColor: '#161718',
    color: '#f7f8f8',
    fontSize: '0.9375rem',
    outline: 'none',
    transition: 'border-color 0.15s, box-shadow 0.15s',
    colorScheme: 'dark',
  }

  const labelStyle: React.CSSProperties = {
    ...GEIST,
    fontSize: '0.8125rem',
    fontWeight: 500,
    color: '#8a8f98',
    marginBottom: '0.375rem',
    display: 'block',
  }

  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = AI.blue
    e.currentTarget.style.boxShadow = AI.glow
  }
  const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = '#23252a'
    e.currentTarget.style.boxShadow = 'none'
  }

  return (
    <div
      style={{
        backgroundColor: '#0f1011',
        borderRadius: 'var(--r-lg)',
        border: '1px solid #23252a',
        overflow: 'hidden',
        boxShadow: 'rgba(0,0,0,0.4) 0px 2px 4px 0px',
      }}
    >
      <div style={{ padding: '1.5rem 1.75rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.25rem' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--r-sm)',
              background: AI.dimBg,
              border: `1px solid ${AI.dimBorder}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FileText size={15} style={{ color: AI.blue }} />
          </div>
          <div>
            <h2 style={{ ...GEIST, fontWeight: 600, color: '#f7f8f8', fontSize: '1rem', letterSpacing: '-0.015em' }}>
              Quick Project Setup
            </h2>
            <p style={{ ...GEIST, fontSize: '0.8125rem', color: '#8a8f98' }}>
              {"Don't have files ready? Add a few details and continue."}
            </p>
          </div>
        </div>
      </div>

      <div style={{ padding: '1.25rem 1.75rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
          <div>
            <label style={labelStyle}>
              <Building2 size={12} style={{ color: '#62666d', marginRight: '0.375rem', verticalAlign: 'middle' }} />
              Project Name
            </label>
            <input
              type="text"
              placeholder="e.g. Emerald Heights"
              value={data.projectName}
              onChange={(e) => set('projectName')(e.target.value)}
              style={inputStyle}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>
              <MapPin size={12} style={{ color: '#62666d', marginRight: '0.375rem', verticalAlign: 'middle' }} />
              Location
            </label>
            <input
              type="text"
              placeholder="e.g. Pune, Maharashtra"
              value={data.location}
              onChange={(e) => set('location')(e.target.value)}
              style={inputStyle}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
          <div>
            <label style={labelStyle}>
              <DollarSign size={12} style={{ color: '#62666d', marginRight: '0.375rem', verticalAlign: 'middle' }} />
              Starting Price
            </label>
            <input
              type="text"
              placeholder="e.g. ₹65 Lakhs"
              value={data.startingPrice}
              onChange={(e) => set('startingPrice')(e.target.value)}
              style={inputStyle}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>
              <Home size={12} style={{ color: '#62666d', marginRight: '0.375rem', verticalAlign: 'middle' }} />
              Property Type
            </label>
            <div style={{ position: 'relative' }}>
              <select
                value={data.propertyType}
                onChange={(e) => set('propertyType')(e.target.value)}
                style={{
                  ...inputStyle,
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  paddingRight: '2.25rem',
                  cursor: 'pointer',
                }}
                onFocus={focusStyle}
                onBlur={blurStyle}
              >
                <option value="">Select type…</option>
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <ChevronDown
                size={14}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#62666d',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>

        <div>
          <label style={labelStyle}>
            <Star size={12} style={{ color: '#62666d', marginRight: '0.375rem', verticalAlign: 'middle' }} />
            Key Amenities
          </label>
          <textarea
            placeholder="e.g. Swimming pool, gym, 24/7 security, clubhouse, covered parking…"
            value={data.amenities}
            onChange={(e) => set('amenities')(e.target.value)}
            rows={3}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 } as React.CSSProperties}
            onFocus={focusStyle as React.FocusEventHandler<HTMLTextAreaElement>}
            onBlur={blurStyle as React.FocusEventHandler<HTMLTextAreaElement>}
          />
        </div>

        <p style={{ ...GEIST, fontSize: '0.75rem', color: '#62666d', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ color: AI.muted }}>⬤</span>
          You can always add more information later.
        </p>
      </div>
    </div>
  )
}

// ─── AI Assistant Panel ───────────────────────────────────────────────────────

const AI_TIPS = [
  { icon: FileText,   text: 'Upload a brochure to auto-fill project details instantly.' },
  { icon: Database,   text: 'CRM integration helps train your AI faster with real lead data.' },
  { icon: Clock,      text: 'Most users complete setup in under 2 minutes.' },
  { icon: Brain,      text: 'The more information you provide, the smarter your AI becomes.' },
  { icon: Sparkles,   text: 'Your AI agent will go live as soon as training is complete.' },
]

function AIPanel() {
  const [activeTip, setActiveTip] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActiveTip((prev) => (prev + 1) % AI_TIPS.length), 3500)
    return () => clearInterval(t)
  }, [])

  return (
    <div
      style={{
        backgroundColor: '#0f1011',
        borderRadius: 'var(--r-lg)',
        border: `1.5px solid ${AI.dimBorder}`,
        boxShadow: AI.glow,
        overflow: 'hidden',
        position: 'sticky',
        top: '5rem',
      }}
    >
      {/* Panel header */}
      <div
        style={{
          background: AI.gradient,
          padding: '1.25rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.625rem',
        }}
      >
        <div style={{ position: 'relative', width: '32px', height: '32px', flexShrink: 0 }}>
          <div
            style={{
              position: 'absolute',
              inset: '-4px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              animation: 'demo-pulse-ring 2.5s ease-out infinite',
            }}
          />
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <Brain size={16} style={{ color: '#fff' }} />
          </div>
        </div>
        <div>
          <h3 style={{ ...GEIST, fontWeight: 600, color: '#fff', fontSize: '0.9375rem', letterSpacing: '-0.01em' }}>
            AI Setup Assistant
          </h3>
          <p style={{ ...GEIST, color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem' }}>
            Guided tips for faster setup
          </p>
        </div>
      </div>

      {/* Tips */}
      <div style={{ padding: '1.25rem 1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
          {AI_TIPS.map((tip, i) => {
            const Icon = tip.icon
            const isActive = i === activeTip
            return (
              <div
                key={i}
                onClick={() => setActiveTip(i)}
                style={{
                  display: 'flex',
                  gap: '0.75rem',
                  padding: '0.75rem 0.875rem',
                  borderRadius: 'var(--r-sm)',
                  background: isActive ? AI.dimBg : 'transparent',
                  border: isActive ? `1px solid ${AI.dimBorder}` : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '6px',
                    background: isActive ? AI.gradient : '#161718',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'background 0.25s',
                  }}
                >
                  <Icon size={13} style={{ color: isActive ? '#fff' : '#62666d' }} />
                </div>
                <p
                  style={{
                    ...GEIST,
                    fontSize: '0.8125rem',
                    color: isActive ? AI.dimText : '#62666d',
                    lineHeight: 1.55,
                    transition: 'color 0.25s',
                  }}
                >
                  {tip.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Progress dots */}
      <div style={{ padding: '0 1.5rem 1.25rem', display: 'flex', gap: '0.3125rem' }}>
        {AI_TIPS.map((_, i) => (
          <div
            key={i}
            style={{
              flex: i === activeTip ? 2 : 1,
              height: '3px',
              borderRadius: '2px',
              background: i === activeTip ? AI.gradient : '#23252a',
              transition: 'flex 0.4s, background 0.4s',
            }}
          />
        ))}
      </div>

      {/* Stats */}
      <div
        style={{
          margin: '0 1.5rem 1.25rem',
          padding: '1rem',
          borderRadius: 'var(--r-sm)',
          background: AI.dimBg,
          border: `1px solid ${AI.dimBorder}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Sparkles size={13} style={{ color: AI.blue, flexShrink: 0 }} />
          <span style={{ ...LABEL, color: AI.dimText, fontSize: '0.5625rem' }}>AI Training Stats</span>
        </div>
        {[
          { label: 'Avg. setup time',    value: '< 2 min' },
          { label: 'Response accuracy',  value: '94%' },
          { label: 'Leads handled / day', value: '200+' },
        ].map(({ label, value }) => (
          <div
            key={label}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBlock: '0.3125rem' }}
          >
            <span style={{ ...GEIST, fontSize: '0.75rem', color: '#62666d' }}>{label}</span>
            <span style={{ ...GEIST, fontSize: '0.8125rem', fontWeight: 600, color: AI.blue }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Sticky Bottom Action Bar ─────────────────────────────────────────────────

function StickyBar({
  files,
  connected,
  formData,
}: {
  files: UploadedFile[]
  connected: string | null
  formData: FormData
}) {
  const hasAnyInput =
    files.length > 0 ||
    !!connected ||
    !!(formData.projectName && formData.location)

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        backgroundColor: 'rgba(8,9,10,0.95)',
        borderTop: '1px solid #23252a',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        padding: '1rem clamp(1.25rem, 4vw, 3rem)',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.5)',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <Link
          href="/demo"
          style={{
            ...GEIST,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            color: '#62666d',
            fontSize: '0.8125rem',
            padding: '0.6875rem 1rem',
            borderRadius: 'var(--r-full)',
            border: '1px solid #23252a',
            transition: 'color 0.15s, border-color 0.15s',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = '#8a8f98'
            el.style.borderColor = '#383b3f'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = '#62666d'
            el.style.borderColor = '#23252a'
          }}
        >
          <ArrowLeft size={13} />
          Previous Step
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            style={{
              ...GEIST,
              background: 'none',
              color: '#62666d',
              fontSize: '0.8125rem',
              padding: '0.6875rem 1rem',
              cursor: 'pointer',
              borderRadius: 'var(--r-full)',
              border: '1px solid #23252a',
              transition: 'color 0.15s, border-color 0.15s',
            } as React.CSSProperties}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.color = '#8a8f98'
              el.style.borderColor = '#383b3f'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.color = '#62666d'
              el.style.borderColor = '#23252a'
            }}
          >
            Use Sample Project Instead
          </button>

          <a
            href={hasAnyInput ? '/demo/processing' : '#'}
            style={{
              ...GEIST,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: hasAnyInput ? '#e4f222' : '#161718',
              color: hasAnyInput ? '#08090a' : '#62666d',
              border: hasAnyInput ? 'none' : '1px solid #23252a',
              fontSize: '0.8125rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              padding: '0.75rem 1.75rem',
              borderRadius: 'var(--r-full)',
              cursor: hasAnyInput ? 'pointer' : 'default',
              boxShadow: hasAnyInput ? '0 0 24px rgba(228,242,34,0.25)' : 'none',
              transition: 'opacity 0.2s, box-shadow 0.2s',
            } as React.CSSProperties}
            onMouseEnter={(e) => {
              if (hasAnyInput) (e.currentTarget as HTMLAnchorElement).style.opacity = '0.90'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.opacity = '1'
            }}
          >
            Start AI Training
            {hasAnyInput && <ArrowRight size={14} />}
          </a>
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function UploadStep() {
  const [files, setFiles]       = useState<UploadedFile[]>([])
  const [connectedCRM, setCRM]  = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>({
    projectName: '',
    location: '',
    startingPrice: '',
    propertyType: '',
    amenities: '',
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#08090a',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1), transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <DemoNav />
      <ProgressBar />
      <HeroSection />

      <main
        style={{
          maxWidth: '72rem',
          marginInline: 'auto',
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          paddingTop: '2.5rem',
          paddingBottom: '8rem',
        }}
      >
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', alignItems: 'start' }}
          className="upload-layout"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <UploadZone files={files} onFiles={setFiles} />
            <CRMSection connected={connectedCRM} onConnect={(id) => setCRM(id || null)} />
            <ManualEntryForm data={formData} onChange={setFormData} />
          </div>
          <AIPanel />
        </div>
      </main>

      <StickyBar files={files} connected={connectedCRM} formData={formData} />
    </div>
  )
}
