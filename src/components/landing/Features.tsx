'use client'

import { motion } from 'framer-motion'

const features = [
  {
    emoji: '🤖',
    title: 'AI Resume Builder',
    description: 'Create ATS-optimized resumes with AI. Get scored, analyzed, and tailored for each job.',
    gradient: 'from-primary to-secondary',
  },
  {
    emoji: '🎯',
    title: 'AI Job Matching',
    description: 'Smart matching based on skills, experience, and preferences. Get compatibility scores.',
    gradient: 'from-secondary to-accent',
  },
  {
    emoji: '💼',
    title: 'AI Career Coach',
    description: 'Personalized career guidance, skill gap analysis, and learning roadmaps.',
    gradient: 'from-accent to-primary',
  },
  {
    emoji: '🎤',
    title: 'AI Interview Prep',
    description: 'Mock interviews, practice questions, and real-time feedback to ace your next interview.',
    gradient: 'from-primary to-accent',
  },
  {
    emoji: '💰',
    title: 'AI Salary Estimator',
    description: 'Know your worth. Get salary insights for any role, location, and experience level.',
    gradient: 'from-secondary to-primary',
  },
  {
    emoji: '🔒',
    title: 'AI Fraud Detection',
    description: 'We detect fake job posts and suspicious employers to keep you safe.',
    gradient: 'from-accent to-secondary',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-surface/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            ✨ Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-text mt-4 mb-6">
            Everything You Need to
            <span className="gradient-text"> Land Your Dream Job</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Our AI-powered platform combines cutting-edge technology with career expertise 
            to give you an unfair advantage in the job market.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl bg-background border border-border 
                         hover:border-primary/30 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} 
                              flex items-center justify-center text-2xl mb-4
                              group-hover:scale-110 transition-transform duration-300`}>
                {feature.emoji}
              </div>
              <h3 className="text-xl font-bold text-text mb-2">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
