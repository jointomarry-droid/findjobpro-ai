'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean, minimal design with emphasis on skills',
    category: 'ATS-Friendly',
    preview: 'bg-gradient-to-br from-blue-500 to-purple-500',
    popular: true,
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Traditional layout for corporate roles',
    category: 'ATS-Friendly',
    preview: 'bg-gradient-to-br from-gray-600 to-gray-800',
    popular: true,
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold design for creative positions',
    category: 'Creative',
    preview: 'bg-gradient-to-br from-pink-500 to-orange-500',
    popular: false,
  },
  {
    id: 'tech',
    name: 'Tech',
    description: 'Optimized for tech industry roles',
    category: 'ATS-Friendly',
    preview: 'bg-gradient-to-br from-green-500 to-teal-500',
    popular: true,
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Elegant design for senior positions',
    category: 'Professional',
    preview: 'bg-gradient-to-br from-indigo-600 to-blue-600',
    popular: false,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple, clean, and easy to read',
    category: 'ATS-Friendly',
    preview: 'bg-gradient-to-br from-slate-400 to-slate-600',
    popular: true,
  },
]

export default function ResumeTemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' 
    ? templates 
    : templates.filter(t => t.category.toLowerCase() === filter)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Resume Templates 📄</h1>
        <p className="text-text-secondary">Choose a professional template for your resume</p>
      </div>

      {/* AI Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-bold text-text">AI Recommended: Modern Template</h3>
            <p className="text-sm text-text-secondary">
              Based on your target roles (Senior React Developer), the Modern template has the highest ATS 
              compatibility and recruiter preference in the tech industry.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'ats-friendly', 'creative', 'professional'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {f === 'all' ? 'All Templates' : f.charAt(0).toUpperCase() + f.slice(1).replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedTemplate(template.id)}
            className={`rounded-2xl border-2 overflow-hidden cursor-pointer transition-all ${
              selectedTemplate === template.id
                ? 'border-primary shadow-lg shadow-primary/20'
                : 'border-border hover:border-primary/30'
            }`}
          >
            {/* Preview */}
            <div className={`h-48 ${template.preview} flex items-center justify-center relative`}>
              <div className="w-32 h-40 bg-white rounded shadow-lg p-3">
                <div className="h-2 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-1 bg-gray-100 rounded w-full mb-1" />
                <div className="h-1 bg-gray-100 rounded w-3/4 mb-3" />
                <div className="h-2 bg-gray-200 rounded w-1/3 mb-2" />
                <div className="h-1 bg-gray-100 rounded w-full mb-1" />
                <div className="h-1 bg-gray-100 rounded w-5/6 mb-1" />
                <div className="h-1 bg-gray-100 rounded w-2/3 mb-3" />
                <div className="h-2 bg-gray-200 rounded w-1/4 mb-2" />
                <div className="h-1 bg-gray-100 rounded w-full mb-1" />
                <div className="h-1 bg-gray-100 rounded w-4/5" />
              </div>
              {template.popular && (
                <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/90 text-xs font-semibold text-primary">
                  Popular
                </span>
              )}
            </div>

            {/* Info */}
            <div className="p-4 bg-surface">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-text">{template.name}</h3>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                  {template.category}
                </span>
              </div>
              <p className="text-sm text-text-secondary">{template.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Action */}
      <div className="flex justify-center gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 rounded-xl border border-border text-text-secondary 
                     hover:border-primary/30 transition-all font-semibold"
        >
          Preview Template
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 rounded-xl btn-gradient font-semibold"
        >
          Use This Template
        </motion.button>
      </div>
    </div>
  )
}
