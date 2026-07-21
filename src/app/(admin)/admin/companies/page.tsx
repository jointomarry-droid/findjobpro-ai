'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const companies = [
  { id: 1, name: 'TechCorp', industry: 'Technology', employees: '500-1000', status: 'Verified', jobs: 12, joinDate: '2026-01-10' },
  { id: 2, name: 'InnovateLabs', industry: 'AI/ML', employees: '100-500', status: 'Pending', jobs: 5, joinDate: '2026-03-15' },
  { id: 3, name: 'GreenEnergy Co', industry: 'Renewable Energy', employees: '1000+', status: 'Verified', jobs: 23, joinDate: '2026-02-28' },
  { id: 4, name: 'HealthTech', industry: 'Healthcare', employees: '200-500', status: 'Rejected', jobs: 3, joinDate: '2026-04-12' },
  { id: 5, name: 'FinanceHub', industry: 'Fintech', employees: '50-100', status: 'Verified', jobs: 8, joinDate: '2026-05-20' },
]

export default function AdminCompaniesPage() {
  const [filter, setFilter] = useState('all')

  const filteredCompanies = filter === 'all' 
    ? companies 
    : companies.filter(c => c.status.toLowerCase() === filter)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Companies Management 🏢</h1>
        <p className="text-text-secondary">Review and manage company accounts</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {['all', 'verified', 'pending', 'rejected'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCompanies.map((company, index) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary 
                              flex items-center justify-center text-white font-bold text-lg">
                {company.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-text">{company.name}</div>
                <div className="text-xs text-text-secondary">{company.industry}</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Employees</span>
                <span className="text-text">{company.employees}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Active Jobs</span>
                <span className="text-text">{company.jobs}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Status</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  company.status === 'Verified' ? 'bg-success/10 text-success' :
                  company.status === 'Pending' ? 'bg-warning/10 text-warning' :
                  'bg-error/10 text-error'
                }`}>
                  {company.status}
                </span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              {company.status === 'Pending' && (
                <>
                  <button className="flex-1 py-2 rounded-xl bg-success/10 text-success text-sm font-medium hover:bg-success/20">
                    Approve
                  </button>
                  <button className="flex-1 py-2 rounded-xl bg-error/10 text-error text-sm font-medium hover:bg-error/20">
                    Reject
                  </button>
                </>
              )}
              {company.status === 'Verified' && (
                <button className="flex-1 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20">
                  View Details
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
