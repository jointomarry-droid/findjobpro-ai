'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const jobs = [
  { id: 1, title: 'Senior React Developer', company: 'TechCorp', status: 'Active', applications: 89, flagged: false, posted: '2026-07-15' },
  { id: 2, title: 'AI Engineer', company: 'InnovateLabs', status: 'Active', applications: 156, flagged: false, posted: '2026-07-10' },
  { id: 3, title: 'Work from home $5000/day', company: 'Scam Corp', status: 'Flagged', applications: 2, flagged: true, posted: '2026-07-18' },
  { id: 4, title: 'Backend Python Developer', company: 'FinanceHub', status: 'Active', applications: 45, flagged: false, posted: '2026-07-12' },
  { id: 5, title: 'DevOps Engineer', company: 'GreenEnergy Co', status: 'Paused', applications: 23, flagged: false, posted: '2026-07-08' },
]

export default function AdminJobsPage() {
  const [filter, setFilter] = useState('all')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Jobs Management 💼</h1>
        <p className="text-text-secondary">Monitor and manage job postings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Jobs', value: '34,291', emoji: '💼' },
          { label: 'Active', value: '28,450', emoji: '✅' },
          { label: 'Flagged', value: '127', emoji: '⚠️' },
          { label: 'Expired', value: '5,714', emoji: '⏰' },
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
            <div className="text-xl font-bold text-text">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {['all', 'active', 'flagged', 'paused'].map((f) => (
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

      {/* Jobs List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-surface border border-border overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Job</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Company</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Applications</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Posted</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-text">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.filter(j => filter === 'all' || j.status.toLowerCase() === filter).map((job, index) => (
              <motion.tr
                key={job.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`border-b border-border last:border-0 transition-colors ${
                  job.flagged ? 'bg-error/5' : 'hover:bg-surface-hover'
                }`}
              >
                <td className="px-6 py-4">
                  <div className="font-medium text-text">{job.title}</div>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">{job.company}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    job.status === 'Active' ? 'bg-success/10 text-success' :
                    job.status === 'Flagged' ? 'bg-error/10 text-error' :
                    'bg-warning/10 text-warning'
                  }`}>
                    {job.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-text">{job.applications}</td>
                <td className="px-6 py-4 text-sm text-text-secondary">{job.posted}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 rounded-lg hover:bg-background transition-colors text-primary">👁</button>
                    {job.flagged && (
                      <button className="p-2 rounded-lg hover:bg-background transition-colors text-success">✓</button>
                    )}
                    <button className="p-2 rounded-lg hover:bg-background transition-colors text-error">🗑</button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
