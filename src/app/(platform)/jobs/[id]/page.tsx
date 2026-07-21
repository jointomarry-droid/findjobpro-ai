'use client'

import { Suspense, useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useJob } from '@/hooks'
import { JobCardSkeleton } from '@/components/skeletons'

interface ResumeOption {
  id: string
  title: string
  atsScore?: number
}

function JobDetailContent() {
  const params = useParams()
  const jobId = params.id as string
  const { data: job, isLoading, error } = useJob(jobId)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [selectedResumeId, setSelectedResumeId] = useState('')
  const [isApplying, setIsApplying] = useState(false)
  const [applySuccess, setApplySuccess] = useState(false)
  const [resumes, setResumes] = useState<ResumeOption[]>([])

  useEffect(() => {
    if (showApplyModal) {
      fetch('/api/resumes')
        .then(r => r.ok ? r.json() : { resumes: [] })
        .then(data => {
          const list = data.resumes || []
          setResumes(list)
          if (list.length > 0) setSelectedResumeId(list[0].id)
        })
        .catch(() => {})
    }
  }, [showApplyModal])

  const handleApply = async () => {
    setIsApplying(true)
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId,
          resumeId: selectedResumeId || undefined,
          coverLetter: coverLetter || undefined,
        }),
      })
      if (response.ok) {
        setApplySuccess(true)
        setTimeout(() => {
          setShowApplyModal(false)
          setApplySuccess(false)
          setCoverLetter('')
        }, 2000)
      }
    } catch (err) {
      console.error('Failed to apply:', err)
    } finally {
      setIsApplying(false)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-4 w-32 bg-border rounded animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
          <div>
            <JobCardSkeleton />
          </div>
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-text">Job not found</h2>
        <p className="text-text-secondary mt-2">The job you're looking for doesn't exist or has been removed.</p>
        <Link href="/jobs" className="mt-4 inline-block px-6 py-3 rounded-xl btn-gradient font-semibold">
          Browse Jobs
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        <Link href="/jobs" className="hover:text-primary transition-colors">Jobs</Link>
        <span>›</span>
        <span className="text-text">{job.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Job Header */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 
                              flex items-center justify-center text-3xl">
                {job.companyLogo}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-text">{job.title}</h1>
                <div className="flex items-center gap-2 text-text-secondary">
                  <span>{job.company}</span>
                  <span>•</span>
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-4 mt-3">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {job.type}
                  </span>
                  <span className="text-sm text-text-secondary">{job.salary}</span>
                  <span className="text-sm text-text-secondary">Posted {job.postedAt}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
              <span className="px-3 py-1 rounded-full bg-success/10 text-success text-sm font-semibold">
                🎯 {job.matchScore}% AI Match
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">About the Role</h2>
            <div className="text-text-secondary whitespace-pre-line leading-relaxed">
              {job.description}
            </div>
          </div>

          {/* Requirements */}
          <div className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="text-lg font-bold text-text mb-4">Requirements</h2>
            <ul className="space-y-3">
              {(job.requirements || []).map((req, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-text-secondary">{req}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h2 className="text-lg font-bold text-text mb-4">Benefits</h2>
              <div className="grid grid-cols-2 gap-3">
                {job.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-text-secondary">
                    <span className="text-success">✦</span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Apply Card */}
          <div className="p-6 rounded-2xl bg-surface border border-border sticky top-24">
            <div className="text-center mb-4">
              <div className="text-3xl font-bold gradient-text mb-1">{job.matchScore}%</div>
              <div className="text-sm text-text-secondary">AI Match Score</div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowApplyModal(true)}
              className="w-full py-3 rounded-xl btn-gradient font-semibold mb-3"
            >
              Apply Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsSaved(!isSaved)}
              className={`w-full py-3 rounded-xl border font-semibold transition-all ${
                isSaved 
                  ? 'border-primary bg-primary/10 text-primary' 
                  : 'border-border text-text-secondary hover:border-primary/30'
              }`}
            >
              {isSaved ? '🔖 Saved' : '🔖 Save Job'}
            </motion.button>

            <div className="mt-4 pt-4 border-t border-border space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Job Type</span>
                <span className="text-text font-medium">{job.type}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Salary</span>
                <span className="text-text font-medium">{job.salary}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Location</span>
                <span className="text-text font-medium">{job.location}</span>
              </div>
            </div>
          </div>

          {/* Skills */}
          {job.requirements && job.requirements.length > 0 && (
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h3 className="font-bold text-text mb-3">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.requirements.map((skill, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => !isApplying && setShowApplyModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg p-6 rounded-2xl bg-surface border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-text mb-4">Apply for {job.title}</h2>
            
            {applySuccess ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-lg font-bold text-success">Application Submitted!</h3>
                <p className="text-text-secondary mt-2">Good luck with your application</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Select Resume</label>
                  <select
                    value={selectedResumeId}
                    onChange={(e) => setSelectedResumeId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {resumes.length === 0 ? (
                      <option value="">No resumes found - Create one first</option>
                    ) : (
                      resumes.map(r => (
                        <option key={r.id} value={r.id}>
                          {r.title}{r.atsScore ? ` (${r.atsScore}% ATS)` : ''}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Cover Letter (Optional)</label>
                  <textarea
                    rows={4}
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Write a brief cover letter or let AI generate one for you..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                               placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowApplyModal(false)}
                    disabled={isApplying}
                    className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                               hover:border-primary/30 transition-all font-medium disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleApply}
                    disabled={isApplying || (!selectedResumeId && resumes.length > 0)}
                    className="flex-1 py-3 rounded-xl btn-gradient font-semibold disabled:opacity-50"
                  >
                    {isApplying ? 'Submitting...' : 'Submit Application'}
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default function JobDetailPage() {
  return (
    <Suspense fallback={<JobCardSkeleton />}>
      <JobDetailContent />
    </Suspense>
  )
}
