'use client'

import { motion } from 'framer-motion'

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="text-5xl mb-6 block">🚀</span>
          <h2 className="text-3xl md:text-5xl font-bold text-text mb-6">
            Ready to Transform Your
            <span className="gradient-text"> Career?</span>
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Join 10M+ job seekers who found their dream jobs with AI-powered assistance. 
            Start for free, no credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="/register"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gradient px-8 py-4 rounded-xl font-semibold text-lg 
                         shadow-lg inline-flex items-center justify-center gap-2"
            >
              Start Free Now
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.a>
            <motion.a
              href="/demo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl border-2 border-primary/30 
                         text-primary font-semibold text-lg 
                         hover:bg-primary/5 transition-colors"
            >
              Schedule Demo
            </motion.a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              '🔒 No Credit Card Required',
              '⚡ Setup in 2 Minutes',
              '🌍 Available Worldwide',
              '💰 Free Forever Plan',
            ].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-text-secondary text-sm">
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
