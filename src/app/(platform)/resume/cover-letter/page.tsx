'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function CoverLetterPage() {
  const [jobDescription, setJobDescription] = useState('')
  const [coverLetter, setCoverLetter] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    setTimeout(() => {
      setCoverLetter(`Dear Hiring Manager,

I am writing to express my strong interest in the Senior Software Engineer position at your company. With over 8 years of experience building scalable web applications and a passion for clean, maintainable code, I am confident I would be a valuable addition to your team.

In my current role at Google, I have led the development of core search features serving over 1 billion users daily. I architected a microservices infrastructure that reduced system latency by 40% and mentored a team of 5 junior engineers, helping them grow into senior roles. My expertise in React, TypeScript, and cloud technologies aligns perfectly with your requirements.

What excites me most about this opportunity is the chance to work on challenging problems at scale while contributing to a product that impacts millions of users. I am particularly drawn to your company's commitment to innovation and collaborative engineering culture.

I would welcome the opportunity to discuss how my skills and experience can contribute to your team's success. Thank you for considering my application.

Best regards,
John Doe`)
      setIsGenerating(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">AI Cover Letter Generator ✉️</h1>
          <p className="text-text-secondary">Create personalized cover letters with AI assistance</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGenerate}
          disabled={isGenerating || !jobDescription}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary 
                     text-white font-semibold inline-flex items-center gap-2 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <span className="animate-spin">⏳</span> Generating...
            </>
          ) : (
            <>
              <span>🤖</span> Generate Cover Letter
            </>
          )}
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Description Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">📋 Job Description</h2>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            rows={15}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                       placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
          />
          <div className="mt-4 flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-primary/30 transition-all font-medium"
            >
              📄 Import from Resume
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-primary/30 transition-all font-medium"
            >
              🔗 Import from URL
            </motion.button>
          </div>
        </motion.div>

        {/* Generated Cover Letter */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">✉️ Generated Cover Letter</h2>
          {coverLetter ? (
            <div className="bg-white rounded-xl p-6 text-gray-800 min-h-[400px]">
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{coverLetter}</div>
            </div>
          ) : (
            <div className="bg-background rounded-xl p-12 text-center min-h-[400px] flex flex-col items-center justify-center">
              <div className="text-6xl mb-4">✉️</div>
              <h3 className="text-xl font-bold text-text mb-2">No cover letter yet</h3>
              <p className="text-text-secondary">
                Paste a job description and click &quot;Generate Cover Letter&quot; to create a personalized cover letter
              </p>
            </div>
          )}
          {coverLetter && (
            <div className="mt-4 flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                           hover:border-primary/30 transition-all font-medium"
              >
                📋 Copy to Clipboard
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-3 rounded-xl btn-gradient font-medium"
              >
                📥 Download PDF
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
