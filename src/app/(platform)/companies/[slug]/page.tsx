'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { JobCardSkeleton } from '@/components/skeletons'

interface CompanyData {
  id: string
  name: string
  slug: string
  description?: string
  logoUrl?: string
  coverUrl?: string
  website?: string
  industry?: string
  companySize?: string
  foundedYear?: number
  headquartersCity?: string
  headquartersCountry?: string
  verified: boolean
  rating?: number
  reviewCount: number
  _count: { jobs: number }
  jobs: Array<{
    id: string
    title: string
    slug: string
    jobType: string
    city?: string
    country?: string
  }>
}

export default function CompanyDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [company, setCompany] = useState<CompanyData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (slug) fetchCompany()
  }, [slug])

  const fetchCompany = async () => {
    try {
      const response = await fetch(`/api/companies?slug=${slug}`)
      if (response.ok) {
        const data = await response.json()
        setCompany(data.company)
      } else {
        setError(true)
      }
    } catch (err) {
      console.error('Failed to fetch company:', err)
      setError(true)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-4 w-32 bg-border rounded animate-pulse" />
        <div className="p-6 rounded-2xl bg-surface border border-border animate-pulse">
          <div className="h-20 bg-background rounded-xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-40 bg-surface rounded-2xl animate-pulse" />
            <div className="h-40 bg-surface rounded-2xl animate-pulse" />
          </div>
          <div>
            <div className="h-60 bg-surface rounded-2xl animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !company) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">🏢</div>
        <h2 className="text-xl font-bold text-text">Company not found</h2>
        <p className="text-text-secondary mt-2">The company you're looking for doesn't exist.</p>
        <Link href="/companies" className="mt-4 inline-block px-6 py-3 rounded-xl btn-gradient font-semibold">
          Browse Companies
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        <Link href="/jobs" className="hover:text-primary transition-colors">Jobs</Link>
        <span>›</span>
        <Link href="/companies" className="hover:text-primary transition-colors">Companies</Link>
        <span>›</span>
        <span className="text-text">{company.name}</span>
      </div>

      {/* Company Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 
                          flex items-center justify-center text-4xl overflow-hidden">
            {company.logoUrl ? (
              <img src={company.logoUrl} alt={company.name} className="w-full h-full object-cover" />
            ) : (
              '🏢'
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-text">{company.name}</h1>
              {company.verified && (
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  ✓ Verified
                </span>
              )}
            </div>
            {company.industry && (
              <div className="text-text-secondary">{company.industry}</div>
            )}
            <div className="flex items-center gap-4 mt-3 text-sm text-text-secondary flex-wrap">
              {company.headquartersCity && <span>📍 {company.headquartersCity}{company.headquartersCountry ? `, ${company.headquartersCountry}` : ''}</span>}
              {company.companySize && <span>👥 {company.companySize} employees</span>}
              <span>💼 {company._count.jobs} open positions</span>
              {company.foundedYear && <span>📅 Founded {company.foundedYear}</span>}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* About */}
          {company.description && (
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h2 className="text-lg font-bold text-text mb-4">About {company.name}</h2>
              <div className="text-text-secondary whitespace-pre-line leading-relaxed">
                {company.description}
              </div>
            </div>
          )}

          {/* Open Positions */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">Open Positions ({company.jobs.length})</h2>
            <div className="space-y-3">
              {company.jobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-background border border-border"
                >
                  <div>
                    <div className="font-medium text-text">{job.title}</div>
                    <div className="text-sm text-text-secondary">
                      {job.jobType} • {job.city || job.country || 'Remote'}
                    </div>
                  </div>
                  <Link
                    href={`/jobs/${job.id}`}
                    className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium 
                               hover:bg-primary/20 transition-colors"
                  >
                    View
                  </Link>
                </motion.div>
              ))}
              {company.jobs.length === 0 && (
                <p className="text-text-secondary text-center py-4">No open positions at the moment</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Company Stats */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h3 className="font-bold text-text mb-4">Company Stats</h3>
            <div className="space-y-3">
              {company.industry && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Industry</span>
                  <span className="text-text font-medium">{company.industry}</span>
                </div>
              )}
              {company.companySize && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Company Size</span>
                  <span className="text-text font-medium">{company.companySize}</span>
                </div>
              )}
              {company.headquartersCity && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Headquarters</span>
                  <span className="text-text font-medium">{company.headquartersCity}</span>
                </div>
              )}
              {company.website && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Website</span>
                  <a href={company.website} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    Visit ↗
                  </a>
                </div>
              )}
              {company.rating && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Rating</span>
                  <span className="text-text font-medium">⭐ {Number(company.rating).toFixed(1)} ({company.reviewCount})</span>
                </div>
              )}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-xl btn-gradient font-semibold"
          >
            Follow Company
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
