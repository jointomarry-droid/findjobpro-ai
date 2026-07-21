'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const locations = [
  'San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX',
  'Boston, MA', 'Chicago, IL', 'Los Angeles, CA', 'Denver, CO',
  'Remote (US)', 'London, UK', 'Berlin, Germany', 'Toronto, Canada',
]

export default function SalaryEstimatorPage() {
  const [formData, setFormData] = useState({
    role: '',
    location: '',
    experience: '',
    skills: '',
  })
  const [salaryData, setSalaryData] = useState<null | {
    base: { min: number; median: number; max: number }
    total: { min: number; median: number; max: number }
    breakdown: { salary: number; equity: number; bonus: number; benefits: number }
  }>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const handleCalculate = async () => {
    setIsCalculating(true)
    setTimeout(() => {
      setSalaryData({
        base: { min: 120000, median: 155000, max: 200000 },
        total: { min: 150000, median: 195000, max: 280000 },
        breakdown: { salary: 155000, equity: 25000, bonus: 10000, benefits: 5000 },
      })
      setIsCalculating(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">AI Salary Estimator 💰</h1>
        <p className="text-text-secondary">Know your worth with AI-powered salary insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">🎯 Your Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">Job Role *</label>
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="e.g., Senior Software Engineer"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                           placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Location *</label>
              <select
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                           focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Select location</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Experience Level *</label>
              <select
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                           focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Select experience</option>
                <option value="0-2">0-2 years (Junior)</option>
                <option value="3-5">3-5 years (Mid)</option>
                <option value="6-8">6-8 years (Senior)</option>
                <option value="9-12">9-12 years (Lead)</option>
                <option value="13+">13+ years (Executive)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Key Skills</label>
              <input
                type="text"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                placeholder="e.g., React, Node.js, AWS"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                           placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCalculate}
              disabled={isCalculating}
              className="w-full btn-gradient py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {isCalculating ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span> Calculating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span>🤖</span> Calculate Salary
                </span>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {salaryData ? (
            <>
              {/* Salary Range */}
              <div className="p-6 rounded-2xl bg-surface border border-border">
                <h2 className="text-lg font-bold text-text mb-4">💵 Estimated Salary Range</h2>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 rounded-xl bg-background border border-border">
                    <div className="text-sm text-text-secondary mb-1">Low</div>
                    <div className="text-2xl font-bold text-text">${(salaryData.base.min / 1000).toFixed(0)}K</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-primary/10 border border-primary/30">
                    <div className="text-sm text-primary mb-1">Median</div>
                    <div className="text-3xl font-bold gradient-text">${(salaryData.base.median / 1000).toFixed(0)}K</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-background border border-border">
                    <div className="text-sm text-text-secondary mb-1">High</div>
                    <div className="text-2xl font-bold text-text">${(salaryData.base.max / 1000).toFixed(0)}K</div>
                  </div>
                </div>

                {/* Visual Bar */}
                <div className="relative h-4 bg-border rounded-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-primary to-secondary/40 rounded-full" />
                  <div className="absolute top-1/2 left-[55%] -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-primary shadow-lg" />
                </div>
              </div>

              {/* Total Compensation */}
              <div className="p-6 rounded-2xl bg-surface border border-border">
                <h2 className="text-lg font-bold text-text mb-4">📊 Total Compensation</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(salaryData.breakdown).map(([key, value], index) => (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="text-center p-4 rounded-xl bg-background border border-border"
                    >
                      <div className="text-2xl mb-2">
                        {key === 'salary' ? '💵' : key === 'equity' ? '📈' : key === 'bonus' ? '🎁' : '🛡'}
                      </div>
                      <div className="text-xl font-bold gradient-text">${(value / 1000).toFixed(0)}K</div>
                      <div className="text-xs text-text-secondary capitalize">{key}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="p-6 rounded-2xl bg-surface border border-border">
                <h2 className="text-lg font-bold text-text mb-4">💡 AI Insights</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-primary/5">
                    <span className="text-lg">🎯</span>
                    <div>
                      <div className="font-medium text-text">Market Position</div>
                      <div className="text-sm text-text-secondary">Your skills command a salary in the top 25% for this role</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-success/5">
                    <span className="text-lg">📈</span>
                    <div>
                      <div className="font-medium text-text">Growth Potential</div>
                      <div className="text-sm text-text-secondary">Expected 15-20% salary growth over next 2 years</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-warning/5">
                    <span className="text-lg">💡</span>
                    <div>
                      <div className="font-medium text-text">Negotiation Tip</div>
                      <div className="text-sm text-text-secondary">Focus on equity and signing bonus for additional 15-20% value</div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 rounded-2xl bg-surface border border-border text-center">
              <div className="text-6xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-text mb-2">Enter your details</h3>
              <p className="text-text-secondary">
                Fill in the form and click &quot;Calculate Salary&quot; to get AI-powered salary insights
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
