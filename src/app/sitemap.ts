import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://findjobpro.ai'

  const publicRoutes = [
    '',
    '/login',
    '/register',
    '/blog',
    '/help',
    '/jobs',
    '/companies',
    '/reviews',
    '/events',
    '/learn',
  ]

  const jobRoutes = [
    '/jobs/recommendations',
    '/jobs/saved',
    '/jobs/alerts',
  ]

  const companyRoutes = [
    '/companies/compare',
  ]

  const staticRoutes = publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  const jobItems = jobRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }))

  const companyItems = companyRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...jobItems, ...companyItems]
}
