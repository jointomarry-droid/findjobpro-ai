'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

const steps = [
  {
    id: 1,
    title: 'Welcome to FindJobPro AI',
    subtitle: 'Let\'s set up your profile to get personalized job matches',
    emoji: '👋',
  },
  {
    id: 2,
    title: 'What\'s your experience level?',
    subtitle: 'This helps us match you with appropriate roles',
    emoji: '📊',
    options: [
      { id: 'entry', label: 'Entry Level (0-2 years)', icon: '🌱' },
      { id: 'mid', label: 'Mid Level (3-5 years)', icon: '📈' },
      { id: 'senior', label: 'Senior Level (6-10 years)', icon: '🎯' },
      { id: 'lead', label: 'Lead/Principal (10+ years)', icon: '👑' },
    ],
  },
  {
    id: 3,
    title: 'What roles are you interested in?',
    subtitle: 'Select all that apply',
    emoji: '💼',
    options: [
      { id: 'frontend', label: 'Frontend Developer', icon: '🎨' },
      { id: 'backend', label: 'Backend Developer', icon: '⚙️' },
      { id: 'fullstack', label: 'Full Stack Developer', icon: '🔀' },
      { id: 'mobile', label: 'Mobile Developer', icon: '📱' },
      { id: 'devops', label: 'DevOps Engineer', icon: '🚀' },
      { id: 'data', label: 'Data Engineer', icon: '📊' },
      { id: 'ai', label: 'AI/ML Engineer', icon: '🤖' },
      { id: 'product', label: 'Product Manager', icon: '📋' },
    ],
  },
  {
    id: 4,
    title: 'What\'s your preferred location?',
    subtitle: 'We\'ll prioritize jobs in this area',
    emoji: '📍',
    options: [
      { id: 'remote', label: 'Remote Only', icon: '🌍' },
      { id: 'hybrid', label: 'Hybrid', icon: '🏠' },
      { id: 'onsite', label: 'On-site', icon: '🏢' },
      { id: 'flexible', label: 'Flexible', icon: '🔄' },
    ],
  },
  {
    id: 5,
    title: 'What\'s your salary expectation?',
    subtitle: 'Annual salary in USD',
    emoji: '💰',
    options: [
      { id: '50-80', label: '$50k - $80k', icon: '💵' },
      { id: '80-120', label: '$80k - $120k', icon: '💵💵' },
      { id: '120-160', label: '$120k - $160k', icon: '💵💵💵' },
      { id: '160-200', label: '$160k - $200k', icon: '💰' },
      { id: '200+', label: '$200k+', icon: '💰💰' },
    ],
  },
  {
    id: 6,
    title: 'What are your top skills?',
    subtitle: 'Select up to 5 skills',
    emoji: '🛠',
    options: [
      { id: 'react', label: 'React', icon: '⚛️' },
      { id: 'typescript', label: 'TypeScript', icon: '📘' },
      { id: 'python', label: 'Python', icon: '🐍' },
      { id: 'nodejs', label: 'Node.js', icon: '🟢' },
      { id: 'aws', label: 'AWS', icon: '☁️' },
      { id: 'docker', label: 'Docker', icon: '🐳' },
      { id: 'postgresql', label: 'PostgreSQL', icon: '🐘' },
      { id: 'graphql', label: 'GraphQL', icon: '🔗' },
      { id: 'kubernetes', label: 'Kubernetes', icon: '☸️' },
      { id: 'redis', label: 'Redis', icon: '🔴' },
    ],
    multiSelect: true,
  },
  {
    id: 7,
    title: 'You\'re all set!',
    subtitle: 'We\'ll now find the best job matches for you',
    emoji: '🎉',
  },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [selections, setSelections] = useState<Record<string, string[]>>({
    experience: [],
    roles: [],
    location: [],
    salary: [],
    skills: [],
  })

  const step = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1
  const isFirstStep = currentStep === 0

  const handleNext = () => {
    if (isLastStep) {
      router.push('/dashboard')
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handleBack = () => {
    if (!isFirstStep) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSelect = (optionId: string) => {
    const stepKeys = ['experience', 'roles', 'location', 'salary', 'skills']
    const currentKey = stepKeys[currentStep - 1]
    
    if (!currentKey) return

    if (step.multiSelect) {
      setSelections(prev => ({
        ...prev,
        [currentKey]: prev[currentKey].includes(optionId)
          ? prev[currentKey].filter(id => id !== optionId)
          : [...prev[currentKey], optionId],
      }))
    } else {
      setSelections(prev => ({
        ...prev,
        [currentKey]: [optionId],
      }))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-text-secondary mb-2">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            />
          </div>
        </div>

        {/* Card */}
        <div className="p-8 rounded-2xl bg-surface border border-border">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center mb-8"
            >
              <span className="text-6xl block mb-4">{step.emoji}</span>
              <h1 className="text-2xl font-bold text-text mb-2">{step.title}</h1>
              <p className="text-text-secondary">{step.subtitle}</p>
            </motion.div>
          </AnimatePresence>

          {/* Options */}
          {step.options && (
            <div className={`grid gap-3 mb-8 ${
              step.multiSelect ? 'grid-cols-2' : 'grid-cols-1'
            }`}>
              {step.options.map((option) => {
                const isSelected = selections[step.id === 2 ? 'experience' : 
                  step.id === 3 ? 'roles' : 
                  step.id === 4 ? 'location' :
                  step.id === 5 ? 'salary' : 'skills'
                ]?.includes(option.id)

                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(option.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <span className="text-2xl">{option.icon}</span>
                    <span className="font-medium text-text">{option.label}</span>
                    {isSelected && (
                      <span className="ml-auto text-primary">✓</span>
                    )}
                  </motion.button>
                )
              })}
            </div>
          )}

          {/* Welcome/Complete content */}
          {currentStep === 0 && (
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { emoji: '🤖', label: 'AI-Powered Matching' },
                  { emoji: '🎯', label: 'Personalized Results' },
                  { emoji: '🚀', label: 'Fast Applications' },
                ].map((feature) => (
                  <div key={feature.label} className="p-4 rounded-xl bg-background border border-border">
                    <span className="text-3xl block mb-2">{feature.emoji}</span>
                    <span className="text-sm font-medium text-text">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isLastStep && (
            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-xl bg-success/10 border border-success/20">
                <div className="text-center">
                  <span className="text-4xl block mb-2">🎯</span>
                  <h3 className="font-bold text-text mb-1">Your Profile Summary</h3>
                  <div className="text-sm text-text-secondary space-y-1">
                    <p>Experience: {selections.experience[0] || 'Not set'}</p>
                    <p>Roles: {selections.roles.join(', ') || 'Not set'}</p>
                    <p>Location: {selections.location[0] || 'Not set'}</p>
                    <p>Salary: {selections.salary[0] || 'Not set'}</p>
                    <p>Skills: {selections.skills.join(', ') || 'Not set'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-4">
            {!isFirstStep && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBack}
                className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                           hover:border-primary/30 transition-all font-semibold"
              >
                Back
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              className={`flex-1 py-3 rounded-xl font-semibold ${
                isFirstStep || isLastStep ? 'btn-gradient' : 'btn-gradient'
              }`}
            >
              {isLastStep ? 'Go to Dashboard' : 'Continue'}
            </motion.button>
          </div>

          {/* Skip */}
          {!isLastStep && (
            <button
              onClick={() => router.push('/dashboard')}
              className="w-full mt-4 text-sm text-text-secondary hover:text-primary transition-colors"
            >
              Skip for now
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
