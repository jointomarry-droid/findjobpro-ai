'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const salaryData = {
  roles: [
    { id: 'frontend', title: 'Frontend Developer' },
    { id: 'backend', title: 'Backend Developer' },
    { id: 'fullstack', title: 'Full Stack Developer' },
    { id: 'mobile', title: 'Mobile Developer' },
    { id: 'devops', title: 'DevOps Engineer' },
    { id: 'data', title: 'Data Engineer' },
    { id: 'ai', title: 'AI/ML Engineer' },
  ],
  locations: [
    { id: 'sf', title: 'San Francisco, CA', costIndex: 100 },
    { id: 'nyc', title: 'New York, NY', costIndex: 95 },
    { id: 'seattle', title: 'Seattle, WA', costIndex: 85 },
    { id: 'austin', title: 'Austin, TX', costIndex: 70 },
    { id: 'chicago', title: 'Chicago, IL', costIndex: 65 },
    { id: 'remote', title: 'Remote (US)', costIndex: 75 },
    { id: 'london', title: 'London, UK', costIndex: 80 },
    { id: 'berlin', title: 'Berlin, Germany', costIndex: 60 },
  ],
  salaries: {
    frontend: {
      sf: { min: 130000, max: 200000, median: 165000 },
      nyc: { min: 120000, max: 180000, median: 150000 },
      seattle: { min: 125000, max: 185000, median: 155000 },
      austin: { min: 100000, max: 150000, median: 125000 },
      chicago: { min: 95000, max: 140000, median: 118000 },
      remote: { min: 110000, max: 165000, median: 138000 },
      london: { min: 55000, max: 85000, median: 70000 },
      berlin: { min: 50000, max: 75000, median: 62000 },
    },
    backend: {
      sf: { min: 140000, max: 210000, median: 175000 },
      nyc: { min: 130000, max: 190000, median: 160000 },
      seattle: { min: 135000, max: 195000, median: 165000 },
      austin: { min: 110000, max: 160000, median: 135000 },
      chicago: { min: 100000, max: 150000, median: 125000 },
      remote: { min: 120000, max: 175000, median: 148000 },
      london: { min: 60000, max: 90000, median: 75000 },
      berlin: { min: 55000, max: 80000, median: 68000 },
    },
    fullstack: {
      sf: { min: 135000, max: 205000, median: 170000 },
      nyc: { min: 125000, max: 185000, median: 155000 },
      seattle: { min: 130000, max: 190000, median: 160000 },
      austin: { min: 105000, max: 155000, median: 130000 },
      chicago: { min: 98000, max: 145000, median: 122000 },
      remote: { min: 115000, max: 170000, median: 143000 },
      london: { min: 58000, max: 88000, median: 73000 },
      berlin: { min: 52000, max: 78000, median: 65000 },
    },
  },
}

const comparisonData = [
  { company: 'Google', role: 'L5 Frontend', salary: 210000, equity: 80000, bonus: 30000 },
  { company: 'Meta', role: 'E6 Frontend', salary: 200000, equity: 100000, bonus: 25000 },
  { company: 'Apple', role: 'ICT4 Frontend', salary: 195000, equity: 90000, bonus: 28000 },
  { company: 'Netflix', role: 'Senior Frontend', salary: 220000, equity: 0, bonus: 0 },
  { company: 'Stripe', role: 'Senior Frontend', salary: 190000, equity: 75000, bonus: 20000 },
]

export default function SalaryComparisonPage() {
  const [selectedRole, setSelectedRole] = useState('fullstack')
  const [selectedLocations, setSelectedLocations] = useState<string[]>(['sf', 'nyc', 'remote'])
  const [compareMode, setCompareMode] = useState(false)

  const toggleLocation = (id: string) => {
    setSelectedLocations(prev => 
      prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id]
    )
  }

  const formatSalary = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Salary Comparison 💰</h1>
        <p className="text-text-secondary">Compare salaries across roles, locations, and companies</p>
      </div>

      {/* Role Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">Select Role</h2>
        <div className="flex flex-wrap gap-2">
          {salaryData.roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedRole === role.id
                  ? 'bg-primary text-white'
                  : 'bg-background border border-border text-text-secondary hover:border-primary/30'
              }`}
            >
              {role.title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Location Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">Compare Locations</h2>
        <div className="flex flex-wrap gap-2">
          {salaryData.locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => toggleLocation(loc.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                selectedLocations.includes(loc.id)
                  ? 'bg-primary text-white'
                  : 'bg-background border border-border text-text-secondary hover:border-primary/30'
              }`}
            >
              {selectedLocations.includes(loc.id) && <span>✓</span>}
              {loc.title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Salary Comparison Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-6">Salary Ranges by Location</h2>
        <div className="space-y-4">
          {selectedLocations.map((locId) => {
            const location = salaryData.locations.find(l => l.id === locId)
            const roleSalaries = salaryData.salaries[selectedRole as keyof typeof salaryData.salaries]
            const salaries = roleSalaries?.[locId as keyof typeof roleSalaries]
            if (!location || !salaries) return null

            const maxSalary = 250000
            const minPos = (salaries.min / maxSalary) * 100
            const maxPos = (salaries.max / maxSalary) * 100
            const medianPos = (salaries.median / maxSalary) * 100

            return (
              <div key={locId} className="p-4 rounded-xl bg-background border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-text">{location.title}</span>
                    <span className="text-xs text-text-secondary">Cost Index: {location.costIndex}</span>
                  </div>
                  <span className="font-bold text-primary">{formatSalary(salaries.median)}</span>
                </div>
                
                {/* Salary Bar */}
                <div className="relative h-8 bg-border rounded-lg overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${maxPos - minPos}%` }}
                    transition={{ delay: 0.5 }}
                    className="absolute h-full bg-gradient-to-r from-primary/30 to-primary/50 rounded-lg"
                    style={{ left: `${minPos}%` }}
                  />
                  <motion.div
                    initial={{ left: 0 }}
                    animate={{ left: `${medianPos}%` }}
                    transition={{ delay: 0.7 }}
                    className="absolute top-0 bottom-0 w-1 bg-primary"
                  />
                </div>
                
                <div className="flex justify-between mt-2 text-xs text-text-secondary">
                  <span>{formatSalary(salaries.min)}</span>
                  <span className="text-primary font-medium">Median: {formatSalary(salaries.median)}</span>
                  <span>{formatSalary(salaries.max)}</span>
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Company Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">Top Companies Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Company</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Role</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Base Salary</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Equity/yr</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Bonus</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-text">Total Comp</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((company, index) => (
                <motion.tr
                  key={company.company}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-4 font-medium text-text">{company.company}</td>
                  <td className="px-4 py-4 text-sm text-text-secondary">{company.role}</td>
                  <td className="px-4 py-4 text-sm text-text">{formatSalary(company.salary)}</td>
                  <td className="px-4 py-4 text-sm text-text">{formatSalary(company.equity)}</td>
                  <td className="px-4 py-4 text-sm text-text">{formatSalary(company.bonus)}</td>
                  <td className="px-4 py-4 text-sm font-bold text-success">
                    {formatSalary(company.salary + company.equity + company.bonus)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-start gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-bold text-text mb-2">AI Salary Insight</h3>
            <p className="text-sm text-text-secondary">
              Based on current market data, <span className="text-primary font-semibold">Full Stack Developers</span> in{' '}
              <span className="text-primary font-semibold">San Francisco</span> earn between{' '}
              <span className="text-success font-semibold">$135k - $205k</span> annually. 
              Remote positions offer 15% lower base salary but often include additional benefits. 
              Companies like Netflix and Google offer the highest total compensation packages.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
