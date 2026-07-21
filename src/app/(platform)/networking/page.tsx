'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const connections = [
  {
    id: 1,
    name: 'Alice Johnson',
    role: 'Senior Software Engineer',
    company: 'Google',
    avatar: '👩‍💻',
    mutualConnections: 12,
    status: 'connected',
    skills: ['React', 'TypeScript', 'System Design'],
  },
  {
    id: 2,
    name: 'Bob Smith',
    role: 'Tech Lead',
    company: 'Meta',
    avatar: '👨‍💼',
    mutualConnections: 8,
    status: 'connected',
    skills: ['Node.js', 'AWS', 'Architecture'],
  },
  {
    id: 3,
    name: 'Carol Williams',
    role: 'Product Manager',
    company: 'Amazon',
    avatar: '👩‍💼',
    mutualConnections: 5,
    status: 'pending',
    skills: ['Product Strategy', 'Agile', 'Data Analysis'],
  },
]

const suggestions = [
  {
    id: 4,
    name: 'David Brown',
    role: 'Staff Engineer',
    company: 'Netflix',
    avatar: '👨‍💻',
    mutualConnections: 15,
    skills: ['React', 'Performance', 'Web Vitals'],
    reason: 'Shares your React expertise',
  },
  {
    id: 5,
    name: 'Emma Davis',
    role: 'Engineering Manager',
    company: 'Stripe',
    avatar: '👩‍💻',
    mutualConnections: 10,
    skills: ['Leadership', 'Team Building', 'FinTech'],
    reason: 'Career path alignment',
  },
  {
    id: 6,
    name: 'Frank Wilson',
    role: 'AI Engineer',
    company: 'OpenAI',
    avatar: '🤖',
    mutualConnections: 7,
    skills: ['Machine Learning', 'Python', 'AI'],
    reason: 'Interest in AI technology',
  },
  {
    id: 7,
    name: 'Grace Lee',
    role: 'DevOps Lead',
    company: 'AWS',
    avatar: '☁️',
    mutualConnections: 9,
    skills: ['Kubernetes', 'Docker', 'CI/CD'],
    reason: 'Cloud infrastructure expertise',
  },
]

export default function NetworkingPage() {
  const [activeTab, setActiveTab] = useState<'connections' | 'suggestions' | 'pending'>('connections')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSuggestions = suggestions.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Networking 🤝</h1>
        <p className="text-text-secondary">Connect with professionals in your industry</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Connections', value: '247', emoji: '👥' },
          { label: 'Pending', value: '5', emoji: '⏳' },
          { label: 'Profile Views', value: '892', emoji: '👁' },
          { label: 'Search Appearances', value: '2.3k', emoji: '🔍' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-surface border border-border"
          >
            <div className="flex items-center gap-2 mb-2">
              <span>{stat.emoji}</span>
              <span className="text-sm text-text-secondary">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-text">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search by name, company, or skill..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-6 py-4 rounded-2xl border border-border bg-surface text-text 
                     placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {[
          { id: 'connections', label: 'My Connections', count: connections.length },
          { id: 'suggestions', label: 'Suggestions', count: suggestions.length },
          { id: 'pending', label: 'Pending', count: 3 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Connections List */}
      {activeTab === 'connections' && (
        <div className="space-y-4">
          {connections.map((connection, index) => (
            <motion.div
              key={connection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary 
                                flex items-center justify-center text-2xl">
                  {connection.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-text">{connection.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs">
                      ✓ Connected
                    </span>
                  </div>
                  <div className="text-sm text-text-secondary">{connection.role} at {connection.company}</div>
                  <div className="text-xs text-text-secondary mt-1">
                    {connection.mutualConnections} mutual connections
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                               hover:border-primary/30 transition-all text-sm"
                  >
                    💬 Message
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                               hover:border-primary/30 transition-all text-sm"
                  >
                    👁 Profile
                  </motion.button>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {connection.skills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Suggestions */}
      {activeTab === 'suggestions' && (
        <div className="space-y-4">
          {filteredSuggestions.map((suggestion, index) => (
            <motion.div
              key={suggestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary 
                                flex items-center justify-center text-2xl">
                  {suggestion.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-text">{suggestion.name}</h3>
                  <div className="text-sm text-text-secondary">{suggestion.role} at {suggestion.company}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-text-secondary">
                      {suggestion.mutualConnections} mutual connections
                    </span>
                    <span className="text-xs text-primary">• {suggestion.reason}</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-xl btn-gradient text-sm font-semibold"
                >
                  + Connect
                </motion.button>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {suggestion.skills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Pending */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          {connections.filter(c => c.status === 'pending').map((connection, index) => (
            <motion.div
              key={connection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary 
                                flex items-center justify-center text-2xl">
                  {connection.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-text">{connection.name}</h3>
                  <div className="text-sm text-text-secondary">{connection.role} at {connection.company}</div>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-xl btn-gradient text-sm font-semibold"
                  >
                    Accept
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                               hover:border-primary/30 transition-all text-sm"
                  >
                    Decline
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* AI Suggestion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-start gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-bold text-text mb-2">AI Networking Insight</h3>
            <p className="text-sm text-text-secondary">
              Based on your career goals, connecting with <span className="text-primary font-semibold">David Brown</span> at{' '}
              <span className="text-primary font-semibold">Netflix</span> could help you learn about performance optimization 
              and web vitals. He has <span className="font-semibold">15 mutual connections</span> and shares your React expertise.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
