'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqCategories = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    emoji: '🚀',
    questions: [
      {
        q: 'How do I create an account?',
        a: 'Click the "Sign Up" button on our homepage. You can register with your email or use Google/GitHub OAuth. After registration, complete the onboarding wizard to personalize your experience.',
      },
      {
        q: 'Is FindJobPro AI free to use?',
        a: 'Yes! Our basic plan is completely free. You get access to job search, AI-powered matching, resume builder, and 50 AI credits per month. Pro plans unlock unlimited AI credits and premium features.',
      },
      {
        q: 'How does the AI matching work?',
        a: 'Our AI analyzes your profile, skills, experience, and preferences to match you with relevant job opportunities. It learns from your interactions to improve recommendations over time.',
      },
    ],
  },
  {
    id: 'job-seekers',
    label: 'Job Seekers',
    emoji: '💼',
    questions: [
      {
        q: 'How do I apply for jobs?',
        a: 'Browse the jobs page, use filters to find relevant positions, and click "Apply Now" on any job. You can use your saved resume or create a new one. AI can also generate personalized cover letters.',
      },
      {
        q: 'Can I track my applications?',
        a: 'Yes! Visit the "Applications" page to see all your applications with their current status (Applied, Screening, Interview, Offer, etc.) and timeline.',
      },
      {
        q: 'How do I improve my match score?',
        a: 'Complete your profile, add relevant skills, keep your resume updated, and apply to jobs that align with your experience. Our AI will suggest improvements to increase your match rate.',
      },
    ],
  },
  {
    id: 'employers',
    label: 'Employers',
    emoji: '🏢',
    questions: [
      {
        q: 'How do I post a job?',
        a: 'Go to "Post Job" in your employer dashboard. Fill in the job details, requirements, and salary range. Our AI can help generate compelling job descriptions.',
      },
      {
        q: 'How does AI-powered candidate matching work?',
        a: 'When you post a job, our AI automatically matches candidates based on skills, experience, and compatibility. You can see match scores for each applicant.',
      },
      {
        q: 'Can I message candidates directly?',
        a: 'Yes! You can send messages to candidates through our messaging system. This is available for jobs where you\'ve reviewed their application.',
      },
    ],
  },
  {
    id: 'ai-features',
    label: 'AI Features',
    emoji: '🤖',
    questions: [
      {
        q: 'What AI providers do you support?',
        a: 'We support OpenAI, Anthropic, Google Gemini, DeepSeek, Grok, Mistral, Qwen, and more. Our provider abstraction layer automatically falls back to alternative providers if one is unavailable.',
      },
      {
        q: 'How accurate are AI resume reviews?',
        a: 'Our AI provides detailed feedback on ATS compatibility, content quality, and keyword optimization. While AI suggestions are highly accurate, we recommend reviewing them with a human perspective.',
      },
      {
        q: 'Can I choose which AI model to use?',
        a: 'Yes! Pro users can select their preferred AI provider and model in Settings > AI Preferences. Different models excel at different tasks.',
      },
    ],
  },
  {
    id: 'billing',
    label: 'Billing & Account',
    emoji: '💳',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers for annual plans.',
      },
      {
        q: 'Can I cancel my subscription?',
        a: 'Yes, you can cancel anytime from Settings > Billing. Your subscription will remain active until the end of the current billing period.',
      },
      {
        q: 'Do you offer refunds?',
        a: 'We offer a 14-day money-back guarantee for new subscriptions. If you\'re not satisfied, contact support within 14 days of purchase.',
      },
    ],
  },
]

export default function HelpCenterPage() {
  const [activeCategory, setActiveCategory] = useState('getting-started')
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const currentCategory = faqCategories.find(c => c.id === activeCategory)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text mb-2">Help Center 📚</h1>
        <p className="text-text-secondary">Find answers to common questions</p>
      </div>

      {/* Search */}
      <div className="max-w-xl mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 rounded-2xl border border-border bg-surface text-text 
                       placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Getting Started', emoji: '🚀', href: '#getting-started' },
          { label: 'Contact Support', emoji: '💬', href: '#contact' },
          { label: 'Video Tutorials', emoji: '🎬', href: '#tutorials' },
          { label: 'API Documentation', emoji: '📖', href: '#docs' },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="p-4 rounded-xl bg-surface border border-border hover:border-primary/30 
                       transition-all text-center"
          >
            <span className="text-2xl block mb-2">{link.emoji}</span>
            <span className="text-sm font-medium text-text">{link.label}</span>
          </a>
        ))}
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {faqCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* FAQ Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-surface border border-border"
      >
        <h2 className="text-lg font-bold text-text mb-4">
          {currentCategory?.emoji} {currentCategory?.label}
        </h2>
        
        <div className="space-y-3">
          {currentCategory?.questions.map((qa, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-border overflow-hidden"
            >
              <button
                onClick={() => setExpandedQuestion(
                  expandedQuestion === `${activeCategory}-${index}` 
                    ? null 
                    : `${activeCategory}-${index}`
                )}
                className="w-full px-4 py-4 text-left flex items-center justify-between hover:bg-background transition-colors"
              >
                <span className="font-medium text-text">{qa.q}</span>
                <motion.span
                  animate={{ 
                    rotate: expandedQuestion === `${activeCategory}-${index}` ? 180 : 0 
                  }}
                  className="text-text-secondary"
                >
                  ▼
                </motion.span>
              </button>
              
              <AnimatePresence>
                {expandedQuestion === `${activeCategory}-${index}` && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 text-text-secondary">
                      {qa.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contact Support */}
      <div id="contact" className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
        <div className="text-center">
          <span className="text-4xl block mb-4">💬</span>
          <h2 className="text-xl font-bold text-text mb-2">Still need help?</h2>
          <p className="text-text-secondary mb-4">
            Our support team is available 24/7 to help you with any questions.
          </p>
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl btn-gradient font-semibold"
            >
              Start Live Chat
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl border border-border text-text-secondary 
                         hover:border-primary/30 transition-all font-semibold"
            >
              Send Email
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
