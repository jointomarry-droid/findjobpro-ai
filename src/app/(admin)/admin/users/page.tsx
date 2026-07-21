'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Job Seeker', status: 'Active', joinDate: '2026-01-15', aiCredits: 45 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Employer', status: 'Active', joinDate: '2026-02-20', aiCredits: 89 },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Job Seeker', status: 'Suspended', joinDate: '2026-03-10', aiCredits: 12 },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Recruiter', status: 'Active', joinDate: '2026-04-05', aiCredits: 67 },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Job Seeker', status: 'Active', joinDate: '2026-05-12', aiCredits: 34 },
]

export default function AdminUsersPage() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filteredUsers = users.filter(user => {
    const matchesFilter = filter === 'all' || user.role.toLowerCase().includes(filter)
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
                          user.email.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Users Management 👥</h1>
          <p className="text-text-secondary">Manage platform users and their accounts</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                     hover:border-primary/30 transition-all text-sm"
        >
          📥 Export CSV
        </motion.button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 max-w-md px-4 py-2.5 rounded-xl border border-border bg-surface text-text 
                     focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <div className="flex gap-2">
          {['all', 'job seeker', 'employer', 'recruiter'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-surface border border-border overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">User</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Role</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Joined</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">AI Credits</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-text">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-border last:border-0 hover:bg-surface-hover transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary 
                                    flex items-center justify-center text-white font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-text">{user.name}</div>
                      <div className="text-xs text-text-secondary">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs">
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    user.status === 'Active' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">{user.joinDate}</td>
                <td className="px-6 py-4 text-sm text-text">{user.aiCredits}/100</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 rounded-lg hover:bg-background transition-colors text-primary">
                      ✏️
                    </button>
                    <button className="p-2 rounded-lg hover:bg-background transition-colors text-warning">
                      ⏸
                    </button>
                    <button className="p-2 rounded-lg hover:bg-background transition-colors text-error">
                      🚫
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-text-secondary">
          Showing {filteredUsers.length} of {users.length} users
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`px-3 py-2 rounded-xl text-sm ${
                page === 1 ? 'bg-primary text-white' : 'bg-surface border border-border text-text-secondary'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
