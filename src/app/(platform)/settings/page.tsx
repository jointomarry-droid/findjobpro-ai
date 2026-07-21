'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

const settingsTabs = [
  { id: 'profile', label: 'Profile', emoji: '👤' },
  { id: 'account', label: 'Account', emoji: '🔐' },
  { id: 'notifications', label: 'Notifications', emoji: '🔔' },
  { id: 'ai', label: 'AI Preferences', emoji: '🤖' },
  { id: 'billing', label: 'Billing', emoji: '💳' },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Senior Software Engineer with 8+ years of experience in React, Node.js, and cloud technologies.',
    website: 'https://johndoe.dev',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Settings ⚙️</h1>
        <p className="text-text-secondary">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-4 rounded-2xl bg-surface border border-border"
        >
          <nav className="space-y-1">
            {settingsTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all
                  ${activeTab === tab.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:bg-surface-hover'}`}
              >
                <span className="text-lg">{tab.emoji}</span>
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3 p-6 rounded-2xl bg-surface border border-border"
        >
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-text">Profile Settings</h2>
              
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary 
                                flex items-center justify-center text-white text-2xl font-bold">
                  JD
                </div>
                <div>
                  <button className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                                     hover:border-primary/30 transition-all text-sm">
                    Change Avatar
                  </button>
                  <p className="text-xs text-text-secondary mt-1">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Full Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Email</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Phone</label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Location</label>
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Bio</label>
                <textarea
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Website</label>
                  <input
                    type="url"
                    value={profileData.website}
                    onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">LinkedIn</label>
                  <input
                    type="text"
                    value={profileData.linkedin}
                    onChange={(e) => setProfileData({ ...profileData, linkedin: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">GitHub</label>
                  <input
                    type="text"
                    value={profileData.github}
                    onChange={(e) => setProfileData({ ...profileData, github: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gradient px-6 py-3 rounded-xl font-semibold"
              >
                Save Changes
              </motion.button>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-text">AI Preferences</h2>
              
              <div className="p-4 rounded-xl bg-background border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text">Theme</div>
                    <div className="text-sm text-text-secondary">Choose your preferred color theme</div>
                  </div>
                  <ThemeToggle />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-background border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text">Default AI Provider</div>
                    <div className="text-sm text-text-secondary">Select your preferred AI model</div>
                  </div>
                  <select className="px-4 py-2 rounded-xl border border-border bg-surface text-text 
                                     focus:outline-none focus:ring-2 focus:ring-primary/50">
                    <option>OpenAI GPT-5</option>
                    <option>Anthropic Claude 4</option>
                    <option>Google Gemini 2.0</option>
                    <option>DeepSeek V3</option>
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-background border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text">AI Response Style</div>
                    <div className="text-sm text-text-secondary">Choose how detailed AI responses should be</div>
                  </div>
                  <select className="px-4 py-2 rounded-xl border border-border bg-surface text-text 
                                     focus:outline-none focus:ring-2 focus:ring-primary/50">
                    <option>Balanced</option>
                    <option>Concise</option>
                    <option>Detailed</option>
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-background border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text">AI Credits Remaining</div>
                    <div className="text-sm text-text-secondary">87 of 100 credits used this month</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold gradient-text">13</div>
                    <div className="text-xs text-text-secondary">remaining</div>
                  </div>
                </div>
                <div className="mt-3 h-2 bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" 
                       style={{ width: '87%' }} />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gradient px-6 py-3 rounded-xl font-semibold"
              >
                Save AI Preferences
              </motion.button>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-text">Billing & Subscription</h2>
              
              <div className="p-6 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold">PRO</span>
                      <span className="font-bold text-text">Pro Plan</span>
                    </div>
                    <div className="text-sm text-text-secondary">$19/month • Renews on Aug 15, 2026</div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                               hover:border-primary/30 transition-all text-sm"
                  >
                    Manage Subscription
                  </motion.button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium text-text">Payment Method</h3>
                <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-8 rounded bg-gradient-to-r from-blue-600 to-blue-400 flex items-center justify-center text-white text-xs font-bold">
                      VISA
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text">•••• •••• •••• 4242</div>
                      <div className="text-xs text-text-secondary">Expires 12/2027</div>
                    </div>
                  </div>
                  <button className="text-sm text-primary hover:text-primary/80 transition-colors">
                    Update
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium text-text">Recent Invoices</h3>
                {[
                  { date: 'Jul 15, 2026', amount: '$19.00', status: 'Paid' },
                  { date: 'Jun 15, 2026', amount: '$19.00', status: 'Paid' },
                  { date: 'May 15, 2026', amount: '$19.00', status: 'Paid' },
                ].map((invoice, index) => (
                  <div key={index} className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-lg">📄</span>
                      <div>
                        <div className="text-sm font-medium text-text">{invoice.date}</div>
                        <div className="text-xs text-text-secondary">Pro Plan Subscription</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-text">{invoice.amount}</span>
                      <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs">
                        {invoice.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
