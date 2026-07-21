'use client'

import { motion } from 'framer-motion'

const overviewStats = [
  { label: 'Total Views', value: '12,450', change: '+18%', emoji: '👀' },
  { label: 'Total Applications', value: '1,284', change: '+24%', emoji: '📋' },
  { label: 'Interview Rate', value: '32%', change: '+5%', emoji: '🎤' },
  { label: 'Hire Rate', value: '12%', change: '+2%', emoji: '🎉' },
]

const monthlyData = [
  { month: 'Jan', views: 1200, applications: 120, interviews: 38, hires: 5 },
  { month: 'Feb', views: 1400, applications: 145, interviews: 42, hires: 6 },
  { month: 'Mar', views: 1600, applications: 168, interviews: 48, hires: 7 },
  { month: 'Apr', views: 1800, applications: 192, interviews: 55, hires: 8 },
  { month: 'May', views: 2100, applications: 224, interviews: 62, hires: 9 },
  { month: 'Jun', views: 2450, applications: 284, interviews: 72, hires: 12 },
]

const topSkills = [
  { skill: 'React', demand: 89, supply: 67 },
  { skill: 'TypeScript', demand: 85, supply: 72 },
  { skill: 'Node.js', demand: 78, supply: 65 },
  { skill: 'Python', demand: 82, supply: 58 },
  { skill: 'AWS', demand: 75, supply: 45 },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Analytics 📈</h1>
        <p className="text-text-secondary">Track your hiring performance and insights</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border"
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
        {/* Monthly Trends Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">📊 Monthly Trends</h2>
          <div className="h-64 flex items-end gap-2">
            {monthlyData.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex gap-1 items-end justify-center" style={{ height: '200px' }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.views / 2500) * 180}px` }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="w-3 bg-primary/60 rounded-t"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.applications / 300) * 180}px` }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="w-3 bg-secondary/60 rounded-t"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.interviews / 80) * 180}px` }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="w-3 bg-accent/60 rounded-t"
                  />
                </div>
                <span className="text-xs text-text-secondary">{data.month}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary/60" />
              <span className="text-xs text-text-secondary">Views</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-secondary/60" />
              <span className="text-xs text-text-secondary">Applications</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-accent/60" />
              <span className="text-xs text-text-secondary">Interviews</span>
            </div>
          </div>
        </motion.div>

        {/* Top Skills in Demand */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">🛠 Skills Demand</h2>
          <div className="space-y-4">
            {topSkills.map((skill, index) => (
              <div key={skill.skill}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-text">{skill.skill}</span>
                  <span className="text-text-secondary">{skill.demand}%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.demand}%` }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="h-full bg-gradient-to-r from-secondary to-accent rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Hiring Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">🔄 Hiring Pipeline</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { stage: 'Applied', count: 284, color: 'from-primary to-secondary' },
            { stage: 'Screening', count: 156, color: 'from-secondary to-accent' },
            { stage: 'Interview', count: 72, color: 'from-accent to-primary' },
            { stage: 'Offer', count: 18, color: 'from-primary to-accent' },
            { stage: 'Hired', count: 12, color: 'from-success to-secondary' },
          ].map((stage, index) => (
            <motion.div
              key={stage.stage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="text-center p-4 rounded-xl bg-background border border-border"
            >
              <div className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br ${stage.color} 
                              flex items-center justify-center text-white text-xl font-bold`}>
                {stage.count}
              </div>
              <div className="text-sm font-medium text-text">{stage.stage}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
