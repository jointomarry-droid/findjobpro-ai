'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Company {
  id: string
  name: string
  slug: string
  logoUrl?: string
  industry?: string
  companySize?: string
  headquartersCity?: string
  headquartersCountry?: string
  verified: boolean
  description?: string
  _count: { jobs: number }
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('all')

  useEffect(() => {
    fetchCompanies()
  }, [])

  const fetchCompanies = async () => {
    try {
      const response = await fetch('/api/companies')
      if (response.ok) {
        const data = await response.json()
        setCompanies(data.companies || [])
      }
    } catch (error) {
      console.error('Failed to fetch companies:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filtered = companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase())
    const matchesIndustry = industry === 'all' || c.industry?.toLowerCase().includes(industry)
    return matchesSearch && matchesIndustry
  })

  const industries = ['all', ...new Set(companies.map(c => c.industry).filter(Boolean))]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-text">Companies 🏢</h1>
          <p className="text-text-secondary">Discover top companies hiring now</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="p-5 rounded-2xl bg-surface border border-border animate-pulse">
              <div className="h-14 bg-background rounded-xl mb-4" />
              <div className="h-4 bg-background rounded w-3/4 mb-2" />
              <div className="h-4 bg-background rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Companies 🏢</h1>
        <p className="text-text-secondary">Discover top companies hiring now</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-border bg-surface text-text 
                     focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <div className="flex gap-2 flex-wrap">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setIndustry(ind || 'all')}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                industry === ind
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
              }`}
            >
              {ind === 'all' ? 'All' : ind}
            </button>
          ))}
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((company, index) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 
                              flex items-center justify-center text-2xl">
                {company.logoUrl ? (
                  <img src={company.logoUrl} alt={company.name} className="w-full h-full object-cover rounded-xl" />
                ) : (
                  '🏢'
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-text">{company.name}</h3>
                  {company.verified && (
                    <span className="text-primary text-sm">✓</span>
                  )}
                </div>
                <div className="text-xs text-text-secondary">{company.industry || 'Technology'}</div>
              </div>
            </div>

            <p className="text-sm text-text-secondary mb-3 line-clamp-2">
              {company.description || 'Leading technology company'}
            </p>

            <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
              <span>📍 {company.headquartersCity || company.headquartersCountry || 'Remote'}</span>
              {company.companySize && <span>👥 {company.companySize}</span>}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-sm font-medium text-success">
                {company._count.jobs} open positions
              </span>
              <Link
                href={`/companies/${company.slug}`}
                className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium 
                           hover:bg-primary/20 transition-colors"
              >
                View Profile
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🏢</div>
          <h3 className="text-lg font-semibold text-text">No companies found</h3>
          <p className="text-text-secondary">Try adjusting your search filters</p>
        </div>
      )}
    </div>
  )
}
