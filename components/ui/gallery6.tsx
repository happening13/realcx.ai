"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"

const COSMOS: React.CSSProperties = {
  fontFamily: 'var(--font-instrument-sans), "Instrument Sans", sans-serif',
}

interface UseCaseItem {
  id: string
  tag: string
  title: string
  body: string
  image: string
  metrics: { val: string; label: string }[]
}

interface Gallery6Props {
  heading?: ReactNode
  subheading?: string
  items: UseCaseItem[]
}

export function Gallery6({ heading, subheading, items }: Gallery6Props) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  useEffect(() => {
    if (!carouselApi) return
    const update = () => {
      setCanScrollPrev(carouselApi.canScrollPrev())
      setCanScrollNext(carouselApi.canScrollNext())
    }
    update()
    carouselApi.on("select", update)
    return () => { carouselApi.off("select", update) }
  }, [carouselApi])

  const btnBase: React.CSSProperties = {
    width: '38px', height: '38px', borderRadius: '50%',
    border: '1px solid rgba(26,39,68,0.15)',
    background: '#FFFFFF',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', flexShrink: 0,
    transition: 'background 0.2s, border-color 0.2s, opacity 0.2s',
  }

  return (
    <div>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p style={{ ...COSMOS, fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A86C', marginBottom: '0.875rem' }}>
            Use Cases
          </p>
          <h2 style={{ ...COSMOS, fontWeight: 400, color: '#1A2744', lineHeight: 1.08, letterSpacing: '-0.03em', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', margin: 0 }}>
            {heading}
          </h2>
          {subheading && (
            <p style={{ ...COSMOS, fontSize: '16px', color: '#374766', lineHeight: 1.6, marginTop: '0.75rem' }}>{subheading}</p>
          )}
        </div>
        {/* Nav arrows */}
        <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
          <button
            onClick={() => carouselApi?.scrollPrev()}
            disabled={!canScrollPrev}
            style={{ ...btnBase, opacity: canScrollPrev ? 1 : 0.35 }}
            aria-label="Previous"
          >
            <ArrowLeft size={16} color="#1A2744" />
          </button>
          <button
            onClick={() => carouselApi?.scrollNext()}
            disabled={!canScrollNext}
            style={{ ...btnBase, opacity: canScrollNext ? 1 : 0.35 }}
            aria-label="Next"
          >
            <ArrowRight size={16} color="#1A2744" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div style={{ marginInline: 'calc(var(--section-px, 2rem) * -1)', paddingInline: 'var(--section-px, 2rem)' }}>
        <Carousel setApi={setCarouselApi} opts={{ align: 'start', dragFree: true }}>
          <CarouselContent className="-ml-5">
            {items.map((item) => (
              <CarouselItem key={item.id} className="pl-5 md:basis-[420px] basis-[85vw]">
                <div style={{
                  background: 'rgba(26,39,68,0.04)',
                  border: '1px solid rgba(26,39,68,0.08)',
                  borderRadius: '24px',
                  padding: '5px',
                  height: '100%',
                }}>
                  <div style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}>
                    {/* Image */}
                    <div style={{ aspectRatio: '3/2', overflow: 'hidden', flexShrink: 0 }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', transition: 'transform 0.4s cubic-bezier(0.32,0.72,0,1)' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)' }}
                        onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }}
                      />
                    </div>
                    {/* Content */}
                    <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <span style={{ ...COSMOS, fontSize: '10px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A86C', marginBottom: '0.625rem', display: 'block' }}>
                        {item.tag}
                      </span>
                      <h3 style={{ ...COSMOS, fontWeight: 600, color: '#1A2744', fontSize: '1.0625rem', letterSpacing: '-0.02em', marginBottom: '0.625rem', lineHeight: 1.3 }}>
                        {item.title}
                      </h3>
                      <p style={{ ...COSMOS, fontSize: '14px', color: '#374766', lineHeight: 1.65, flex: 1 }}>
                        {item.body}
                      </p>
                      {/* Metrics */}
                      <div style={{ display: 'flex', gap: '2rem', paddingTop: '1.25rem', marginTop: '1.25rem', borderTop: '1px solid rgba(26,39,68,0.07)' }}>
                        {item.metrics.map(m => (
                          <div key={m.label}>
                            <div style={{ ...COSMOS, fontSize: '1.375rem', fontWeight: 700, color: '#1A2744', lineHeight: 1, letterSpacing: '-0.03em' }}>{m.val}</div>
                            <div style={{ ...COSMOS, fontSize: '11px', color: '#7A8AA6', marginTop: '3px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  )
}
