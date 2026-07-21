'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const existingJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    location: 'San Francisco, CA',
    type: 'Full-time',
    remote: true,
    salary: { min: 150000, max: 200000 },
    status: 'active',
    applicants: 89,
    views: 1234,
    description: 'We are looking for a Senior React Developer...',
    requirements: ['5+ years React experience', 'Strong TypeScript skills', 'Experience with state management'],
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
  },
]

export default function EmployerJobEditPage() {
  const [job] = useState(existingJobs[0])
  const [formData, setFormData] = useState({
    title: job.title,
    description: job.description,
    location: job.location,
    type: job.type,
    remote: job.remote,
    salaryMin: job.salary.min,
    salaryMax: job.salary.max,
    requirements: job.requirements.join('\n'),
    skills: job.skills.join(', '),
  })

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      alert('Job updated successfully!')
    }, 1500)
  }

  const handlePublish = async () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      alert('Job published successfully!')
    }, 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Edit Job ✏️</h1>
          <p className="text-text-secondary">Update your job posting details</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/employer/manage-jobs"
            className="px-4 py-2.5 rounded-xl border border-border text-text-secondary 
                       hover:border-primary/30 transition-all font-medium"
          >
            ← Back to Jobs
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Basic Info */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Job Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Location *</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Job Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="remote"
                  checked={formData.remote}
                  onChange={(e) => setFormData({ ...formData, remote: e.target.checked })}
                  className="w-5 h-5 rounded border-border text-primary focus:ring-primary/50"
                />
                <label htmlFor="remote" className="text-sm font-medium text-text">
                  Remote position available
                </label>
              </div>
            </div>
          </div>

          {/* Salary */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">Compensation</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Minimum Salary</label>
                <input
                  type="number"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Maximum Salary</label>
                <input
                  type="number"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">Requirements</h2>
            <textarea
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              rows={6}
              placeholder="Enter each requirement on a new line..."
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                         placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>

          {/* Skills */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">Required Skills</h2>
            <input
              type="text"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              placeholder="Separate skills with commas..."
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                         placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {formData.skills.split(',').filter(s => s.trim()).map((skill, index) => (
                <span key={index} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* Job Stats */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h3 className="font-bold text-text mb-4">Job Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Status</span>
                <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">
                  Active
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Applicants</span>
                <span className="text-text font-medium">{job.applicants}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Views</span>
                <span className="text-text font-medium">{job.views}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Conversion</span>
                <span className="text-text font-medium">
                  {((job.applicants / job.views) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
            <h3 className="font-bold text-primary mb-3">🤖 AI Suggestions</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Consider adding salary range to attract more candidates</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Add company benefits to improve application rate</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Include growth opportunities for better engagement</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="p-6 rounded-2xl bg-surface border border-border space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              disabled={isSaving}
              className="w-full py-3 rounded-xl btn-gradient font-semibold disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePublish}
              disabled={isSaving}
              className="w-full py-3 rounded-xl border border-primary text-primary font-semibold 
                         hover:bg-primary/5 transition-all disabled:opacity-50"
            >
              Republish Job
            </motion.button>
            <button className="w-full py-3 rounded-xl border border-border text-error font-semibold 
                               hover:bg-error/5 transition-all">
              Pause Job
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
