'use client'

import { motion } from 'framer-motion'

const stats = [
  { label: 'Active Jobs', value: '12', change: '+3 this month', emoji: '💼', trend: 'up' },
  { label: 'Total Applicants', value: '284', change: '+47 this week', emoji: '👥', trend: 'up' },
  { label: 'Interviews Scheduled', value: '18', change: '+5 this week', emoji: '🎤', trend: 'up' },
  { label: 'Hired This Month', value: '4', change: 'of 6 openings', emoji: '🎉', trend: 'up' },
]

const recentApplicants = [
  { name: 'Sarah Chen', role: 'Frontend Developer', match: 96, status: 'New', avatar: '👩‍💻', applied: '2h ago' },
  { name: 'Marcus Johnson', role: 'Backend Engineer', match: 92, status: 'Reviewing', avatar: '👨‍💻', applied: '5h ago' },
  { name: 'Priya Sharma', role: 'Full Stack Dev', match: 89, status: 'Interview', avatar: '👩‍🔬', applied: '1d ago' },
  { name: 'Alex Kim', role: 'DevOps Engineer', match: 87, status: 'Shortlisted', avatar: '👨‍🔧', applied: '1d ago' },
]

const topJobs = [
  { title: 'Senior Frontend Developer', applicants: 89, views: 1240, status: 'Active' },
  { title: 'Backend Engineer', applicants: 67, views: 980, status: 'Active' },
  { title: 'DevOps Engineer', applicants: 45, views: 720, status: 'Paused' },
]

export default function EmployerDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Employer Dashboard 🏢</h1>
          <p className="text-text-secondary">Manage your hiring pipeline</p>
        </div>
        <motion.a
          href="/employer/post-job"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-gradient px-6 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
        >
          <span>+</span> Post New Job
        </motion.a>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border hover:border-secondary/30 
                       transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{stat.emoji}</span>
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-success/10 text-success">
                {stat.change}
              </span>
            </div>
            <div className="text-3xl font-bold gradient-text">{stat.value}</div>
            <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applicants */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-surface border border-border"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-text">👥 Recent Applicants</h2>
            <a href="/employer/applicants" className="text-sm text-secondary hover:text-secondary/80 transition-colors">
              View all →
            </a>
          </div>
          <div className="space-y-4">
            {recentApplicants.map((applicant, index) => (
              <motion.div
                key={applicant.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover 
                           transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-2xl">
                  {applicant.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-text">{applicant.name}</div>
                  <div className="text-sm text-text-secondary">{applicant.role}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold gradient-text">{applicant.match}%</div>
                  <div className="text-xs text-text-secondary">Match</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium
                  ${applicant.status === 'New' ? 'bg-primary/10 text-primary' :
                    applicant.status === 'Interview' ? 'bg-success/10 text-success' :
                    'bg-warning/10 text-warning'}`}>
                  {applicant.status}
                </span>
                <span className="text-xs text-text-secondary">{applicant.applied}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top Performing Jobs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">📈 Top Jobs</h2>
          <div className="space-y-4">
            {topJobs.map((job, index) => (
              <div key={job.title} className="p-3 rounded-xl bg-background border border-border">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-text text-sm">{job.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs
                    ${job.status === 'Active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    {job.status}
                  </span>
                </div>
                <div className="flex gap-4 text-xs text-text-secondary">
                  <span>👥 {job.applicants} applicants</span>
                  <span>👀 {job.views} views</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">⚡ Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'AI Job Description', href: '/employer/post-job', emoji: '🤖', color: 'from-secondary to-accent' },
            { label: 'Candidate Search', href: '/employer/applicants', emoji: '🔍', color: 'from-primary to-secondary' },
            { label: 'Schedule Interviews', href: '/employer/applicants', emoji: '📅', color: 'from-accent to-primary' },
            { label: 'View Analytics', href: '/employer/analytics', emoji: '📊', color: 'from-secondary to-primary' },
          ].map((action) => (
            <motion.a
              key={action.label}
              href={action.href}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 rounded-xl bg-background border border-border 
                         hover:border-secondary/30 transition-all text-center"
            >
              <div className={`w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br ${action.color} 
                              flex items-center justify-center text-white text-xl`}>
                {action.emoji}
              </div>
              <span className="text-sm font-medium text-text">{action.label}</span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
