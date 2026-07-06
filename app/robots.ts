import type { MetadataRoute } from 'next'

const SITE_URL = 'https://realcx.ai'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/pitch'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
