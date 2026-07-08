// Minimal, vendor-agnostic event tracking. No analytics SDK is wired into
// this project yet — this pushes to `window.dataLayer` (the convention
// Google Tag Manager / GA4 and most tag managers already read) and fires a
// matching CustomEvent on `window`, so whichever analytics tool is added
// later can hook in without touching call sites.
export type AnalyticsEventName = 'book_demo_cta_click' | 'book_demo_modal_open'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export function trackEvent(name: AnalyticsEventName, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return

  try {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: name, ...params })
  } catch {}

  try {
    window.dispatchEvent(new CustomEvent(name, { detail: params }))
  } catch {}

  if (process.env.NODE_ENV !== 'production') {
    console.debug(`[analytics] ${name}`, params)
  }
}
