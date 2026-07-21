'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/providers'

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role: z.enum(['jobseeker', 'employer', 'recruiter']),
  agreedToTerms: z.literal(true, { message: 'You must agree to the Terms of Service' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type RegisterFormData = z.infer<typeof registerSchema>

const roles = [
  { id: 'jobseeker', label: 'Job Seeker', emoji: '🔍', description: 'Find your dream job' },
  { id: 'employer', label: 'Employer', emoji: '🏢', description: 'Hire top talent' },
  { id: 'recruiter', label: 'Recruiter', emoji: '🤝', description: 'Connect talent with companies' },
]

export default function RegisterPage() {
  const [serverError, setServerError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { register: authRegister } = useAuth()
  const router = useRouter()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'jobseeker',
      agreedToTerms: false as unknown as true,
    },
  })

  const watchedRole = watch('role')

  const onSubmit = async (data: RegisterFormData) => {
    setServerError('')
    setIsLoading(true)

    try {
      // Map lowercase roles to uppercase for API
      const roleMap: Record<string, string> = {
        jobseeker: 'JOB_SEEKER',
        employer: 'EMPLOYER',
        recruiter: 'RECRUITER',
      }
      
      await authRegister({
        email: data.email,
        password: data.password,
        name: data.name,
        role: roleMap[data.role] || data.role,
      })
      router.push('/dashboard')
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Registration failed. Please try again.')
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

          {/* Server Error Message */}
          {serverError && (
            <div className="mb-4 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm">
              {serverError}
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
                  type="button"
                  onClick={() => setValue('role', role.id as 'jobseeker' | 'employer' | 'recruiter', { shouldValidate: true })}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-center
                    ${watchedRole === role.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/30 bg-surface'}`}
                >
                  <div className="text-2xl mb-1">{role.emoji}</div>
                  <div className="text-sm font-medium text-text">{role.label}</div>
                </motion.button>
              ))}
            </div>
            {errors.role && (
              <p className="mt-1 text-sm text-error">{errors.role.message}</p>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Full Name
              </label>
              <input
                type="text"
                {...register('name')}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-error">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Email Address
              </label>
              <input
                type="email"
                {...register('email')}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-error">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Password
              </label>
              <input
                type="password"
                {...register('password')}
                placeholder="Create a strong password"
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-error">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                {...register('confirmPassword')}
                placeholder="Confirm your password"
                className="w-full px-4 py-3 rounded-xl border border-border 
                           bg-surface text-text placeholder:text-text-secondary
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-200"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-error">{errors.confirmPassword.message}</p>
              )}
            </div>

            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                {...register('agreedToTerms')}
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
            {errors.agreedToTerms && (
              <p className="text-sm text-error">{errors.agreedToTerms.message}</p>
            )}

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
