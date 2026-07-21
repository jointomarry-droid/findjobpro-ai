'use client'

import { motion } from 'framer-motion'

const plans = [
  {
    name: 'Free',
    emoji: '🆓',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      'AI Resume Builder (1 resume)',
      'Basic Job Matching',
      '5 AI Credits/month',
      'Job Alerts',
      'Basic ATS Score',
    ],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    emoji: '⭐',
    price: '$19',
    period: '/month',
    description: 'For serious job seekers',
    features: [
      'Unlimited AI Resumes',
      'Advanced Job Matching',
      '100 AI Credits/month',
      'AI Career Coach',
      'AI Interview Prep',
      'Priority Support',
      'Custom Themes',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    emoji: '🏢',
    price: '$99',
    period: '/month',
    description: 'For teams and companies',
    features: [
      'Everything in Pro',
      'Unlimited AI Credits',
      'AI Recruiter Tools',
      'Team Management',
      'API Access',
      'White Label',
      'Dedicated Support',
      'Custom Integrations',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-surface/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            💎 Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-text mt-4 mb-6">
            Simple, Transparent
            <span className="gradient-text"> Pricing</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Start free, upgrade when you need more. No hidden fees.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative p-8 rounded-2xl border transition-all duration-300
                ${plan.highlighted 
                  ? 'bg-background border-primary shadow-xl shadow-primary/10' 
                  : 'bg-background border-border hover:border-primary/30'}`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 
                               bg-gradient-to-r from-primary to-secondary 
                               rounded-full text-white text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <div className="text-4xl mb-2">{plan.emoji}</div>
                <h3 className="text-xl font-bold text-text">{plan.name}</h3>
                <p className="text-text-secondary text-sm mt-1">{plan.description}</p>
              </div>

              <div className="text-center mb-6">
                <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                <span className="text-text-secondary">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-success flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-text-secondary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-xl font-semibold transition-all
                  ${plan.highlighted 
                    ? 'btn-gradient' 
                    : 'border-2 border-primary/30 text-primary hover:bg-primary/5'}`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
