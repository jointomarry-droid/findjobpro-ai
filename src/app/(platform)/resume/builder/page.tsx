'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Education {
  id: string
  school: string
  degree: string
  year: string
}

interface WorkExperience {
  id: string
  company: string
  role: string
  description: string
}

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

function generateId() {
  return Math.random().toString(36).substring(2, 9)
}

export default function ResumeBuilderPage() {
  const [fullName, setFullName] = useState('')
  const [targetJobTitle, setTargetJobTitle] = useState('')
  const [yearsExperience, setYearsExperience] = useState('')
  const [educations, setEducations] = useState<Education[]>([
    { id: generateId(), school: '', degree: '', year: '' },
  ])
  const [skills, setSkills] = useState('')
  const [experiences, setExperiences] = useState<WorkExperience[]>([
    { id: generateId(), company: '', role: '', description: '' },
  ])

  const [generatedResume, setGeneratedResume] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [resumes, setResumes] = useState<ResumeData[]>([])
  const [resume, setResume] = useState<ResumeData | null>(null)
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
      }
    } catch (err) {
      console.error('Failed to fetch resumes:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const addEducation = () => {
    setEducations(prev => [...prev, { id: generateId(), school: '', degree: '', year: '' }])
  }

  const removeEducation = (id: string) => {
    if (educations.length > 1) {
      setEducations(prev => prev.filter(e => e.id !== id))
    }
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations(prev => prev.map(e => (e.id === id ? { ...e, [field]: value } : e)))
  }

  const addExperience = () => {
    setExperiences(prev => [...prev, { id: generateId(), company: '', role: '', description: '' }])
  }

  const removeExperience = (id: string) => {
    if (experiences.length > 1) {
      setExperiences(prev => prev.filter(e => e.id !== id))
    }
  }

  const updateExperience = (id: string, field: keyof WorkExperience, value: string) => {
    setExperiences(prev => prev.map(e => (e.id === id ? { ...e, [field]: value } : e)))
  }

  const handleGenerate = async () => {
    setError('')
    setIsGenerating(true)

    const promptData = {
      fullName,
      targetJobTitle,
      yearsExperience,
      education: educations.map(({ school, degree, year }) => ({ school, degree, year })),
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
      workExperience: experiences.map(({ company, role, description }) => ({ company, role, description })),
    }

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: JSON.stringify(promptData),
          feature: 'resume-builder',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate resume')
      }

      setGeneratedResume(data.content)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = async () => {
    if (!generatedResume) return

    setIsSaving(true)
    try {
      const response = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `${targetJobTitle || 'My'} Resume`,
          content: { summary: generatedResume },
          templateId: selectedTemplate,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setResume(data)
        setResumes(prev => [data, ...prev])
      }
    } catch (err) {
      console.error('Failed to save resume:', err)
    } finally {
      setIsSaving(false)
    }
  }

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
            onClick={handleGenerate}
            disabled={isGenerating}
            className="btn-gradient px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-50"
          >
            {isGenerating ? 'Generating...' : '✨ Generate Resume'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={isSaving || !generatedResume}
            className="px-4 py-2 rounded-xl border border-border text-text-secondary 
                       hover:border-primary/30 transition-all disabled:opacity-50"
          >
            {isSaving ? 'Saving...' : 'Save Resume'}
          </motion.button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-error/10 border border-error/30 text-error text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Form Inputs */}
        <div className="space-y-4">
          {/* Basic Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">Basic Information</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-text-secondary">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-background border border-border text-text focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Target Job Title</label>
                <input
                  type="text"
                  value={targetJobTitle}
                  onChange={(e) => setTargetJobTitle(e.target.value)}
                  placeholder="Software Engineer"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-background border border-border text-text focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Years of Experience</label>
                <input
                  type="number"
                  value={yearsExperience}
                  onChange={(e) => setYearsExperience(e.target.value)}
                  placeholder="5"
                  min="0"
                  max="50"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-background border border-border text-text focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-text">Education</h3>
              <button
                onClick={addEducation}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                + Add
              </button>
            </div>
            <div className="space-y-3">
              {educations.map((edu) => (
                <div key={edu.id} className="p-3 rounded-xl bg-background border border-border">
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                      placeholder="University name"
                      className="px-3 py-2 rounded-lg bg-surface border border-border text-text text-sm focus:outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      placeholder="Degree"
                      className="px-3 py-2 rounded-lg bg-surface border border-border text-text text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                      placeholder="Year"
                      className="flex-1 px-3 py-2 rounded-lg bg-surface border border-border text-text text-sm focus:outline-none focus:border-primary"
                    />
                    {educations.length > 1 && (
                      <button
                        onClick={() => removeEducation(edu.id)}
                        className="px-2 py-1 text-error hover:text-error/80 text-sm"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <h3 className="text-lg font-bold text-text mb-4">Skills</h3>
            <textarea
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="React, TypeScript, Node.js, Python..."
              rows={3}
              className="w-full px-3 py-2 rounded-xl bg-background border border-border text-text focus:outline-none focus:border-primary resize-none"
            />
            <p className="text-xs text-text-secondary mt-2">Comma-separated list of skills</p>
          </motion.div>

          {/* Work Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-text">Work Experience</h3>
              <button
                onClick={addExperience}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                + Add
              </button>
            </div>
            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id} className="p-3 rounded-xl bg-background border border-border">
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      placeholder="Company"
                      className="px-3 py-2 rounded-lg bg-surface border border-border text-text text-sm focus:outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                      placeholder="Role"
                      className="px-3 py-2 rounded-lg bg-surface border border-border text-text text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex items-start gap-2">
                    <textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                      placeholder="Key responsibilities and achievements..."
                      rows={2}
                      className="flex-1 px-3 py-2 rounded-lg bg-surface border border-border text-text text-sm focus:outline-none focus:border-primary resize-none"
                    />
                    {experiences.length > 1 && (
                      <button
                        onClick={() => removeExperience(exp.id)}
                        className="px-2 py-1 text-error hover:text-error/80 text-sm"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Templates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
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

        {/* Right Panel - Preview */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border min-h-[600px]"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-text">Preview</h3>
              {isGenerating && (
                <div className="flex items-center gap-2 text-primary">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span className="text-sm">Generating with AI...</span>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-gray-900">
              {generatedResume ? (
                <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                  {generatedResume}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                  <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-lg font-medium">Your AI-Generated Resume</p>
                  <p className="text-sm mt-2">Fill in your details and click &quot;Generate Resume&quot;</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
