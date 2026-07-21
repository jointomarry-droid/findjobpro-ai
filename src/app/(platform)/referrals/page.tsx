'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const referrals = [
  {
    id: 1,
    referredUser: 'alice@example.com',
    referredName: 'Alice Johnson',
    status: 'hired',
    reward: '$500',
    date: '2026-06-15',
    role: 'Senior React Developer',
  },
  {
    id: 2,
    referredUser: 'bob@example.com',
    referredName: 'Bob Smith',
    status: 'interview',
    reward: 'Pending',
    date: '2026-07-10',
    role: 'AI Engineer',
  },
  {
    id: 3,
    referredUser: 'carol@example.com',
    referredName: 'Carol Williams',
    status: 'applied',
    reward: 'Pending',
    date: '2026-07-18',
    role: 'Full Stack Developer',
  },
]

const rewards = [
  { milestone: 'First Referral', requirement: '1 successful referral', reward: '$100 bonus', icon: '🎯' },
  { milestone: 'Power Referrer', requirement: '5 successful referrals', reward: '$500 bonus + Pro membership', icon: '⭐' },
  { milestone: 'Referral Champion', requirement: '10 successful referrals', reward: '$1,500 bonus + VIP status', icon: '🏆' },
]

export default function ReferralsPage() {
  const [referralLink] = useState('https://findjobpro.ai/ref/john-doe-12345')
  const [copied, setCopied] = useState(false)
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleInvite = () => {
    if (!inviteEmail) return
    alert(`Invitation sent to ${inviteEmail}!`)
    setInviteEmail('')
    setShowInviteModal(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Referral Program 🎁</h1>
        <p className="text-text-secondary">Refer friends and earn rewards</p>
      </div>

      {/* Referral Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Referrals', value: '3', emoji: '👥' },
          { label: 'Hired', value: '1', emoji: '✅' },
          { label: 'In Progress', value: '2', emoji: '⏳' },
          { label: 'Total Earned', value: '$500', emoji: '💰' },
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Share Referral Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">🔗 Share Your Referral Link</h2>
          <p className="text-sm text-text-secondary mb-4">
            Share this link with friends. When they sign up and get hired, you both earn rewards!
          </p>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-text text-sm"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={copyLink}
              className={`px-4 py-3 rounded-xl font-semibold transition-all ${
                copied ? 'bg-success text-white' : 'btn-gradient'
              }`}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </motion.button>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowInviteModal(true)}
              className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-primary/30 transition-all font-semibold"
            >
              📧 Email Invite
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-primary/30 transition-all font-semibold"
            >
              💬 Share on LinkedIn
            </motion.button>
          </div>
        </motion.div>

        {/* Reward Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">🏆 Reward Tiers</h2>
          <div className="space-y-4">
            {rewards.map((tier, index) => (
              <motion.div
                key={tier.milestone}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className={`p-4 rounded-xl border ${
                  index === 0 ? 'bg-success/5 border-success/20' : 'bg-background border-border'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{tier.icon}</span>
                  <div className="flex-1">
                    <div className="font-medium text-text">{tier.milestone}</div>
                    <div className="text-sm text-text-secondary">{tier.requirement}</div>
                  </div>
                  <span className="text-sm font-semibold text-success">{tier.reward}</span>
                </div>
                {index === 0 && (
                  <div className="mt-2 text-xs text-success font-medium">✓ Achieved!</div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Referral History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">📋 Referral History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Person</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Role</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Status</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Date</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Reward</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((referral, index) => (
                <motion.tr
                  key={referral.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary 
                                      flex items-center justify-center text-white text-sm font-bold">
                        {referral.referredName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-text text-sm">{referral.referredName}</div>
                        <div className="text-xs text-text-secondary">{referral.referredUser}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-text-secondary">{referral.role}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      referral.status === 'hired' ? 'bg-success/10 text-success' :
                      referral.status === 'interview' ? 'bg-primary/10 text-primary' :
                      'bg-warning/10 text-warning'
                    }`}>
                      {referral.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-text-secondary">{referral.date}</td>
                  <td className="px-4 py-4 text-sm font-medium text-text">{referral.reward}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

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
            <h2 className="text-xl font-bold text-text mb-4">Invite a Friend</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Email Address</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="friend@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <div className="text-sm text-text-secondary">
                  Your friend will receive an email invitation to join FindJobPro AI. 
                  When they sign up and get hired through our platform, you&apos;ll both earn rewards!
                </div>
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
