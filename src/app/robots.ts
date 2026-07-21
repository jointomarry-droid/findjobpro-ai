import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://findjobpro.ai'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/dashboard', '/settings', '/employer'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
