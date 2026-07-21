'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const reports = [
  {
    id: 1,
    type: 'spam',
    reporter: 'user@example.com',
    target: 'Work from home $5000/day',
    targetType: 'job',
    reason: 'This job posting appears to be a scam',
    status: 'pending',
    createdAt: '2026-07-18T10:30:00Z',
    evidence: ['Salary too good to be true', 'No company information', 'Suspicious link'],
  },
  {
    id: 2,
    type: 'harassment',
    reporter: 'jane@example.com',
    target: 'John Smith',
    targetType: 'user',
    reason: 'Inappropriate messages during interview process',
    status: 'pending',
    createdAt: '2026-07-17T14:20:00Z',
    evidence: ['Screenshots provided', 'Multiple complaints'],
  },
  {
    id: 3,
    type: 'fake',
    reporter: 'bob@example.com',
    target: 'TechStartup XYZ',
    targetType: 'company',
    reason: 'Company does not appear to be real',
    status: 'resolved',
    createdAt: '2026-07-15T09:15:00Z',
    evidence: ['No website', 'Invalid address', 'No online presence'],
    resolution: 'Company account suspended',
  },
  {
    id: 4,
    type: 'discrimination',
    reporter: 'applicant@example.com',
    target: 'Age-restricted posting',
    targetType: 'job',
    reason: 'Job posting contains discriminatory language',
    status: 'under_review',
    createdAt: '2026-07-16T16:45:00Z',
    evidence: ['Age requirement not justified', 'Violates EEOC guidelines'],
  },
]

const reportTypes = {
  spam: { label: 'Spam', color: 'warning', icon: '🚫' },
  harassment: { label: 'Harassment', color: 'error', icon: '⚠️' },
  fake: { label: 'Fake/Scam', color: 'error', icon: '🎭' },
  discrimination: { label: 'Discrimination', color: 'error', icon: '⚖️' },
}

export default function AdminReportsPage() {
  const [filter, setFilter] = useState('all')
  const [selectedReport, setSelectedReport] = useState<typeof reports[0] | null>(null)

  const filtered = filter === 'all' 
    ? reports 
    : reports.filter(r => r.status === filter)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Reports & Moderation ⚠️</h1>
        <p className="text-text-secondary">Review and handle reported content</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Pending Reports', value: '12', emoji: '📋', color: 'text-warning' },
          { label: 'Under Review', value: '5', emoji: '🔍', color: 'text-primary' },
          { label: 'Resolved Today', value: '8', emoji: '✅', color: 'text-success' },
          { label: 'Banned Accounts', value: '3', emoji: '🚫', color: 'text-error' },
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
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {['all', 'pending', 'under_review', 'resolved'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {f === 'all' ? 'All Reports' : f.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="lg:col-span-2 space-y-4">
          {filtered.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedReport(report)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                selectedReport?.id === report.id
                  ? 'bg-primary/5 border-primary/30'
                  : 'bg-surface border-border hover:border-primary/20'
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl">{reportTypes[report.type as keyof typeof reportTypes].icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-text">{report.target}</span>
                      <span className="px-2 py-0.5 rounded-full bg-background text-xs text-text-secondary">
                        {report.targetType}
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      report.status === 'pending' ? 'bg-warning/10 text-warning' :
                      report.status === 'under_review' ? 'bg-primary/10 text-primary' :
                      'bg-success/10 text-success'
                    }`}>
                      {report.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{report.reason}</p>
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <span>Reported by: {report.reporter}</span>
                    <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Report Detail */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          {selectedReport ? (
            <div className="p-6 rounded-2xl bg-surface border border-border sticky top-24">
              <h3 className="font-bold text-text mb-4">Report Details</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-text mb-1">Type</div>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    reportTypes[selectedReport.type as keyof typeof reportTypes].color === 'error' 
                      ? 'bg-error/10 text-error' 
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {reportTypes[selectedReport.type as keyof typeof reportTypes].label}
                  </span>
                </div>

                <div>
                  <div className="text-sm font-medium text-text mb-1">Evidence</div>
                  <ul className="text-sm text-text-secondary space-y-1">
                    {selectedReport.evidence.map((e, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span>•</span> {e}
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedReport.resolution && (
                  <div>
                    <div className="text-sm font-medium text-text mb-1">Resolution</div>
                    <div className="text-sm text-text-secondary">{selectedReport.resolution}</div>
                  </div>
                )}
              </div>

              {selectedReport.status !== 'resolved' && (
                <div className="mt-6 space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2.5 rounded-xl bg-success/10 text-success text-sm font-semibold"
                  >
                    Dismiss Report
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2.5 rounded-xl bg-warning/10 text-warning text-sm font-semibold"
                  >
                    Warn User
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2.5 rounded-xl bg-error/10 text-error text-sm font-semibold"
                  >
                    Ban & Remove Content
                  </motion.button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-surface border border-border text-center">
              <div className="text-4xl mb-3">👈</div>
              <p className="text-text-secondary">Select a report to view details</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
