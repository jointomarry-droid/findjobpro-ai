'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const sampleJobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'Google',
    logo: '🔵',
    location: 'Mountain View, CA',
    type: 'Full-time',
    salary: { min: 180000, max: 250000 },
    aiMatch: 94,
    benefits: ['Health Insurance', '401k Match', 'Stock Options', 'Free Meals', 'Gym'],
    remote: 'Hybrid',
    experience: '7+ years',
    techStack: ['React', 'TypeScript', 'GraphQL', 'Cloud'],
  },
  {
    id: 2,
    title: 'Staff Frontend Engineer',
    company: 'Meta',
    logo: '🔵',
    location: 'Menlo Park, CA',
    type: 'Full-time',
    salary: { min: 200000, max: 280000 },
    aiMatch: 89,
    benefits: ['Health Insurance', '401k Match', 'RSUs', 'Unlimited PTO', 'Wellness'],
    remote: 'Remote',
    experience: '8+ years',
    techStack: ['React', 'TypeScript', 'Relay', 'GraphQL'],
  },
  {
    id: 3,
    title: 'Principal Frontend Developer',
    company: 'Netflix',
    logo: '🔴',
    location: 'Los Gatos, CA',
    type: 'Full-time',
    salary: { min: 220000, max: 320000 },
    aiMatch: 82,
    benefits: ['Top of Market Pay', 'Unlimited PTO', 'Stock Options', 'Wellness Stipend'],
    remote: 'Hybrid',
    experience: '10+ years',
    techStack: ['React', 'TypeScript', 'Node.js', 'AWS'],
  },
]

export default function JobComparisonPage() {
  const [selectedJobs, setSelectedJobs] = useState<number[]>([1, 2])
  const [showSelector, setShowSelector] = useState(false)

  const toggleJob = (id: number) => {
    if (selectedJobs.includes(id)) {
      setSelectedJobs(prev => prev.filter(j => j !== id))
    } else if (selectedJobs.length < 3) {
      setSelectedJobs(prev => [...prev, id])
    }
  }

  const formatSalary = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)
  }

  const selectedJobData = sampleJobs.filter(j => selectedJobs.includes(j.id))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Job Comparison ⚖️</h1>
          <p className="text-text-secondary">Compare job offers side by side</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowSelector(!showSelector)}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          + Add Job to Compare
        </motion.button>
      </div>

      {/* Job Selector */}
      {showSelector && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-surface border border-border"
        >
          <h3 className="font-bold text-text mb-3">Select jobs to compare (max 3)</h3>
          <div className="space-y-2">
            {sampleJobs.map((job) => (
              <button
                key={job.id}
                onClick={() => toggleJob(job.id)}
                className={`w-full p-3 rounded-xl text-left transition-all flex items-center gap-3 ${
                  selectedJobs.includes(job.id)
                    ? 'bg-primary/10 border border-primary/30'
                    : 'bg-background border border-border hover:border-primary/20'
                }`}
              >
                <span className="text-2xl">{job.logo}</span>
                <div className="flex-1">
                  <div className="font-medium text-text">{job.title}</div>
                  <div className="text-sm text-text-secondary">{job.company} • {job.location}</div>
                </div>
                {selectedJobs.includes(job.id) && (
                  <span className="text-primary">✓</span>
                )}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Comparison Table */}
      {selectedJobData.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-surface border border-border overflow-hidden"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-6 py-4 text-sm font-semibold text-text w-1/4">Feature</th>
                {selectedJobData.map((job) => (
                  <th key={job.id} className="text-left px-6 py-4 border-l border-border">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{job.logo}</span>
                      <div>
                        <div className="font-bold text-text">{job.title}</div>
                        <div className="text-sm text-text-secondary">{job.company}</div>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'AI Match Score', key: 'match' },
                { label: 'Location', key: 'location' },
                { label: 'Remote Policy', key: 'remote' },
                { label: 'Experience', key: 'experience' },
                { label: 'Salary Range', key: 'salary' },
                { label: 'Benefits', key: 'benefits' },
                { label: 'Tech Stack', key: 'tech' },
              ].map((row, index) => (
                <tr key={row.key} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 text-sm font-medium text-text-secondary">{row.label}</td>
                  {selectedJobData.map((job) => (
                    <td key={job.id} className="px-6 py-4 border-l border-border">
                      {row.key === 'match' && (
                        <span className="text-lg font-bold gradient-text">{job.aiMatch}%</span>
                      )}
                      {row.key === 'location' && (
                        <span className="text-sm text-text">{job.location}</span>
                      )}
                      {row.key === 'remote' && (
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          job.remote === 'Remote' ? 'bg-success/10 text-success' :
                          job.remote === 'Hybrid' ? 'bg-warning/10 text-warning' :
                          'bg-primary/10 text-primary'
                        }`}>
                          {job.remote}
                        </span>
                      )}
                      {row.key === 'experience' && (
                        <span className="text-sm text-text">{job.experience}</span>
                      )}
                      {row.key === 'salary' && (
                        <div className="text-sm">
                          <span className="font-medium text-text">
                            {formatSalary(job.salary.min)} - {formatSalary(job.salary.max)}
                          </span>
                        </div>
                      )}
                      {row.key === 'benefits' && (
                        <div className="flex flex-wrap gap-1">
                          {job.benefits.slice(0, 3).map((b) => (
                            <span key={b} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                              {b}
                            </span>
                          ))}
                          {job.benefits.length > 3 && (
                            <span className="px-2 py-0.5 rounded-full bg-background text-text-secondary text-xs">
                              +{job.benefits.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                      {row.key === 'tech' && (
                        <div className="flex flex-wrap gap-1">
                          {job.techStack.map((t) => (
                            <span key={t} className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-xs">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* AI Recommendation */}
      {selectedJobData.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
        >
          <div className="flex items-start gap-4">
            <span className="text-3xl">🤖</span>
            <div>
              <h3 className="font-bold text-text mb-2">AI Recommendation</h3>
              <p className="text-sm text-text-secondary">
                Based on your profile and preferences, <span className="text-primary font-semibold">{selectedJobData[0].company}</span> offers the best overall package considering:
              </p>
              <ul className="mt-2 text-sm text-text-secondary space-y-1">
                <li>• Highest AI match score ({selectedJobData[0].aiMatch}%)</li>
                <li>• Strong benefits package including {selectedJobData[0].benefits.slice(0, 2).join(' and ')}</li>
                <li>• Competitive salary range starting at {formatSalary(selectedJobData[0].salary.min)}</li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      {selectedJobData.length < 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-12 rounded-2xl bg-surface border border-border text-center"
        >
          <div className="text-6xl mb-4">⚖️</div>
          <h3 className="text-xl font-bold text-text mb-2">Select at least 2 jobs to compare</h3>
          <p className="text-text-secondary">
            Click &quot;Add Job to Compare&quot; to start comparing job offers side by side
          </p>
        </motion.div>
      )}
    </div>
  )
}
