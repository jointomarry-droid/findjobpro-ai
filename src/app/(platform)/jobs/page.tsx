'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useJobs } from '@/hooks'
import { JobsPageSkeleton } from '@/components/skeletons'

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Remote', value: 'remote' },
  { label: 'Full-time', value: 'fulltime' },
  { label: 'High Match', value: 'highmatch' },
]

export default function JobsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  
  const { data: jobs, isLoading, error } = useJobs({ search: searchQuery })

  if (isLoading) {
    return <JobsPageSkeleton />
  }

  const filteredJobs = (jobs || []).filter(job => {
    if (selectedFilter === 'remote') return job.type === 'Remote'
    if (selectedFilter === 'fulltime') return job.type === 'Full-time'
    if (selectedFilter === 'highmatch') return (job.matchScore || 0) >= 90
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Find Your Dream Job 💼</h1>
        <p className="text-text-secondary">
          AI-matched opportunities based on your skills and preferences
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Bar */}
        <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl bg-surface border border-border">
          <svg className="w-5 h-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jobs by title, skill, or company..."
            className="flex-1 bg-transparent border-none outline-none text-text"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setSelectedFilter(filter.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${selectedFilter === filter.value
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-secondary hover:bg-surface-hover'}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error">
          Failed to load jobs. Please try again later.
        </div>
      )}

      {/* Job Listings */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-surface border border-border 
                         hover:border-primary/30 transition-all cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Company Logo */}
                <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center text-3xl">
                  {job.companyLogo}
                </div>

                {/* Job Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-text">{job.title}</h3>
                      <p className="text-text-secondary">{job.company} · {job.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text">{job.matchScore || 85}%</div>
                      <div className="text-xs text-text-secondary">Match</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <span className="text-sm font-medium text-success">{job.salary}</span>
                    <span className="text-sm text-text-secondary">·</span>
                    <span className="text-sm text-text-secondary">{job.type}</span>
                    {job.location === 'Remote' && (
                      <>
                        <span className="text-sm text-text-secondary">·</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                          🌍 Remote
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {(job.requirements || []).slice(0, 3).map((skill) => (
                      <span key={skill} className="text-xs px-3 py-1 rounded-full bg-surface-hover text-text-secondary">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 md:flex-row md:items-center">
                  <span className="text-xs text-text-secondary">{job.postedAt}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-gradient px-6 py-2 rounded-xl text-sm font-semibold"
                  >
                    Apply Now
                  </motion.button>
                  <button className="p-2 rounded-xl border border-border hover:border-primary/30 transition-colors">
                    <svg className="w-5 h-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredJobs.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-text">No jobs found</h3>
            <p className="text-text-secondary">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
