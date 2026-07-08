'use client'

import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { CAL_NAMESPACE } from '@/lib/cal-config'
import { trackEvent } from '@/lib/analytics'

// Mounted once (in the root layout) to wire up Cal.com's "pop up via element
// click" embed globally: any element on any page with a matching
// data-cal-link/data-cal-namespace attribute pair will open the booking
// modal automatically — no per-button embed code needed.
export default function CalEmbedInit() {
  useEffect(() => {
    let cancelled = false

    ;(async function () {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE })
      if (cancelled) return

      cal('ui', {
        theme: 'light',
        styles: { branding: { brandColor: '#bc7155' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })

      cal('on', {
        action: 'linkReady',
        callback: () => trackEvent('book_demo_modal_open'),
      })
    })()

    return () => { cancelled = true }
  }, [])

  return null
}
