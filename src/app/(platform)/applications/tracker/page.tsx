'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApplications } from '@/hooks'
import { ApplicationsSkeleton } from '@/components/skeletons'

const statusMap: Record<string, { bg: string; text: string; label: string }> = {
  SUBMITTED: { bg: 'bg-warning/10', text: 'text-warning', label: 'Submitted' },
  REVIEWED: { bg: 'bg-primary/10', text: 'text-primary', label: 'Reviewed' },
  SHORTLISTED: { bg: 'bg-primary/10', text: 'text-primary', label: 'Shortlisted' },
  INTERVIEW_SCHEDULED: { bg: 'bg-accent/10', text: 'text-accent', label: 'Interview' },
  INTERVIEWED: { bg: 'bg-accent/10', text: 'text-accent', label: 'Interviewed' },
  OFFERED: { bg: 'bg-success/10', text: 'text-success', label: 'Offered' },
  ACCEPTED: { bg: 'bg-success/10', text: 'text-success', label: 'Accepted' },
  REJECTED: { bg: 'bg-error/10', text: 'text-error', label: 'Rejected' },
  WITHDRAWN: { bg: 'bg-text-secondary/10', text: 'text-text-secondary', label: 'Withdrawn' },
}

export default function ApplicationTrackerPage() {
  const [filter, setFilter] = useState('all')
  const [selectedApp, setSelectedApp] = useState<string | null>(null)

  const { data: applications, isLoading, error } = useApplications()

  if (isLoading) {
    return <ApplicationsSkeleton />
  }

  const apps = applications || []
  const filtered = filter === 'all' 
    ? apps 
    : apps.filter(a => a.status === filter)

  const stats = [
    { label: 'Total', value: apps.length, emoji: '📋', filter: 'all' },
    { label: 'Submitted', value: apps.filter(a => a.status === 'SUBMITTED').length, emoji: '📨', filter: 'SUBMITTED' },
    { label: 'Interview', value: apps.filter(a => a.status === 'INTERVIEW_SCHEDULED' || a.status === 'INTERVIEWED').length, emoji: '🎯', filter: 'INTERVIEW_SCHEDULED' },
    { label: 'Offers', value: apps.filter(a => a.status === 'OFFERED' || a.status === 'ACCEPTED').length, emoji: '🎉', filter: 'OFFERED' },
    { label: 'Rejected', value: apps.filter(a => a.status === 'REJECTED').length, emoji: '❌', filter: 'REJECTED' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Application Tracker 📊</h1>
        <p className="text-text-secondary">Track all your job applications in one place</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setFilter(stat.filter)}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filter === stat.filter
                ? 'bg-primary/10 border-primary/30'
                : 'bg-surface border-border hover:border-primary/20'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span>{stat.emoji}</span>
              <span className="text-sm text-text-secondary">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-text">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto">
        {['all', 'SUBMITTED', 'REVIEWED', 'INTERVIEW_SCHEDULED', 'OFFERED', 'REJECTED'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {f === 'all' ? 'All Applications' : statusMap[f]?.label || f}
          </button>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error">
          Failed to load applications. Please try again later.
        </div>
      )}

      {/* Applications List */}
      <div className="space-y-4">
        {filtered.map((app, index) => {
          const job = app.job
          const company = job?.company
          const statusInfo = statusMap[app.status] || { bg: 'bg-text-secondary/10', text: 'text-text-secondary', label: app.status }
          const appliedDate = app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'Unknown'
          const matchScore = app.aiMatchScore ? Number(app.aiMatchScore) : null

          return (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedApp(selectedApp === app.id ? null : app.id)}
              className={`p-5 rounded-2xl bg-surface border cursor-pointer transition-all ${
                selectedApp === app.id ? 'border-primary/30' : 'border-border hover:border-primary/20'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 
                                flex items-center justify-center text-xl">
                  {company?.logoUrl ? (
                    <img src={company.logoUrl} alt={company.name || ''} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    '🏢'
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-text">{job?.title || 'Unknown Position'}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusInfo.bg} ${statusInfo.text}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                  <div className="text-sm text-text-secondary">
                    {company?.name || 'Unknown Company'} • Applied {appliedDate}
                  </div>
                </div>
                {matchScore && (
                  <div className="text-right">
                    <div className="text-lg font-bold gradient-text">{matchScore}%</div>
                    <div className="text-xs text-text-secondary">Match</div>
                  </div>
                )}
              </div>

              {/* Expanded Details */}
              {selectedApp === app.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="pt-4 border-t border-border space-y-4"
                >
                  {matchScore && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 rounded-xl bg-background border border-border">
                        <div className="text-sm text-text-secondary mb-1">Match Score</div>
                        <div className="font-medium text-primary">{matchScore}%</div>
                      </div>
                      <div className="p-3 rounded-xl bg-background border border-border">
                        <div className="text-sm text-text-secondary mb-1">Status</div>
                        <div className="font-medium text-text">{statusInfo.label}</div>
                      </div>
                    </div>
                  )}

                  {app.notes && (
                    <div className="p-3 rounded-xl bg-background border border-border">
                      <div className="text-sm text-text-secondary mb-1">Notes</div>
                      <div className="text-sm text-text">{app.notes}</div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {app.status === 'OFFERED' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 py-2.5 rounded-xl btn-gradient text-sm font-semibold"
                      >
                        🎉 Accept Offer
                      </motion.button>
                    )}
                    {app.status === 'INTERVIEW_SCHEDULED' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 py-2.5 rounded-xl btn-gradient text-sm font-semibold"
                      >
                        📅 Prepare Interview
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 py-2.5 rounded-xl border border-border text-text-secondary 
                                 hover:border-primary/30 transition-all text-sm font-semibold"
                    >
                      💬 Message
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )
        })}

        {filtered.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-lg font-semibold text-text">No applications found</h3>
            <p className="text-text-secondary">
              {filter === 'all' 
                ? 'Start applying to jobs to track your progress'
                : `No applications with status: ${filter}`}
            </p>
          </div>
        )}
      </div>

      {/* AI Insights */}
      {apps.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
        >
          <div className="flex items-start gap-4">
            <span className="text-3xl">🤖</span>
            <div>
              <h3 className="font-bold text-text mb-2">AI Application Insights</h3>
              <p className="text-sm text-text-secondary">
                Your application success rate is <span className="text-success font-semibold">
                  {Math.round((apps.filter(a => a.status === 'OFFERED' || a.status === 'ACCEPTED').length / apps.length) * 100)}%
                </span> ({apps.filter(a => a.status === 'OFFERED' || a.status === 'ACCEPTED').length} out of {apps.length} applications). 
                Keep applying and refining your approach!
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
