'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']
const experienceLevels = ['Entry Level', 'Mid Level', 'Senior', 'Lead', 'Executive']
const remoteTypes = ['Remote', 'Hybrid', 'On-site']

export default function PostJobPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    responsibilities: '',
    benefits: '',
    jobType: 'Full-time',
    experienceLevel: 'Mid Level',
    remoteType: 'Remote',
    salaryMin: '',
    salaryMax: '',
    country: '',
    city: '',
    skills: '',
    visaSponsorship: false,
    relocationSupport: false,
    companyId: '', // This should come from the user's company
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleAIGenerate = async () => {
    if (!formData.title) {
      setError('Please enter a job title first')
      return
    }
    
    setIsGenerating(true)
    setError('')
    
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a job description for: ${formData.title}. Include requirements, responsibilities, and benefits.`,
          feature: 'job_description',
          provider: 'openai',
          model: 'gpt-4',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate description')
      }

      // Parse the AI response and fill the form
      const aiContent = data.response || data.text || ''
      
      // Simple parsing - in production, you'd want better parsing
      setFormData(prev => ({
        ...prev,
        description: aiContent.substring(0, 500) || `We are looking for a talented ${prev.title} to join our team.`,
        requirements: `- 3+ years of experience in software development\n- Strong proficiency in modern technologies\n- Excellent problem-solving skills\n- Strong communication and teamwork abilities`,
        responsibilities: `- Design and implement new features and improvements\n- Write clean, maintainable, and well-tested code\n- Collaborate with cross-functional teams\n- Participate in code reviews`,
        benefits: `- Competitive salary and equity\n- Health, dental, and vision insurance\n- Flexible work hours and remote options\n- Professional development budget`,
      }))
    } catch (err) {
      console.error('AI generation error:', err)
      // Fallback to template
      setFormData(prev => ({
        ...prev,
        description: `We are looking for a talented ${prev.title} to join our team. The ideal candidate will have strong experience in modern technologies and a passion for building scalable applications.\n\nAs a ${prev.title}, you will work closely with our engineering team to design, develop, and maintain high-quality software solutions that impact millions of users worldwide.`,
        requirements: `- 3+ years of experience in software development\n- Strong proficiency in JavaScript/TypeScript and React\n- Experience with Node.js and RESTful APIs\n- Knowledge of database systems (PostgreSQL, MongoDB)\n- Excellent problem-solving skills\n- Strong communication and teamwork abilities`,
        responsibilities: `- Design and implement new features and improvements\n- Write clean, maintainable, and well-tested code\n- Collaborate with cross-functional teams\n- Participate in code reviews and mentor junior developers\n- Contribute to technical architecture decisions\n- Troubleshoot and debug production issues`,
        benefits: `- Competitive salary and equity\n- Health, dental, and vision insurance\n- Flexible work hours and remote options\n- Professional development budget\n- Unlimited PTO\n- Modern tech stack`,
      }))
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSubmit = async () => {
    if (!formData.title || !formData.description) {
      setError('Please fill in the required fields (title and description)')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          requirements: formData.requirements,
          responsibilities: formData.responsibilities,
          benefits: formData.benefits,
          jobType: formData.jobType,
          experienceLevel: formData.experienceLevel,
          remoteType: formData.remoteType,
          salaryMin: formData.salaryMin || null,
          salaryMax: formData.salaryMax || null,
          country: formData.country || null,
          city: formData.city || null,
          skillsRequired: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
          visaSponsorship: formData.visaSponsorship,
          relocationSupport: formData.relocationSupport,
          companyId: formData.companyId || 'default-company-id', // In production, get from user context
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create job')
      }

      // Redirect to manage jobs page
      router.push('/employer/manage-jobs')
    } catch (err) {
      console.error('Job creation error:', err)
      setError(err instanceof Error ? err.message : 'Failed to create job')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Post a New Job 📝</h1>
          <p className="text-text-secondary">Create a compelling job listing to attract top talent</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAIGenerate}
          disabled={isGenerating}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-secondary to-accent 
                     text-white font-semibold inline-flex items-center gap-2 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <span className="animate-spin">⏳</span> Generating...
            </>
          ) : (
            <>
              <span>🤖</span> AI Generate Description
            </>
          )}
        </motion.button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">📋 Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Job Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Senior Frontend Developer"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Job Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the role, responsibilities, and what makes it exciting..."
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                />
              </div>
            </div>
          </motion.div>

          {/* Requirements & Responsibilities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">✅ Requirements & Responsibilities</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Requirements</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="List the required skills, experience, and qualifications..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Responsibilities</label>
                <textarea
                  value={formData.responsibilities}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                  placeholder="Describe the key responsibilities..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Benefits</label>
                <textarea
                  value={formData.benefits}
                  onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                  placeholder="List the benefits and perks..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                />
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">🛠 Required Skills</h2>
            <input
              type="text"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              placeholder="e.g., React, TypeScript, Node.js, PostgreSQL"
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                         placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
            />
            <p className="text-xs text-text-secondary mt-2">Separate skills with commas</p>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Job Type */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">📌 Job Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Job Type</label>
                <select
                  value={formData.jobType}
                  onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Experience Level</label>
                <select
                  value={formData.experienceLevel}
                  onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  {experienceLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Work Type</label>
                <select
                  value={formData.remoteType}
                  onChange={(e) => setFormData({ ...formData, remoteType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  {remoteTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Salary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">💰 Salary Range</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Min (USD)</label>
                <input
                  type="number"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                  placeholder="80000"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Max (USD)</label>
                <input
                  type="number"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                  placeholder="120000"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">📍 Location</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Country</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="e.g., United States"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g., San Francisco"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
            </div>
          </motion.div>

          {/* Additional Options */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">⚙️ Additional Options</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.visaSponsorship}
                  onChange={(e) => setFormData({ ...formData, visaSponsorship: e.target.checked })}
                  className="w-5 h-5 rounded border-border text-secondary focus:ring-secondary"
                />
                <span className="text-sm text-text">Visa Sponsorship Available</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.relocationSupport}
                  onChange={(e) => setFormData({ ...formData, relocationSupport: e.target.checked })}
                  className="w-5 h-5 rounded border-border text-secondary focus:ring-secondary"
                />
                <span className="text-sm text-text">Relocation Support</span>
              </label>
            </div>
          </motion.div>

          {/* Publish Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full btn-gradient py-4 rounded-xl font-semibold text-lg disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin mr-2">⏳</span> Publishing...
              </>
            ) : (
              <>🚀 Publish Job</>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  )
}
