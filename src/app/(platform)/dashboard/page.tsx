'use client'

import { motion } from 'framer-motion'
import { useJobs, useApplications, useConversations } from '@/hooks'
import { DashboardSkeleton } from '@/components/skeletons'

const recentActivity = [
  { type: 'application', title: 'Applied to Software Engineer at Google', time: '2 hours ago', emoji: '📝' },
  { type: 'interview', title: 'Interview scheduled with Microsoft', time: '5 hours ago', emoji: '🎤' },
  { type: 'resume', title: 'Resume score improved to 92%', time: '1 day ago', emoji: '📊' },
  { type: 'match', title: 'New 95% match: Senior Developer at Amazon', time: '1 day ago', emoji: '🎯' },
  { type: 'message', title: 'New message from Meta recruiter', time: '2 days ago', emoji: '💬' },
]

export default function DashboardPage() {
  const { data: jobs, isLoading: jobsLoading } = useJobs()
  const { data: applications, isLoading: appsLoading } = useApplications()
  const { data: conversations, isLoading: msgsLoading } = useConversations()

  const isLoading = jobsLoading || appsLoading || msgsLoading

  if (isLoading) {
    return <DashboardSkeleton />
  }

  const stats = [
    { label: 'Applications', value: String(applications?.length || 0), change: '+8 this week', emoji: '📋', trend: 'up' },
    { label: 'Profile Views', value: '156', change: '+23%', emoji: '👀', trend: 'up' },
    { label: 'Interview Invites', value: '5', change: '+2 this week', emoji: '🎤', trend: 'up' },
    { label: 'Messages', value: String(conversations?.length || 0), change: 'active', emoji: '💬', trend: 'neutral' },
  ]

  const recommendedJobs = (jobs || []).slice(0, 3).map(job => ({
    ...job,
    match: job.matchScore || 92,
    emoji: '🟢',
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Welcome back! 👋</h1>
        <p className="text-text-secondary">Here&apos;s what&apos;s happening with your job search</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 
                       transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{stat.emoji}</span>
              <span className={`text-xs font-medium px-2 py-1 rounded-full
                ${stat.trend === 'up' ? 'bg-success/10 text-success' : 'bg-text-secondary/10 text-text-secondary'}`}>
                {stat.change}
              </span>
            </div>
            <div className="text-3xl font-bold gradient-text">{stat.value}</div>
            <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-4 p-3 rounded-xl hover:bg-surface-hover 
                           transition-colors cursor-pointer"
              >
                <span className="text-xl mt-0.5">{activity.emoji}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-text">{activity.title}</div>
                  <div className="text-xs text-text-secondary mt-1">{activity.time}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { label: 'Build Resume', href: '/resume/builder', emoji: '📝', color: 'from-primary to-secondary' },
              { label: 'Find Jobs', href: '/jobs', emoji: '🔍', color: 'from-secondary to-accent' },
              { label: 'Practice Interview', href: '/interview/practice', emoji: '🎤', color: 'from-accent to-primary' },
              { label: 'Career Coach', href: '/career/coach', emoji: '🎯', color: 'from-primary to-accent' },
            ].map((action) => (
              <motion.a
                key={action.label}
                href={action.href}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-background 
                           border border-border hover:border-primary/30 transition-all"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} 
                                flex items-center justify-center text-white text-lg`}>
                  {action.emoji}
                </div>
                <span className="font-medium text-text">{action.label}</span>
                <svg className="w-4 h-4 text-text-secondary ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recommended Jobs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-text">🎯 AI Recommended Jobs</h2>
          <a href="/jobs" className="text-sm text-primary hover:text-primary/80 transition-colors">
            View all →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendedJobs.map((job, index) => (
            <motion.div
              key={job.id || index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-4 rounded-xl bg-background border border-border 
                         hover:border-primary/30 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{job.emoji}</span>
                <span className="text-lg font-bold gradient-text">{job.match}%</span>
              </div>
              <h3 className="font-semibold text-text">{job.title}</h3>
              <p className="text-sm text-text-secondary">{job.company}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-sm text-success font-medium">{job.salary}</span>
                {job.type === 'Remote' && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    Remote
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
