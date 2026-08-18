'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const F = "'HelveticaNowDisplay', var(--font-inter), 'Inter', ui-sans-serif, system-ui, sans-serif"

const CITIES = [
  { name: 'USA',                  country: 'United States',          img: '/USA.png'       },
  { name: 'India',                country: 'Hyderabad & Bengaluru',  img: '/Bengaluru.jpg' },
  { name: 'United Arab Emirates', country: 'Dubai',                  img: '/Dubai.jpg'     },
]

const GLOBE_REGIONS = [
  {
    flag: '🇺🇸',
    country: 'United States',
    phone: '+1 347 688 9495',
    tel: 'tel:+13476889495',
    offices: [
      { type: 'Global HQ, Edison, NJ', lines: ['Remington Dr', 'Edison, NJ 08820'] },
      { type: 'New York Office',         lines: ['450 Lexington Ave', 'New York, NY 10017'] },
    ],
    regional: ['Boston, MA', 'San Antonio, TX', 'San Francisco, CA'],
  },
  {
    flag: '🇮🇳',
    country: 'India',
    phone: '+91 81063 55111',
    tel: 'tel:+918106355111',
    offices: [
      { type: 'India HQ',         lines: ['#826-827, Meenakshi Tech Park', 'Gachibowli, Hyderabad'] },
      { type: 'Bengaluru Office', lines: ['20th Cross, 20th Main', 'Sahakar Nagar, Bengaluru'] },
    ],
  },
  {
    flag: '🇦🇪',
    country: 'United Arab Emirates',
    phone: '+91 81063 55111',
    tel: 'tel:+918106355111',
    offices: [
      { type: 'UAE Office', lines: ['The Offices 4, One Central', 'Dubai World Trade Center'] },
    ],
  },
]

export default function MarketSection() {
  return (
    <section id="markets" style={{ backgroundColor: '#000d10', padding: 0 }}>

      {/* City image panels */}
      <div className="rr-market-cols" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr 1fr 1fr', minHeight: '72vh' }}>

        {/* Editorial panel */}
        <div style={{
          backgroundColor: '#0f0f1c',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 48px',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div>
            <p style={{ fontFamily: F, fontSize: 17, fontWeight: 400, color: '#8e8e95', letterSpacing: '0.2px', textTransform: 'uppercase', margin: '0 0 24px' }}>
              Markets
            </p>
            <h2 style={{
              fontFamily: F, fontSize: 'clamp(2rem, 2.6vw, 2.75rem)',
              fontWeight: 700, color: '#ffffff',
              letterSpacing: '-0.02em', lineHeight: 1.09,
              margin: 0,
            }}>
              Serving builders across three markets.
            </h2>
          </div>
          <p style={{ fontFamily: F, fontSize: 17, color: '#8e8e95', lineHeight: 1.61, margin: 0 }}>
            USA. India. UAE. Three markets where leads move fast and deals close on trust.
          </p>
        </div>

        {/* City panels */}
        {CITIES.map((city) => (
          <motion.div
            key={city.name}
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="rr-market-city"
            style={{ position: 'relative', overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,0.06)' }}
          >
            <motion.div
              variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Image src={city.img} alt={`${city.country} skyline`} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
            </motion.div>
            <motion.div
              variants={{ rest: { opacity: 0.3 }, hover: { opacity: 1 } }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,13,16,0.88) 0%, rgba(0,13,16,0.1) 55%, transparent 100%)' }}
            />
            <motion.div
              variants={{ rest: { y: 24, opacity: 0 }, hover: { y: 0, opacity: 1 } }}
              transition={{ duration: 0.38, ease: [0.25, 1, 0.5, 1] }}
              style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px 32px 36px' }}
            >
              <p style={{ fontFamily: F, fontSize: 'clamp(1.5rem, 2vw, 2rem)', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.09, margin: 0 }}>
                {city.name}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Office cards — light background */}
      <div style={{ backgroundColor: '#ffffff', padding: '80px 2rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="rr-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, backgroundColor: 'rgba(0,13,16,0.08)' }}>
            {GLOBE_REGIONS.map((region, ri) => (
              <motion.div
                key={region.country}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: ri * 0.1, ease: [0.25, 1, 0.5, 1] }}
                style={{ backgroundColor: '#ffffff', padding: '36px 32px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,13,16,0.08)' }}>
                  <span style={{ fontSize: 22 }}>{region.flag}</span>
                  <span style={{ fontFamily: F, fontSize: 17, fontWeight: 700, color: '#000d10', letterSpacing: '-0.01em' }}>{region.country}</span>
                </div>
                <a href={region.tel} style={{ fontFamily: F, fontSize: 14, fontWeight: 600, color: '#bc7155', textDecoration: 'none', display: 'block', marginBottom: 24, transition: 'opacity 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}>
                  {region.phone}
                </a>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {region.offices.map((office, oi) => (
                    <div key={office.type} style={{ ...(oi > 0 ? { paddingTop: 20, borderTop: '1px solid rgba(0,13,16,0.07)' } : {}) }}>
                      <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: '#bc7155', letterSpacing: '0.09em', textTransform: 'uppercase', margin: '0 0 8px' }}>{office.type}</p>
                      {office.lines.map((line, li) => (
                        <p key={li} style={{ fontFamily: F, fontSize: 14, color: '#8e8e95', lineHeight: 1.55, margin: li === 0 ? 0 : '2px 0 0' }}>{line}</p>
                      ))}
                    </div>
                  ))}
                  {region.regional && (
                    <div style={{ paddingTop: 20, borderTop: '1px solid rgba(0,13,16,0.07)' }}>
                      <p style={{ fontFamily: F, fontSize: 11, fontWeight: 700, color: '#bc7155', letterSpacing: '0.09em', textTransform: 'uppercase', margin: '0 0 12px' }}>Regional Presence</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {region.regional.map(city => (
                          <span key={city} style={{ fontFamily: F, fontSize: 12, color: '#8e8e95', padding: '4px 12px', borderRadius: 1000, border: '1px solid rgba(0,13,16,0.12)' }}>{city}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}
