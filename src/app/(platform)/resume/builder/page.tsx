'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface ResumeData {
  id?: string
  title: string
  content: {
    summary?: string
    experience?: Array<{
      title: string
      company: string
      location: string
      startDate: string
      endDate: string
      description: string
    }>
    education?: Array<{
      degree: string
      school: string
      year: string
    }>
    skills?: string[]
  }
  templateId?: string
  atsScore?: number
}

const templates = [
  { id: 'modern', name: 'Modern', emoji: '🎨', color: 'from-primary to-secondary' },
  { id: 'professional', name: 'Professional', emoji: '💼', color: 'from-secondary to-accent' },
  { id: 'creative', name: 'Creative', emoji: '✨', color: 'from-accent to-primary' },
  { id: 'minimal', name: 'Minimal', emoji: '📄', color: 'from-text-secondary to-text' },
]

export default function ResumeBuilderPage() {
  const [resume, setResume] = useState<ResumeData>({
    title: 'My Resume',
    content: {
      summary: '',
      experience: [],
      education: [],
      skills: [],
    },
    templateId: 'modern',
  })
  const [resumes, setResumes] = useState<ResumeData[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [atsScore, setAtsScore] = useState(0)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchResumes()
  }, [])

  const fetchResumes = async () => {
    try {
      const response = await fetch('/api/resumes')
      if (response.ok) {
        const data = await response.json()
        setResumes(data.resumes || [])
        if (data.resumes?.length > 0) {
          setResume(data.resumes[0])
          setSelectedTemplate(data.resumes[0].templateId || 'modern')
        }
      }
    } catch (error) {
      console.error('Failed to fetch resumes:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      if (resume.id) {
        const response = await fetch('/api/resumes', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: resume.id,
            title: resume.title,
            content: resume.content,
            templateId: selectedTemplate,
          }),
        })
        if (response.ok) {
          const data = await response.json()
          setResume(data)
        }
      } else {
        const response = await fetch('/api/resumes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: resume.title,
            content: resume.content,
            templateId: selectedTemplate,
          }),
        })
        if (response.ok) {
          const data = await response.json()
          setResume(data)
          setResumes(prev => [data, ...prev])
        }
      }
    } catch (error) {
      console.error('Failed to save resume:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleAIImprove = async () => {
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Improve this resume summary and make it more impactful: ${resume.content.summary || 'No summary yet'}`,
          feature: 'resume_optimize',
          provider: 'openai',
          model: 'gpt-4',
        }),
      })
      const data = await response.json()
      if (response.ok && data.response) {
        setResume(prev => ({
          ...prev,
          content: {
            ...prev.content,
            summary: data.response,
          },
        }))
      }
    } catch (error) {
      console.error('AI improve failed:', error)
    }
  }

  const resumeSections = [
    { id: 'summary', label: 'Professional Summary', emoji: '📝', completed: !!resume.content.summary },
    { id: 'experience', label: 'Work Experience', emoji: '💼', completed: (resume.content.experience?.length || 0) > 0 },
    { id: 'education', label: 'Education', emoji: '🎓', completed: (resume.content.education?.length || 0) > 0 },
    { id: 'skills', label: 'Skills', emoji: '🛠', completed: (resume.content.skills?.length || 0) > 0 },
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text">AI Resume Builder 📝</h1>
            <p className="text-text-secondary">Build ATS-optimized resumes with AI assistance</p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-surface border border-border animate-pulse">
              <div className="h-32 bg-background rounded-xl" />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="p-6 rounded-2xl bg-surface border border-border animate-pulse">
              <div className="h-96 bg-background rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">AI Resume Builder 📝</h1>
          <p className="text-text-secondary">
            Build ATS-optimized resumes with AI assistance
          </p>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAIImprove}
            className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                       hover:border-primary/30 transition-all"
          >
            ✨ AI Improve
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={isSaving}
            className="btn-gradient px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-50"
          >
            {isSaving ? 'Saving...' : 'Save Resume'}
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Sections */}
        <div className="space-y-4">
          {/* ATS Score Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">ATS Score</h3>
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-border"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    strokeDasharray={`${atsScore * 2.51} 251`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--primary)" />
                      <stop offset="100%" stopColor="var(--secondary)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold gradient-text">{atsScore}</span>
                  <span className="text-xs text-text-secondary">/ 100</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Resume Sections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">Resume Sections</h3>
            <div className="space-y-2">
              {resumeSections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-hover 
                             transition-colors cursor-pointer"
                >
                  <span className="text-lg">{section.emoji}</span>
                  <span className="flex-1 text-sm font-medium text-text">{section.label}</span>
                  {section.completed ? (
                    <span className="w-5 h-5 rounded-full bg-success flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                  ) : (
                    <span className="w-5 h-5 rounded-full border-2 border-border" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Templates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">Templates</h3>
            <div className="grid grid-cols-2 gap-2">
              {templates.map((template) => (
                <motion.button
                  key={template.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`p-3 rounded-xl border transition-all ${
                    selectedTemplate === template.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/30'
                  }`}
                >
                  <span className="text-2xl">{template.emoji}</span>
                  <p className="text-xs font-medium text-text mt-1">{template.name}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Center Panel - Resume Editor */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border min-h-[600px]"
          >
            <div className="flex items-center justify-between mb-6">
              <input
                type="text"
                value={resume.title}
                onChange={(e) => setResume(prev => ({ ...prev, title: e.target.value }))}
                className="text-lg font-bold text-text bg-transparent border-none focus:outline-none focus:ring-0"
                placeholder="Resume Title"
              />
            </div>

            {/* Resume Preview */}
            <div className="bg-white rounded-xl shadow-lg p-8 text-gray-900">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold">Your Name</h1>
                <p className="text-gray-600">Professional Title</p>
                <p className="text-sm text-gray-500">email@example.com · (555) 123-4567 · City, State</p>
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-bold border-b border-gray-200 pb-1 mb-3">Professional Summary</h2>
                <textarea
                  value={resume.content.summary || ''}
                  onChange={(e) => setResume(prev => ({
                    ...prev,
                    content: { ...prev.content, summary: e.target.value },
                  }))}
                  placeholder="Write a compelling professional summary..."
                  rows={4}
                  className="w-full text-sm text-gray-700 bg-transparent border-none focus:outline-none resize-none"
                />
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-bold border-b border-gray-200 pb-1 mb-3">Skills</h2>
                <input
                  type="text"
                  value={resume.content.skills?.join(', ') || ''}
                  onChange={(e) => setResume(prev => ({
                    ...prev,
                    content: {
                      ...prev.content,
                      skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                    },
                  }))}
                  placeholder="React, TypeScript, Node.js, Python..."
                  className="w-full text-sm text-gray-700 bg-transparent border-none focus:outline-none"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
