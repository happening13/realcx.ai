import { trackEvent } from './analytics'

// Single source of truth for the Cal.com "Book a Demo" booking widget.
// Booking page: https://cal.com/happening/30min
export const CAL_LINK = 'happening/30min'

export const CAL_NAMESPACE = 'book-demo'

export const CAL_CONFIG = {
  layout: 'month_view',
} as const

/**
 * Spread onto any button/anchor to make it open the Cal.com "Book a Demo"
 * modal via the element-click embed (wired up once by <CalEmbedInit />).
 * `location` is a short label identifying which CTA was clicked, for analytics.
 *
 *   <button {...getCalTriggerProps('hero')} style={...}>Book a Demo</button>
 */
export function getCalTriggerProps(location: string) {
  return {
    type: 'button' as const,
    'data-cal-link': CAL_LINK,
    'data-cal-namespace': CAL_NAMESPACE,
    'data-cal-config': JSON.stringify(CAL_CONFIG),
    onClick: () => trackEvent('book_demo_cta_click', { location }),
  }
}
