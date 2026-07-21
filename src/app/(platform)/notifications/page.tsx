'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

const notifications = [
  {
    id: 1,
    type: 'application',
    title: 'Application Update',
    message: 'Your application for Senior React Developer at TechCorp has moved to interview stage',
    time: '2 hours ago',
    read: false,
    icon: '📋',
    link: '/jobs/applications',
  },
  {
    id: 2,
    type: 'ai',
    title: 'AI Job Match',
    message: 'We found 5 new jobs that match your profile with 90%+ compatibility',
    time: '5 hours ago',
    read: false,
    icon: '🤖',
    link: '/jobs',
  },
  {
    id: 3,
    type: 'career',
    title: 'Career Coach Tip',
    message: 'Based on your resume, consider learning AWS to increase your match rate by 15%',
    time: '1 day ago',
    read: true,
    icon: '💡',
    link: '/career/coach',
  },
  {
    id: 4,
    type: 'interview',
    title: 'Interview Reminder',
    message: 'You have an interview scheduled with InnovateLabs tomorrow at 2:00 PM',
    time: '1 day ago',
    read: true,
    icon: '📅',
    link: '/interview/practice',
  },
  {
    id: 5,
    type: 'system',
    title: 'New Feature',
    message: 'Check out our new AI Cover Letter Generator - create personalized letters in seconds',
    time: '3 days ago',
    read: true,
    icon: '✨',
    link: '/resume/cover-letter',
  },
]

export default function NotificationsPage() {
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const [notifs, setNotifs] = useState(notifications)

  const filtered = filter === 'all' ? notifs : notifs.filter(n => !n.read)
  const unreadCount = notifs.filter(n => !n.read).length

  const markAsRead = (id: number) => {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllAsRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Notifications 🔔</h1>
          <p className="text-text-secondary">
            {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={markAllAsRead}
            className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                       hover:border-primary/30 transition-all text-sm font-medium"
          >
            Mark all as read
          </motion.button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            filter === 'all'
              ? 'bg-primary text-white'
              : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            filter === 'unread'
              ? 'bg-primary text-white'
              : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
              notification.read
                ? 'bg-surface border-border'
                : 'bg-primary/5 border-primary/20 hover:border-primary/30'
            }`}
            onClick={() => markAsRead(notification.id)}
          >
            <Link href={notification.link} className="flex items-start gap-4">
              <span className="text-2xl">{notification.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-text">{notification.title}</span>
                  {!notification.read && (
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>
                <p className="text-sm text-text-secondary mt-1">{notification.message}</p>
              </div>
              <span className="text-xs text-text-secondary whitespace-nowrap">{notification.time}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-12 rounded-2xl bg-surface border border-border text-center"
        >
          <div className="text-6xl mb-4">🔔</div>
          <h3 className="text-xl font-bold text-text mb-2">
            {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
          </h3>
          <p className="text-text-secondary">
            {filter === 'unread' 
              ? 'You\'re all caught up!' 
              : 'Notifications about your applications, job matches, and more will appear here'}
          </p>
        </motion.div>
      )}
    </div>
  )
}
