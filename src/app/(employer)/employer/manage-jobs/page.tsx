'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Job {
  id: string
  title: string
  status: string
  applicationsCount: number
  views: number
  createdAt: string
  salaryMin: number | null
  salaryMax: number | null
  salaryCurrency: string
  jobType: string
  remoteType: string
  company: {
    name: string
    logoUrl: string | null
  }
}

const statusColors: Record<string, string> = {
  ACTIVE: 'bg-success/10 text-success',
  PAUSED: 'bg-warning/10 text-warning',
  CLOSED: 'bg-text-secondary/10 text-text-secondary',
  DRAFT: 'bg-primary/10 text-primary',
}

export default function ManageJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchJobs = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/jobs')
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch jobs')
      }
      
      setJobs(data.jobs || [])
    } catch (err) {
      console.error('Fetch jobs error:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  const handleDelete = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this job?')) {
      return
    }

    try {
      const response = await fetch(`/api/jobs?id=${jobId}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete job')
      }

      // Remove the job from the list
      setJobs(prev => prev.filter(job => job.id !== jobId))
    } catch (err) {
      console.error('Delete job error:', err)
      setError(err instanceof Error ? err.message : 'Failed to delete job')
    }
  }

  const handleStatusChange = async (jobId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update job status')
      }

      // Update the job in the list
      setJobs(prev => prev.map(job => 
        job.id === jobId ? { ...job, status: newStatus } : job
      ))
    } catch (err) {
      console.error('Update job status error:', err)
      setError(err instanceof Error ? err.message : 'Failed to update job status')
    }
  }

  const filteredJobs = jobs.filter(job => 
    filter === 'all' || job.status === filter.toUpperCase()
  )

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text">Manage Jobs 💼</h1>
            <p className="text-text-secondary">Track and manage your job listings</p>
          </div>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 rounded-2xl bg-surface border border-border animate-pulse">
              <div className="h-6 bg-background rounded w-1/3 mb-4" />
              <div className="h-4 bg-background rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Manage Jobs 💼</h1>
          <p className="text-text-secondary">Track and manage your job listings</p>
        </div>
        <motion.a
          href="/employer/post-job"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-gradient px-6 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
        >
          <span>+</span> Post New Job
        </motion.a>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2">
        {['all', 'Active', 'Paused', 'Closed', 'Draft'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${filter === f
                ? 'bg-secondary text-white'
                : 'bg-surface text-text-secondary hover:bg-surface-hover'}`}
          >
            {f === 'all' ? 'All Jobs' : f}
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredJobs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-12 rounded-2xl bg-surface border border-border text-center"
            >
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-lg font-bold text-text mb-2">No jobs found</h3>
              <p className="text-text-secondary mb-4">
                {filter === 'all' 
                  ? "You haven't posted any jobs yet." 
                  : `No jobs with status "${filter}" found.`}
              </p>
              <a
                href="/employer/post-job"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-gradient font-semibold"
              >
                <span>+</span> Post Your First Job
              </a>
            </motion.div>
          ) : (
            filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-surface border border-border hover:border-secondary/30 
                           transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-text">{job.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[job.status] || ''}`}>
                        {job.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                      {job.salaryMin && job.salaryMax && (
                        <span>💰 ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}</span>
                      )}
                      <span>📋 {job.jobType}</span>
                      {job.remoteType === 'REMOTE' && <span className="text-secondary">🌍 Remote</span>}
                      <span>📅 {new Date(job.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold gradient-text">{job.applicationsCount}</div>
                      <div className="text-xs text-text-secondary">Applicants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold gradient-text">{job.views}</div>
                      <div className="text-xs text-text-secondary">Views</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <motion.a
                      href={`/employer/manage-jobs/edit/${job.id}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 rounded-xl border border-border hover:border-secondary/30 transition-colors"
                    >
                      <svg className="w-5 h-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </motion.a>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleStatusChange(job.id, job.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE')}
                      className="p-2 rounded-xl border border-border hover:border-secondary/30 transition-colors"
                    >
                      <svg className="w-5 h-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {job.status === 'ACTIVE' ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        )}
                      </svg>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(job.id)}
                      className="p-2 rounded-xl border border-border hover:border-error/30 text-error transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
