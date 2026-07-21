'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    emoji: '📝',
    title: 'Create Your Profile',
    description: 'Sign up and build your AI-powered profile. Import from LinkedIn or upload your resume.',
  },
  {
    number: '02',
    emoji: '🤖',
    title: 'AI Analyzes Your Career',
    description: 'Our AI analyzes your skills, experience, and goals to understand your unique profile.',
  },
  {
    number: '03',
    emoji: '🎯',
    title: 'Get Matched',
    description: 'Receive personalized job matches with compatibility scores. Apply with one click.',
  },
  {
    number: '04',
    emoji: '🎉',
    title: 'Land Your Dream Job',
    description: 'Ace interviews with AI coaching and negotiate with salary insights. Get hired!',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            🚀 How It Works
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-text mt-4 mb-6">
            Start Your Career Journey in
            <span className="gradient-text"> 4 Simple Steps</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 
                                bg-gradient-to-r from-primary/30 to-primary/10" />
              )}

              {/* Step Number */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="relative z-10 w-24 h-24 mx-auto mb-6 rounded-2xl 
                           bg-gradient-to-br from-primary to-secondary 
                           flex items-center justify-center shadow-lg"
              >
                <span className="text-3xl">{step.emoji}</span>
              </motion.div>

              {/* Step Number Label */}
              <div className="text-sm font-bold text-primary mb-2">
                Step {step.number}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-text mb-2">{step.title}</h3>
              <p className="text-text-secondary text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
