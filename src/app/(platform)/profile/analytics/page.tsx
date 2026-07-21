'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

const profileData = {
  completionScore: 78,
  sections: [
    { name: 'Basic Info', complete: true, score: 100 },
    { name: 'Resume', complete: true, score: 92 },
    { name: 'Work Experience', complete: true, score: 85 },
    { name: 'Education', complete: true, score: 100 },
    { name: 'Skills', complete: false, score: 60 },
    { name: 'Portfolio', complete: false, score: 0 },
    { name: 'Certifications', complete: false, score: 0 },
  ],
}

const analytics = {
  profileViews: { total: 342, change: 12.5, trend: 'up' },
  searchAppearances: { total: 1847, change: 8.3, trend: 'up' },
  applicationRate: { total: '4.2%', change: 0.8, trend: 'up' },
  interviewRate: { total: '18%', change: 3.2, trend: 'up' },
  profileViewsByMonth: [
    { month: 'Feb', views: 45 },
    { month: 'Mar', views: 78 },
    { month: 'Apr', views: 95 },
    { month: 'May', views: 112 },
    { month: 'Jun', views: 145 },
    { month: 'Jul', views: 187 },
  ],
  topSearchTerms: [
    { term: 'React Developer', views: 89 },
    { term: 'Frontend Engineer', views: 67 },
    { term: 'TypeScript', views: 54 },
    { term: 'Full Stack', views: 43 },
    { term: 'Software Engineer', views: 38 },
  ],
  recentActivity: [
    { action: 'Profile viewed by TechCorp', time: '2 hours ago', icon: '👁' },
    { action: 'Application viewed by InnovateLabs', time: '5 hours ago', icon: '📋' },
    { action: 'Search appearance: "React Developer"', time: '1 day ago', icon: '🔍' },
    { action: 'Profile viewed by StartupXYZ', time: '2 days ago', icon: '👁' },
  ],
}

export default function ProfileAnalyticsPage() {
  const maxViews = Math.max(...analytics.profileViewsByMonth.map(m => m.views))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Profile & Analytics 📊</h1>
        <p className="text-text-secondary">Track your profile performance and visibility</p>
      </div>

      {/* Profile Completion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-text">Profile Completion</h2>
          <span className="text-2xl font-bold gradient-text">{profileData.completionScore}%</span>
        </div>
        <div className="h-3 bg-border rounded-full overflow-hidden mb-4">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${profileData.completionScore}%` }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {profileData.sections.map((section) => (
            <div
              key={section.name}
              className={`p-3 rounded-xl border text-center ${
                section.complete
                  ? 'bg-success/5 border-success/20'
                  : 'bg-warning/5 border-warning/20'
              }`}
            >
              <div className={`text-lg mb-1 ${section.complete ? 'text-success' : 'text-warning'}`}>
                {section.complete ? '✓' : '○'}
              </div>
              <div className="text-xs font-medium text-text">{section.name}</div>
              <div className="text-xs text-text-secondary">{section.score}%</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Profile Views', data: analytics.profileViews, emoji: '👁' },
          { label: 'Search Appearances', data: analytics.searchAppearances, emoji: '🔍' },
          { label: 'Application Rate', data: analytics.applicationRate, emoji: '📝' },
          { label: 'Interview Rate', data: analytics.interviewRate, emoji: '🎯' },
        ].map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{item.emoji}</span>
              <span className={`text-sm font-medium ${
                item.data.trend === 'up' ? 'text-success' : 'text-error'
              }`}>
                {item.data.change > 0 ? '+' : ''}{item.data.change}%
              </span>
            </div>
            <div className="text-2xl font-bold text-text">{item.data.total}</div>
            <div className="text-sm text-text-secondary">{item.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">Profile Views Over Time</h2>
          <div className="flex items-end justify-between h-40 gap-2">
            {analytics.profileViewsByMonth.map((item, index) => (
              <div key={item.month} className="flex-1 flex flex-col items-center">
                <div className="w-full flex justify-center">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(item.views / maxViews) * 100}%` }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="w-full max-w-[40px] bg-gradient-to-t from-primary to-secondary rounded-t-lg"
                  />
                </div>
                <span className="text-xs text-text-secondary mt-2">{item.month}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Search Terms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">Top Search Terms</h2>
          <div className="space-y-3">
            {analytics.topSearchTerms.map((term, index) => (
              <div key={term.term} className="flex items-center gap-3">
                <span className="text-sm font-medium text-text-secondary w-6">{index + 1}.</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-text">{term.term}</span>
                    <span className="text-xs text-text-secondary">{term.views} views</span>
                  </div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(term.views / analytics.topSearchTerms[0].views) * 100}%` }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {analytics.recentActivity.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border"
            >
              <span className="text-xl">{activity.icon}</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-text">{activity.action}</div>
              </div>
              <span className="text-xs text-text-secondary">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Edit Profile', emoji: '✏️', href: '/settings' },
          { label: 'View Resume', emoji: '📄', href: '/resume/builder' },
          { label: 'Skill Gap Analysis', emoji: '🔍', href: '/career/skills-gap' },
          { label: 'Career Coach', emoji: '🎯', href: '/career/coach' },
        ].map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="p-4 rounded-xl bg-surface border border-border hover:border-primary/30 
                       transition-all text-center"
          >
            <span className="text-2xl block mb-2">{link.emoji}</span>
            <span className="text-sm font-medium text-text">{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
