'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const teamMembers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@techcorp.com',
    role: 'Admin',
    status: 'active',
    avatar: 'JD',
    lastActive: '2 hours ago',
    permissions: ['manage_jobs', 'view_applicants', 'manage_team', 'billing'],
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@techcorp.com',
    role: 'Recruiter',
    status: 'active',
    avatar: 'JS',
    lastActive: '1 hour ago',
    permissions: ['manage_jobs', 'view_applicants', 'message_candidates'],
  },
  {
    id: 3,
    name: 'Bob Wilson',
    email: 'bob@techcorp.com',
    role: 'Hiring Manager',
    status: 'active',
    avatar: 'BW',
    lastActive: '3 hours ago',
    permissions: ['view_applicants', 'schedule_interviews', 'message_candidates'],
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice@techcorp.com',
    role: 'Viewer',
    status: 'pending',
    avatar: 'AB',
    lastActive: 'Never',
    permissions: ['view_jobs'],
  },
]

const permissionLabels: Record<string, string> = {
  manage_jobs: 'Create & Edit Jobs',
  view_applicants: 'View Applicants',
  message_candidates: 'Message Candidates',
  schedule_interviews: 'Schedule Interviews',
  manage_team: 'Manage Team',
  billing: 'Billing Access',
}

export default function EmployerTeamPage() {
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('Recruiter')

  const handleInvite = () => {
    if (!inviteEmail) return
    alert(`Invitation sent to ${inviteEmail}`)
    setInviteEmail('')
    setShowInviteModal(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Team Management 👥</h1>
          <p className="text-text-secondary">Manage your team members and their permissions</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowInviteModal(true)}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          + Invite Member
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Team Members', value: '4', emoji: '👥' },
          { label: 'Active', value: '3', emoji: '✅' },
          { label: 'Pending Invites', value: '1', emoji: '📧' },
          { label: 'Roles', value: '4', emoji: '🔑' },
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

      {/* Team List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-surface border border-border overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Member</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Role</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Permissions</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-text">Last Active</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-text">Actions</th>
            </tr>
          </thead>
          <tbody>
            {teamMembers.map((member, index) => (
              <motion.tr
                key={member.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-border last:border-0 hover:bg-surface-hover transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary 
                                    flex items-center justify-center text-white font-bold text-sm">
                      {member.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-text">{member.name}</div>
                      <div className="text-xs text-text-secondary">{member.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    member.role === 'Admin' ? 'bg-error/10 text-error' :
                    member.role === 'Recruiter' ? 'bg-primary/10 text-primary' :
                    member.role === 'Hiring Manager' ? 'bg-secondary/10 text-secondary' :
                    'bg-background text-text-secondary'
                  }`}>
                    {member.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    member.status === 'active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                  }`}>
                    {member.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {member.permissions.slice(0, 2).map((p) => (
                      <span key={p} className="px-2 py-0.5 rounded-full bg-background text-xs text-text-secondary">
                        {permissionLabels[p]?.split(' ')[0]}
                      </span>
                    ))}
                    {member.permissions.length > 2 && (
                      <span className="px-2 py-0.5 rounded-full bg-background text-xs text-text-secondary">
                        +{member.permissions.length - 2}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">{member.lastActive}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 rounded-lg hover:bg-background transition-colors text-primary">✏️</button>
                    <button className="p-2 rounded-lg hover:bg-background transition-colors text-error">🗑</button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Role Descriptions */}
      <div className="p-6 rounded-2xl bg-surface border border-border">
        <h2 className="text-lg font-bold text-text mb-4">Role Permissions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { role: 'Admin', permissions: ['Full access', 'Manage team', 'Billing'], color: 'error' },
            { role: 'Recruiter', permissions: ['Manage jobs', 'View applicants', 'Message candidates'], color: 'primary' },
            { role: 'Hiring Manager', permissions: ['View applicants', 'Schedule interviews', 'Message'], color: 'secondary' },
            { role: 'Viewer', permissions: ['View jobs', 'View applicants (read-only)'], color: 'text-secondary' },
          ].map((r) => (
            <div key={r.role} className="p-4 rounded-xl bg-background border border-border">
              <h3 className={`font-bold mb-2 text-${r.color}`}>{r.role}</h3>
              <ul className="space-y-1">
                {r.permissions.map((p) => (
                  <li key={p} className="text-sm text-text-secondary flex items-center gap-2">
                    <span className="text-success">✓</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowInviteModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md p-6 rounded-2xl bg-surface border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-text mb-4">Invite Team Member</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Email Address</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option>Viewer</option>
                  <option>Recruiter</option>
                  <option>Hiring Manager</option>
                  <option>Admin</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-background border border-border">
                <div className="text-sm font-medium text-text mb-1">Role Permissions:</div>
                <ul className="text-sm text-text-secondary space-y-1">
                  {inviteRole === 'Viewer' && <li>• View jobs and applicants (read-only)</li>}
                  {inviteRole === 'Recruiter' && <li>• Manage jobs, view applicants, message candidates</li>}
                  {inviteRole === 'Hiring Manager' && <li>• View applicants, schedule interviews, message</li>}
                  {inviteRole === 'Admin' && <li>• Full access including team management and billing</li>}
                </ul>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all font-medium"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleInvite}
                  className="flex-1 py-3 rounded-xl btn-gradient font-semibold"
                >
                  Send Invitation
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
