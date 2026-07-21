'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const savedSearches = [
  {
    id: 1,
    name: 'Remote React Jobs',
    query: 'React Developer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120k+',
    alerts: true,
    frequency: 'daily',
    matches: 45,
    lastNotified: '2026-07-18',
  },
  {
    id: 2,
    name: 'Senior Frontend in SF',
    query: 'Senior Frontend',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$150k+',
    alerts: true,
    frequency: 'weekly',
    matches: 12,
    lastNotified: '2026-07-15',
  },
  {
    id: 3,
    name: 'AI/ML Remote',
    query: 'AI Engineer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$180k+',
    alerts: false,
    frequency: 'daily',
    matches: 23,
    lastNotified: null,
  },
]

const jobAlerts = [
  {
    id: 1,
    title: 'New jobs matching "React Developer"',
    count: 5,
    date: '2026-07-18',
    jobs: [
      { title: 'Senior React Developer', company: 'TechCorp', match: 94, salaryChange: undefined },
      { title: 'React Frontend Engineer', company: 'StartupXYZ', match: 89, salaryChange: undefined },
      { title: 'React Native Developer', company: 'MobileCo', match: 82, salaryChange: undefined },
    ],
  },
  {
    id: 2,
    title: 'Salary increase alerts',
    count: 3,
    date: '2026-07-16',
    jobs: [
      { title: 'Full Stack Developer', company: 'TechCorp', match: 87, salaryChange: '+15%' },
      { title: 'Frontend Lead', company: 'DesignCo', match: 81, salaryChange: '+10%' },
    ],
  },
]

export default function SavedSearchesPage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAlert, setNewAlert] = useState({
    name: '',
    query: '',
    location: '',
    frequency: 'daily',
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Saved Searches & Alerts 🔍</h1>
          <p className="text-text-secondary">Manage your job search preferences and notifications</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          + Create Alert
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Saved Searches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">💾 Saved Searches</h2>
          <div className="space-y-4">
            {savedSearches.map((search, index) => (
              <motion.div
                key={search.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-background border border-border"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-medium text-text">{search.name}</div>
                    <div className="text-sm text-text-secondary">
                      {search.query} • {search.location} • {search.type}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">
                    {search.matches} matches
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-text-secondary">
                    <span>💰 {search.salary}</span>
                    <span>🔔 {search.frequency}</span>
                    {search.lastNotified && <span>Last: {search.lastNotified}</span>}
                  </div>
                  <div className="flex gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors text-primary text-sm">
                      ✏️
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors text-error text-sm">
                      🗑
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">📬 Recent Alerts</h2>
          <div className="space-y-4">
            {jobAlerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="p-4 rounded-xl bg-background border border-border"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="font-medium text-text">{alert.title}</div>
                  <span className="text-xs text-text-secondary">{alert.date}</span>
                </div>
                <div className="space-y-2">
                  {alert.jobs.map((job, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-primary">•</span>
                        <span className="text-text">{job.title}</span>
                        <span className="text-text-secondary">at {job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-success text-xs">{job.match}% match</span>
                        {job.salaryChange && (
                          <span className="text-success text-xs">{job.salaryChange}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-3 text-sm text-primary hover:underline">
                  View all {alert.count} jobs →
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Alert Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">⚙️ Alert Preferences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Email Notifications', enabled: true, icon: '📧' },
            { label: 'Push Notifications', enabled: true, icon: '📱' },
            { label: 'Weekly Digest', enabled: false, icon: '📊' },
            { label: 'Salary Alerts', enabled: true, icon: '💰' },
          ].map((pref) => (
            <div key={pref.label} className="flex items-center justify-between p-3 rounded-xl bg-background border border-border">
              <div className="flex items-center gap-2">
                <span>{pref.icon}</span>
                <span className="text-sm text-text">{pref.label}</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={pref.enabled} className="sr-only peer" />
                <div className="w-9 h-5 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Create Alert Modal */}
      {showCreateModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowCreateModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md p-6 rounded-2xl bg-surface border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-text mb-4">Create Job Alert</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Alert Name</label>
                <input
                  type="text"
                  value={newAlert.name}
                  onChange={(e) => setNewAlert({ ...newAlert, name: e.target.value })}
                  placeholder="e.g., Remote React Jobs"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Keywords</label>
                <input
                  type="text"
                  value={newAlert.query}
                  onChange={(e) => setNewAlert({ ...newAlert, query: e.target.value })}
                  placeholder="e.g., React Developer"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Location</label>
                <input
                  type="text"
                  value={newAlert.location}
                  onChange={(e) => setNewAlert({ ...newAlert, location: e.target.value })}
                  placeholder="e.g., Remote or San Francisco, CA"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Frequency</label>
                <select
                  value={newAlert.frequency}
                  onChange={(e) => setNewAlert({ ...newAlert, frequency: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="instant">Instant</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all font-medium"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    alert('Alert created!')
                    setShowCreateModal(false)
                  }}
                  className="flex-1 py-3 rounded-xl btn-gradient font-semibold"
                >
                  Create Alert
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
