'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function CompanyPage() {
  const [companyData, setCompanyData] = useState({
    name: 'TechCorp AI',
    description: 'Leading AI technology company building the future of work. We specialize in machine learning, natural language processing, and intelligent automation solutions.',
    website: 'https://techcorp.ai',
    industry: 'Technology',
    companySize: '201-500',
    foundedYear: '2018',
    headquartersCountry: 'United States',
    headquartersCity: 'San Francisco, CA',
    logoUrl: '',
    coverUrl: '',
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Company Profile 🏢</h1>
        <p className="text-text-secondary">Manage your company information and branding</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">📋 Company Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Company Name *</label>
                <input
                  type="text"
                  value={companyData.name}
                  onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Description *</label>
                <textarea
                  value={companyData.description}
                  onChange={(e) => setCompanyData({ ...companyData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Website</label>
                <input
                  type="url"
                  value={companyData.website}
                  onChange={(e) => setCompanyData({ ...companyData, website: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
            </div>
          </motion.div>

          {/* Company Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">📊 Company Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Industry</label>
                <input
                  type="text"
                  value={companyData.industry}
                  onChange={(e) => setCompanyData({ ...companyData, industry: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Company Size</label>
                <select
                  value={companyData.companySize}
                  onChange={(e) => setCompanyData({ ...companyData, companySize: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-500">201-500</option>
                  <option value="501-1000">501-1000</option>
                  <option value="1000+">1000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Founded Year</label>
                <input
                  type="number"
                  value={companyData.foundedYear}
                  onChange={(e) => setCompanyData({ ...companyData, foundedYear: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">Country</label>
                <input
                  type="text"
                  value={companyData.headquartersCountry}
                  onChange={(e) => setCompanyData({ ...companyData, headquartersCountry: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-text mb-2">City</label>
                <input
                  type="text"
                  value={companyData.headquartersCity}
                  onChange={(e) => setCompanyData({ ...companyData, headquartersCity: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
              </div>
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full btn-gradient py-4 rounded-xl font-semibold text-lg"
          >
            💾 Save Changes
          </motion.button>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Logo Upload */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">🎨 Company Logo</h2>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-secondary to-accent 
                              flex items-center justify-center text-4xl text-white mb-4">
                {companyData.name.charAt(0)}
              </div>
              <button className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                                 hover:border-secondary/30 transition-all text-sm">
                Upload Logo
              </button>
            </div>
          </motion.div>

          {/* Verification Status */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">✅ Verification Status</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-success flex items-center justify-center text-white text-xs">✓</span>
                <span className="text-sm text-text">Email Verified</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-success flex items-center justify-center text-white text-xs">✓</span>
                <span className="text-sm text-text">Phone Verified</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-warning flex items-center justify-center text-text text-xs">!</span>
                <span className="text-sm text-text">Business Verification</span>
              </div>
            </div>
          </motion.div>

          {/* Company Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h2 className="text-lg font-bold text-text mb-4">📊 Company Stats</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Jobs Posted</span>
                <span className="font-semibold text-text">24</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Hired</span>
                <span className="font-semibold text-text">18</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Company Rating</span>
                <span className="font-semibold text-text">4.8 ⭐</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
