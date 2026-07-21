'use client'

import { motion } from 'framer-motion'

const adminStats = [
  { label: 'Total Users', value: '125,847', change: '+8.2%', up: true, emoji: '👥' },
  { label: 'Active Jobs', value: '34,291', change: '+12.5%', up: true, emoji: '💼' },
  { label: 'Applications', value: '892,103', change: '+15.3%', up: true, emoji: '📝' },
  { label: 'Revenue (MTD)', value: '$284,750', change: '+22.1%', up: true, emoji: '💰' },
]

const recentActivity = [
  { type: 'user', action: 'New user registered', user: 'alice@example.com', time: '2 min ago', icon: '👤' },
  { type: 'company', action: 'Company verified', company: 'TechCorp', time: '15 min ago', icon: '🏢' },
  { type: 'job', action: 'Job flagged as suspicious', job: 'Work from home $5000/day', time: '32 min ago', icon: '⚠️' },
  { type: 'payment', action: 'Payment failed', user: 'bob@example.com', time: '1 hour ago', icon: '💳' },
  { type: 'report', action: 'User reported', user: 'spam_account', time: '2 hours ago', icon: '🚨' },
]

const systemHealth = [
  { service: 'API Gateway', status: 'Healthy', uptime: '99.99%', icon: '🌐' },
  { service: 'AI Service', status: 'Healthy', uptime: '99.95%', icon: '🤖' },
  { service: 'Database', status: 'Healthy', uptime: '99.98%', icon: '🗄' },
  { service: 'Cache (Redis)', status: 'Warning', uptime: '99.80%', icon: '⚡' },
  { service: 'Email Service', status: 'Healthy', uptime: '99.92%', icon: '📧' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Admin Dashboard 📊</h1>
        <p className="text-text-secondary">Platform overview and system status</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {adminStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{stat.emoji}</span>
              <span className={`text-sm font-medium ${stat.up ? 'text-success' : 'text-error'}`}>
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-text">{stat.value}</div>
            <div className="text-sm text-text-secondary">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">🔔 Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border"
              >
                <span className="text-xl">{activity.icon}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-text">{activity.action}</div>
                  <div className="text-xs text-text-secondary">
                    {activity.user || activity.company || activity.job}
                  </div>
                </div>
                <span className="text-xs text-text-secondary">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">💚 System Health</h2>
          <div className="space-y-3">
            {systemHealth.map((service, index) => (
              <motion.div
                key={service.service}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border"
              >
                <span className="text-xl">{service.icon}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-text">{service.service}</div>
                  <div className="text-xs text-text-secondary">Uptime: {service.uptime}</div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  service.status === 'Healthy' 
                    ? 'bg-success/10 text-success' 
                    : 'bg-warning/10 text-warning'
                }`}>
                  {service.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">⚡ Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Approve Companies', emoji: '✅', href: '/admin/companies?filter=pending' },
            { label: 'Review Reports', emoji: '📋', href: '/admin/reports' },
            { label: 'Send Broadcast', emoji: '📢', href: '/admin/notifications' },
            { label: 'Export Data', emoji: '📥', href: '/admin/analytics?export=true' },
          ].map((action, index) => (
            <motion.a
              key={action.label}
              href={action.href}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 rounded-xl bg-background border border-border hover:border-primary/30 
                         transition-all text-center"
            >
              <span className="text-2xl block mb-2">{action.emoji}</span>
              <span className="text-sm font-medium text-text">{action.label}</span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
