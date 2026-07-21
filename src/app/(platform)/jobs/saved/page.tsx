'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const savedJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$150k - $200k',
    aiMatch: 94,
    savedDate: '2026-07-18',
    logo: '🏢',
  },
  {
    id: '2',
    title: 'AI Engineer',
    company: 'InnovateLabs',
    location: 'Remote',
    type: 'Full-time',
    salary: '$180k - $250k',
    aiMatch: 87,
    savedDate: '2026-07-15',
    logo: '🤖',
  },
  {
    id: '3',
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$120k - $160k',
    aiMatch: 82,
    savedDate: '2026-07-12',
    logo: '🚀',
  },
]

export default function SavedJobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Saved Jobs 🔖</h1>
        <p className="text-text-secondary">Jobs you&apos;ve saved for later review</p>
      </div>

      {savedJobs.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-12 rounded-2xl bg-surface border border-border text-center"
        >
          <div className="text-6xl mb-4">🔖</div>
          <h3 className="text-xl font-bold text-text mb-2">No saved jobs yet</h3>
          <p className="text-text-secondary mb-4">Start browsing jobs and save the ones you&apos;re interested in</p>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-gradient font-semibold"
          >
            Browse Jobs
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {savedJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 
                                flex items-center justify-center text-2xl">
                  {job.logo}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link href={`/jobs/${job.id}`} className="text-lg font-bold text-text hover:text-primary transition-colors">
                        {job.title}
                      </Link>
                      <div className="text-sm text-text-secondary">{job.company} • {job.location}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-success/10 text-success text-sm font-semibold">
                        {job.aiMatch}% Match
                      </span>
                      <button className="p-2 rounded-lg hover:bg-error/10 text-text-secondary hover:text-error transition-colors">
                        🗑
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">
                      {job.type}
                    </span>
                    <span className="text-sm text-text-secondary">{job.salary}</span>
                    <span className="text-xs text-text-secondary">Saved {job.savedDate}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                <Link
                  href={`/jobs/${job.id}`}
                  className="flex-1 py-2.5 rounded-xl btn-gradient text-center text-sm font-semibold"
                >
                  View Details
                </Link>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all text-sm font-semibold"
                >
                  Apply Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
