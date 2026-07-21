'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

const recommendedJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'TechCorp',
    companyLogo: '🏢',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$150k - $200k',
    matchScore: 96,
    reasons: [
      'Your React expertise matches perfectly',
      'Salary aligns with your expectations',
      'Remote-friendly matches your preference',
    ],
    skills: ['React', 'TypeScript', 'Node.js'],
    postedDate: '2 days ago',
    applicants: 89,
  },
  {
    id: '2',
    title: 'AI/ML Engineer',
    company: 'InnovateLabs',
    companyLogo: '🤖',
    location: 'Remote',
    type: 'Full-time',
    salary: '$180k - $250k',
    matchScore: 89,
    reasons: [
      'Your Python skills are highly relevant',
      'Interest in AI matches company focus',
      'Strong growth potential',
    ],
    skills: ['Python', 'TensorFlow', 'AWS'],
    postedDate: '1 week ago',
    applicants: 156,
  },
  {
    id: '3',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    companyLogo: '🚀',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$130k - $170k',
    matchScore: 84,
    reasons: [
      'Full-stack experience is valuable here',
      'Startup environment matches your style',
      'Equity opportunity',
    ],
    skills: ['React', 'Node.js', 'PostgreSQL'],
    postedDate: '3 days ago',
    applicants: 45,
  },
  {
    id: '4',
    title: 'Frontend Lead',
    company: 'DesignCo',
    companyLogo: '🎨',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$140k - $180k',
    matchScore: 81,
    reasons: [
      'Leadership opportunity',
      'Design-focused aligns with interests',
      'Excellent team culture',
    ],
    skills: ['React', 'CSS', 'Design Systems'],
    postedDate: '5 days ago',
    applicants: 67,
  },
]

const filterOptions = [
  { id: 'all', label: 'All Matches' },
  { id: 'high', label: '90%+ Match' },
  { id: 'remote', label: 'Remote Only' },
  { id: 'salary', label: '$150k+ Salary' },
]

export default function JobRecommendationsPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [savedJobs, setSavedJobs] = useState<string[]>([])

  const filteredJobs = recommendedJobs.filter(job => {
    if (activeFilter === 'high') return job.matchScore >= 90
    if (activeFilter === 'remote') return job.location === 'Remote'
    if (activeFilter === 'salary') {
      const min = parseInt(job.salary.replace(/[^0-9]/g, ''))
      return min >= 150
    }
    return true
  })

  const toggleSave = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">AI Job Recommendations 🤖</h1>
          <p className="text-text-secondary">Personalized job matches based on your profile and preferences</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-success/10 text-success font-semibold">
          {recommendedJobs.length} new matches
        </div>
      </div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-start gap-4">
          <span className="text-3xl">🤖</span>
          <div className="flex-1">
            <h3 className="font-bold text-text mb-1">AI Analysis Complete</h3>
            <p className="text-sm text-text-secondary">
              Based on your profile, skills, and career goals, we&apos;ve identified {recommendedJobs.length} 
              positions that match your qualifications. Jobs are ranked by compatibility score, considering 
              your experience, preferred location, salary expectations, and growth opportunities.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {filterOptions.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeFilter === filter.id
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Job List */}
      <div className="space-y-4">
        {filteredJobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 
                              flex items-center justify-center text-2xl">
                {job.companyLogo}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <Link href={`/jobs/${job.id}`} className="text-lg font-bold text-text hover:text-primary transition-colors">
                      {job.title}
                    </Link>
                    <div className="text-sm text-text-secondary">
                      {job.company} • {job.location} • {job.type}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold gradient-text">{job.matchScore}%</div>
                    <div className="text-xs text-text-secondary">AI Match</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-2">
                  <span className="text-sm font-medium text-success">{job.salary}</span>
                  <span className="text-sm text-text-secondary">Posted {job.postedDate}</span>
                  <span className="text-sm text-text-secondary">{job.applicants} applicants</span>
                </div>

                {/* Match Reasons */}
                <div className="mt-3 p-3 rounded-xl bg-success/5 border border-success/20">
                  <div className="text-xs font-medium text-success mb-1">Why this matches:</div>
                  <ul className="text-sm text-text-secondary space-y-1">
                    {job.reasons.map((reason, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-success">✓</span>
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {job.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-4 pt-4 border-t border-border">
              <Link
                href={`/jobs/${job.id}`}
                className="flex-1 py-2.5 rounded-xl btn-gradient text-center text-sm font-semibold"
              >
                View & Apply
              </Link>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleSave(job.id)}
                className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                  savedJobs.includes(job.id)
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border text-text-secondary hover:border-primary/30'
                }`}
              >
                {savedJobs.includes(job.id) ? '🔖 Saved' : '🔖 Save'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2.5 rounded-xl border border-border text-text-secondary 
                           hover:border-primary/30 transition-all text-sm font-semibold"
              >
                Not Interested
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 rounded-xl border border-border text-text-secondary 
                     hover:border-primary/30 transition-all font-semibold"
        >
          Load More Recommendations
        </motion.button>
      </div>
    </div>
  )
}
