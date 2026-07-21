'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/providers'

const roles = [
  { id: 'jobseeker', label: 'Job Seeker', emoji: '🔍', description: 'Find your dream job' },
  { id: 'employer', label: 'Employer', emoji: '🏢', description: 'Hire top talent' },
  { id: 'recruiter', label: 'Recruiter', emoji: '🤝', description: 'Connect talent with companies' },
]

export default function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState('jobseeker')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  const { register } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (!agreedToTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy')
      return
    }

    setIsLoading(true)

    try {
      await register({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        role: selectedRole,
      })
      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-secondary to-accent 
                      items-center justify-center p-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center text-white"
        >
          <div className="text-6xl mb-6">✨</div>
          <h2 className="text-3xl font-bold mb-4">
            Start Your Career Journey
          </h2>
          <p className="text-white/80 text-lg max-w-md">
            Join 10M+ job seekers who found their dream jobs with AI-powered assistance.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8 max-w-sm mx-auto">
            {[
              { emoji: '📊', label: 'AI Resume Score' },
              { emoji: '🎯', label: 'Smart Matching' },
              { emoji: '💬', label: 'Career Coaching' },
              { emoji: '🎤', label: 'Interview Prep' },
            ].map((feature, i) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-2 p-3 rounded-xl bg-white/20"
              >
                <span className="text-xl">{feature.emoji}</span>
                <span className="text-sm font-medium">{feature.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary 
                            flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-2xl font-bold">
              <span className="gradient-text">FindJobPro</span>
              <span className="text-text"> AI</span>
            </span>
          </Link>

          {/* Header */}
          <h1 className="text-3xl font-bold text-text mb-2">Create your account</h1>
          <p className="text-text-secondary mb-8">
            Get started for free. No credit card required.
          </p>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm">
              {error}
            </div>
          )}

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-text mb-3">
              I am a...
            </label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((role) => (
                <motion.button
                  key={role.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-center
                    ${selectedRole === role.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/30 bg-surface'}`}
                >
                  <div className="text-2xl mb-1">{role.emoji}</div>
                  <div className="text-sm font-medium text-text">{role.label}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                required
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Create a strong password"
                required
                minLength={8}
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Confirm your password"
                required
                minLength={8}
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
            </div>

            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-4 h-4 mt-1 rounded border-border text-primary focus:ring-primary"
              />
              <span className="text-sm text-text-secondary">
                I agree to the{' '}
                <Link href="/terms" className="text-primary hover:text-primary/80">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-primary hover:text-primary/80">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              className="w-full btn-gradient py-3 rounded-xl font-semibold text-lg disabled:opacity-50"
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </motion.button>
          </form>

          {/* Sign In Link */}
          <p className="text-center mt-6 text-text-secondary">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-primary font-semibold hover:text-primary/80 transition-colors"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
