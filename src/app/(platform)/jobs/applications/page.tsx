'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const applications = [
  {
    id: '1',
    jobTitle: 'Senior React Developer',
    company: 'TechCorp',
    appliedDate: '2026-07-15',
    status: 'Interview',
    statusColor: 'primary',
    matchScore: 94,
    timeline: [
      { stage: 'Applied', date: 'Jul 15', completed: true },
      { stage: 'Screening', date: 'Jul 17', completed: true },
      { stage: 'Interview', date: 'Jul 20', completed: false, current: true },
      { stage: 'Offer', date: null, completed: false },
    ],
  },
  {
    id: '2',
    jobTitle: 'AI Engineer',
    company: 'InnovateLabs',
    appliedDate: '2026-07-10',
    status: 'Screening',
    statusColor: 'warning',
    matchScore: 87,
    timeline: [
      { stage: 'Applied', date: 'Jul 10', completed: true },
      { stage: 'Screening', date: 'Jul 14', completed: false, current: true },
      { stage: 'Interview', date: null, completed: false },
      { stage: 'Offer', date: null, completed: false },
    ],
  },
  {
    id: '3',
    jobTitle: 'Full Stack Developer',
    company: 'StartupXYZ',
    appliedDate: '2026-07-05',
    status: 'Rejected',
    statusColor: 'error',
    matchScore: 78,
    timeline: [
      { stage: 'Applied', date: 'Jul 5', completed: true },
      { stage: 'Screening', date: 'Jul 8', completed: true },
      { stage: 'Rejected', date: 'Jul 12', completed: false, current: true },
      { stage: 'Offer', date: null, completed: false },
    ],
  },
]

export default function ApplicationsPage() {
  const [filter, setFilter] = useState('all')

  const filteredApplications = filter === 'all' 
    ? applications 
    : applications.filter(a => a.status.toLowerCase() === filter)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">My Applications 📋</h1>
        <p className="text-text-secondary">Track your job applications and their status</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Applied', value: '23', emoji: '📝' },
          { label: 'In Progress', value: '8', emoji: '⏳' },
          { label: 'Interviews', value: '3', emoji: '🎯' },
          { label: 'Offers', value: '1', emoji: '🎉' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-surface border border-border"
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
      <div className="flex gap-2">
        {['all', 'interview', 'screening', 'rejected'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-text">{app.jobTitle}</h3>
                <div className="text-sm text-text-secondary">{app.company} • Applied {app.appliedDate}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-success/10 text-success text-sm font-semibold">
                  {app.matchScore}% Match
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold bg-${app.statusColor}/10 text-${app.statusColor}`}>
                  {app.status}
                </span>
              </div>
            </div>

            {/* Progress Timeline */}
            <div className="flex items-center gap-2 mb-4">
              {app.timeline.map((step, i) => (
                <div key={i} className="flex-1">
                  <div className={`h-2 rounded-full ${
                    step.completed ? 'bg-success' : 
                    step.current ? 'bg-primary' : 'bg-border'
                  }`} />
                  <div className="mt-1 flex items-center justify-between">
                    <span className={`text-xs ${step.current ? 'text-primary font-semibold' : 'text-text-secondary'}`}>
                      {step.stage}
                    </span>
                    {step.date && <span className="text-xs text-text-secondary">{step.date}</span>}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-2.5 rounded-xl btn-gradient text-sm font-semibold"
              >
                View Details
              </motion.button>
              {app.status === 'Interview' && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all text-sm font-semibold"
                >
                  Prepare for Interview
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
