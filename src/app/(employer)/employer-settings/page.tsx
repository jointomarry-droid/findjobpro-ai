'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

const settingsTabs = [
  { id: 'company', label: 'Company Profile', emoji: '🏢' },
  { id: 'notifications', label: 'Notifications', emoji: '🔔' },
  { id: 'team', label: 'Team Members', emoji: '👥' },
  { id: 'billing', label: 'Billing', emoji: '💳' },
  { id: 'integrations', label: 'Integrations', emoji: '🔗' },
]

export default function EmployerSettingsPage() {
  const [activeTab, setActiveTab] = useState('company')
  const [companyData, setCompanyData] = useState({
    name: 'TechCorp',
    industry: 'Technology',
    size: '500-1000',
    website: 'https://techcorp.com',
    description: 'Leading enterprise software company building the next generation of solutions.',
    headquarters: 'San Francisco, CA',
    founded: '2015',
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Company Settings ⚙️</h1>
        <p className="text-text-secondary">Manage your company account and preferences</p>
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
          {activeTab === 'company' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-text">Company Profile</h2>
              
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary to-secondary 
                                flex items-center justify-center text-white text-2xl font-bold">
                  T
                </div>
                <div>
                  <button className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                                     hover:border-primary/30 transition-all text-sm">
                    Change Logo
                  </button>
                  <p className="text-xs text-text-secondary mt-1">Recommended: 200x200px, PNG or SVG</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Company Name</label>
                  <input
                    type="text"
                    value={companyData.name}
                    onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Industry</label>
                  <input
                    type="text"
                    value={companyData.industry}
                    onChange={(e) => setCompanyData({ ...companyData, industry: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Company Size</label>
                  <select
                    value={companyData.size}
                    onChange={(e) => setCompanyData({ ...companyData, size: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option>1-10</option>
                    <option>11-50</option>
                    <option>51-200</option>
                    <option>201-500</option>
                    <option>500-1000</option>
                    <option>1000+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Website</label>
                  <input
                    type="url"
                    value={companyData.website}
                    onChange={(e) => setCompanyData({ ...companyData, website: e.target.value })}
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

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-text">Billing & Subscription</h2>
              
              <div className="p-6 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold">PRO</span>
                      <span className="font-bold text-text">Employer Pro Plan</span>
                    </div>
                    <div className="text-sm text-text-secondary">$99/month • Unlimited job postings</div>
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
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
