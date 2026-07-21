'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const companies = [
  {
    id: 'google',
    name: 'Google',
    logo: '🔵',
    rating: 4.5,
    reviews: 12500,
    size: '150,000+',
    industry: 'Technology',
    founded: 1998,
    headquarters: 'Mountain View, CA',
    avgSalary: 195000,
    growth: 12,
    culture: 4.6,
    workLife: 4.2,
    compensation: 4.8,
    careerGrowth: 4.5,
    benefits: ['Health Insurance', '401k Match', 'Stock Options', 'Free Meals', 'Gym', 'Education Reimbursement'],
    techStack: ['React', 'Angular', 'Go', 'Python', 'GCP'],
  },
  {
    id: 'meta',
    name: 'Meta',
    logo: '🔵',
    rating: 4.3,
    reviews: 8900,
    size: '80,000+',
    industry: 'Technology',
    founded: 2004,
    headquarters: 'Menlo Park, CA',
    avgSalary: 185000,
    growth: 8,
    culture: 4.4,
    workLife: 4.0,
    compensation: 4.7,
    careerGrowth: 4.3,
    benefits: ['Health Insurance', '401k Match', 'RSUs', 'Unlimited PTO', 'Wellness Stipend'],
    techStack: ['React', 'TypeScript', 'GraphQL', 'Python', 'AWS'],
  },
  {
    id: 'netflix',
    name: 'Netflix',
    logo: '🔴',
    rating: 4.6,
    reviews: 4500,
    size: '13,000+',
    industry: 'Entertainment',
    founded: 1997,
    headquarters: 'Los Gatos, CA',
    avgSalary: 220000,
    growth: 15,
    culture: 4.7,
    workLife: 4.1,
    compensation: 4.9,
    careerGrowth: 4.6,
    benefits: ['Top of Market Pay', 'Unlimited PTO', 'Stock Options', 'Wellness Stipend'],
    techStack: ['React', 'Node.js', 'Java', 'AWS', 'Kubernetes'],
  },
  {
    id: 'stripe',
    name: 'Stripe',
    logo: '🟣',
    rating: 4.7,
    reviews: 3200,
    size: '8,000+',
    industry: 'FinTech',
    founded: 2010,
    headquarters: 'San Francisco, CA',
    avgSalary: 200000,
    growth: 20,
    culture: 4.8,
    workLife: 4.3,
    compensation: 4.8,
    careerGrowth: 4.7,
    benefits: ['Health Insurance', '401k Match', 'Equity', 'Remote Friendly', 'Learning Budget'],
    techStack: ['React', 'TypeScript', 'Ruby', 'Go', 'AWS'],
  },
]

export default function CompanyComparePage() {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(['google', 'meta'])
  const [showSelector, setShowSelector] = useState(false)

  const toggleCompany = (id: string) => {
    if (selectedCompanies.includes(id)) {
      setSelectedCompanies(prev => prev.filter(c => c !== id))
    } else if (selectedCompanies.length < 4) {
      setSelectedCompanies(prev => [...prev, id])
    }
  }

  const formatSalary = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)
  }

  const selectedCompanyData = companies.filter(c => selectedCompanies.includes(c.id))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Company Comparison 🏢</h1>
          <p className="text-text-secondary">Compare companies side by side</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowSelector(!showSelector)}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          + Add Company
        </motion.button>
      </div>

      {/* Company Selector */}
      {showSelector && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-surface border border-border"
        >
          <h3 className="font-bold text-text mb-3">Select companies to compare (max 4)</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {companies.map((company) => (
              <button
                key={company.id}
                onClick={() => toggleCompany(company.id)}
                className={`p-3 rounded-xl text-left transition-all flex items-center gap-2 ${
                  selectedCompanies.includes(company.id)
                    ? 'bg-primary/10 border border-primary/30'
                    : 'bg-background border border-border hover:border-primary/20'
                }`}
              >
                <span className="text-xl">{company.logo}</span>
                <div className="flex-1">
                  <div className="font-medium text-text text-sm">{company.name}</div>
                  <div className="text-xs text-text-secondary">★ {company.rating}</div>
                </div>
                {selectedCompanies.includes(company.id) && (
                  <span className="text-primary text-sm">✓</span>
                )}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Comparison Table */}
      {selectedCompanyData.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-surface border border-border overflow-x-auto"
        >
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-6 py-4 text-sm font-semibold text-text w-1/5">Feature</th>
                {selectedCompanyData.map((company) => (
                  <th key={company.id} className="text-left px-6 py-4 border-l border-border">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{company.logo}</span>
                      <div>
                        <div className="font-bold text-text">{company.name}</div>
                        <div className="text-xs text-text-secondary">{company.industry}</div>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Overall Rating', key: 'rating' },
                { label: 'Culture & Values', key: 'culture' },
                { label: 'Work/Life Balance', key: 'workLife' },
                { label: 'Compensation', key: 'compensation' },
                { label: 'Career Growth', key: 'careerGrowth' },
                { label: 'Avg Salary', key: 'salary' },
                { label: 'Company Size', key: 'size' },
                { label: 'Benefits', key: 'benefits' },
                { label: 'Tech Stack', key: 'tech' },
              ].map((row) => (
                <tr key={row.key} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 text-sm font-medium text-text-secondary">{row.label}</td>
                  {selectedCompanyData.map((company) => (
                    <td key={company.id} className="px-6 py-4 border-l border-border">
                      {row.key === 'rating' && (
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold gradient-text">{company.rating}</span>
                          <span className="text-xs text-text-secondary">({company.reviews.toLocaleString()})</span>
                        </div>
                      )}
                      {['culture', 'workLife', 'compensation', 'careerGrowth'].includes(row.key) && (
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-text">
                              {company[row.key as keyof typeof company] as number}
                            </span>
                            <span className="text-xs text-text-secondary">/5</span>
                          </div>
                          <div className="h-2 bg-border rounded-full overflow-hidden w-24">
                            <div 
                              className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"
                              style={{ width: `${((company[row.key as keyof typeof company] as number) / 5) * 100}%` }}
                            />
                          </div>
                        </div>
                      )}
                      {row.key === 'salary' && (
                        <span className="font-medium text-success">{formatSalary(company.avgSalary)}</span>
                      )}
                      {row.key === 'size' && (
                        <span className="text-text">{company.size}</span>
                      )}
                      {row.key === 'benefits' && (
                        <div className="flex flex-wrap gap-1">
                          {company.benefits.slice(0, 3).map((b) => (
                            <span key={b} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                              {b}
                            </span>
                          ))}
                          {company.benefits.length > 3 && (
                            <span className="px-2 py-0.5 rounded-full bg-background text-text-secondary text-xs">
                              +{company.benefits.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                      {row.key === 'tech' && (
                        <div className="flex flex-wrap gap-1">
                          {company.techStack.slice(0, 4).map((t) => (
                            <span key={t} className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-xs">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* AI Recommendation */}
      {selectedCompanyData.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
        >
          <div className="flex items-start gap-4">
            <span className="text-3xl">🤖</span>
            <div>
              <h3 className="font-bold text-text mb-2">AI Recommendation</h3>
              <p className="text-sm text-text-secondary">
                Based on your preferences for high compensation and career growth,{' '}
                <span className="text-primary font-semibold">{selectedCompanyData[0].name}</span> stands out with:
              </p>
              <ul className="mt-2 text-sm text-text-secondary space-y-1">
                <li>• Highest compensation rating ({selectedCompanyData[0].compensation}/5)</li>
                <li>• Average salary of {formatSalary(selectedCompanyData[0].avgSalary)}</li>
                <li>• Strong career growth opportunities ({selectedCompanyData[0].careerGrowth}/5)</li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      {selectedCompanyData.length < 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-12 rounded-2xl bg-surface border border-border text-center"
        >
          <div className="text-6xl mb-4">🏢</div>
          <h3 className="text-xl font-bold text-text mb-2">Select at least 2 companies to compare</h3>
          <p className="text-text-secondary">
            Click &quot;Add Company&quot; to start comparing companies side by side
          </p>
        </motion.div>
      )}
    </div>
  )
}
