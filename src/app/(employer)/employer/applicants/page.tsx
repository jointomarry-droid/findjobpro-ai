'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const applicants = [
  {
    id: 1,
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    role: 'Frontend Developer',
    match: 96,
    status: 'New',
    avatar: '👩‍💻',
    experience: '8 years',
    skills: ['React', 'TypeScript', 'Next.js'],
    applied: '2 hours ago',
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    email: 'marcus@example.com',
    role: 'Backend Engineer',
    match: 92,
    status: 'Reviewing',
    avatar: '👨‍💻',
    experience: '6 years',
    skills: ['Node.js', 'Python', 'PostgreSQL'],
    applied: '5 hours ago',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    email: 'priya@example.com',
    role: 'Full Stack Dev',
    match: 89,
    status: 'Interview',
    avatar: '👩‍🔬',
    experience: '5 years',
    skills: ['React', 'Node.js', 'AWS'],
    applied: '1 day ago',
  },
  {
    id: 4,
    name: 'Alex Kim',
    email: 'alex@example.com',
    role: 'DevOps Engineer',
    match: 87,
    status: 'Shortlisted',
    avatar: '👨‍🔧',
    experience: '7 years',
    skills: ['Docker', 'Kubernetes', 'AWS'],
    applied: '1 day ago',
  },
  {
    id: 5,
    name: 'Emma Wilson',
    email: 'emma@example.com',
    role: 'Frontend Developer',
    match: 85,
    status: 'New',
    avatar: '👩‍🎨',
    experience: '4 years',
    skills: ['Vue.js', 'TypeScript', 'Tailwind'],
    applied: '2 days ago',
  },
]

const statusColors: Record<string, string> = {
  New: 'bg-primary/10 text-primary',
  Reviewing: 'bg-warning/10 text-warning',
  Interview: 'bg-success/10 text-success',
  Shortlisted: 'bg-secondary/10 text-secondary',
  Rejected: 'bg-error/10 text-error',
}

export default function ApplicantsPage() {
  const [selectedApplicant, setSelectedApplicant] = useState(applicants[0])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Applicants 👥</h1>
        <p className="text-text-secondary">Review and manage candidate applications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applicants List */}
        <div className="space-y-4">
          {applicants.map((applicant, index) => (
            <motion.div
              key={applicant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedApplicant(applicant)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all
                ${selectedApplicant.id === applicant.id
                  ? 'bg-secondary/5 border-secondary/30'
                  : 'bg-surface border-border hover:border-secondary/20'}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-2xl">
                  {applicant.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-text">{applicant.name}</div>
                  <div className="text-sm text-text-secondary">{applicant.role}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold gradient-text">{applicant.match}%</div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[applicant.status]}`}>
                    {applicant.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Applicant Detail */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-surface border border-border"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-3xl">
              {selectedApplicant.avatar}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text">{selectedApplicant.name}</h2>
              <p className="text-text-secondary">{selectedApplicant.email}</p>
            </div>
            <div className="ml-auto text-right">
              <div className="text-3xl font-bold gradient-text">{selectedApplicant.match}%</div>
              <div className="text-sm text-text-secondary">AI Match Score</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-3 rounded-xl bg-background border border-border">
              <div className="text-sm text-text-secondary">Experience</div>
              <div className="font-semibold text-text">{selectedApplicant.experience}</div>
            </div>
            <div className="p-3 rounded-xl bg-background border border-border">
              <div className="text-sm text-text-secondary">Status</div>
              <div className={`font-semibold ${statusColors[selectedApplicant.status]?.split(' ')[1]}`}>
                {selectedApplicant.status}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-background border border-border">
              <div className="text-sm text-text-secondary">Applied</div>
              <div className="font-semibold text-text">{selectedApplicant.applied}</div>
            </div>
            <div className="p-3 rounded-xl bg-background border border-border">
              <div className="text-sm text-text-secondary">Position</div>
              <div className="font-semibold text-text">{selectedApplicant.role}</div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-text mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {selectedApplicant.skills.map((skill) => (
                <span key={skill} className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-secondary/30 transition-all font-medium"
            >
              📄 View Resume
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-secondary/30 transition-all font-medium"
            >
              💬 Message
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-xl btn-gradient font-medium"
            >
              🎤 Schedule Interview
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
