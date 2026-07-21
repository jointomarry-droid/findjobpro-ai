'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const companies = [
  {
    id: 'techcorp',
    name: 'TechCorp',
    logo: '🏢',
    rating: 4.3,
    reviews: 234,
    recommend: 82,
    ceo: 4.1,
    culture: 4.4,
    workLife: 3.8,
    compensation: 4.2,
    careerGrowth: 4.0,
  },
  {
    id: 'innovatelabs',
    name: 'InnovateLabs',
    logo: '🤖',
    rating: 4.6,
    reviews: 156,
    recommend: 91,
    ceo: 4.5,
    culture: 4.7,
    workLife: 4.2,
    compensation: 4.5,
    careerGrowth: 4.4,
  },
]

const reviews = [
  {
    id: 1,
    company: 'TechCorp',
    rating: 5,
    title: 'Great place to grow your career',
    pros: 'Amazing team culture, great benefits, opportunity to work on cutting-edge technology.',
    cons: 'Fast-paced environment can be overwhelming at times.',
    advice: 'Be prepared to learn quickly and adapt to changing priorities.',
    position: 'Senior Software Engineer',
    location: 'San Francisco, CA',
    date: '2026-07-15',
    helpful: 45,
    employment: 'Current Employee',
  },
  {
    id: 2,
    company: 'TechCorp',
    rating: 4,
    title: 'Good company with room for improvement',
    pros: 'Competitive salary, good work-life balance, remote-friendly.',
    cons: 'Management could be more transparent, some legacy code.',
    advice: 'Focus on communication and documentation.',
    position: 'Full Stack Developer',
    location: 'Remote',
    date: '2026-07-10',
    helpful: 32,
    employment: 'Former Employee',
  },
  {
    id: 3,
    company: 'TechCorp',
    rating: 3,
    title: 'Decent but bureaucratic',
    pros: 'Job security, benefits, learning opportunities.',
    cons: 'Slow decision-making, too many meetings, red tape.',
    advice: 'Be patient and find the right teams to work with.',
    position: 'Backend Developer',
    location: 'New York, NY',
    date: '2026-07-05',
    helpful: 28,
    employment: 'Current Employee',
  },
]

export default function CompanyReviewsPage() {
  const [selectedCompany, setSelectedCompany] = useState('techcorp')
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [sortBy, setSortBy] = useState('most-recent')

  const currentCompany = companies.find(c => c.id === selectedCompany)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Company Reviews ⭐</h1>
          <p className="text-text-secondary">Read what employees say about companies</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowReviewModal(true)}
          className="px-5 py-2.5 rounded-xl btn-gradient font-semibold"
        >
          ✍️ Write a Review
        </motion.button>
      </div>

      {/* Company Selector */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {companies.map((company) => (
          <motion.button
            key={company.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedCompany(company.id)}
            className={`flex items-center gap-3 px-5 py-4 rounded-2xl border-2 transition-all min-w-[200px] ${
              selectedCompany === company.id
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/30'
            }`}
          >
            <span className="text-3xl">{company.logo}</span>
            <div className="text-left">
              <div className="font-bold text-text">{company.name}</div>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500">★</span>
                <span className="text-sm font-medium text-text">{company.rating}</span>
                <span className="text-xs text-text-secondary">({company.reviews})</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {currentCompany && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Rating Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-text mb-2">{currentCompany.rating}</div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={`text-2xl ${
                    star <= Math.round(currentCompany.rating) ? 'text-yellow-500' : 'text-gray-300'
                  }`}>
                    ★
                  </span>
                ))}
              </div>
              <div className="text-sm text-text-secondary">{currentCompany.reviews} reviews</div>
              <div className="text-sm text-success font-medium mt-1">
                {currentCompany.recommend}% recommend
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: 'CEO Rating', value: currentCompany.ceo },
                { label: 'Culture & Values', value: currentCompany.culture },
                { label: 'Work/Life Balance', value: currentCompany.workLife },
                { label: 'Compensation', value: currentCompany.compensation },
                { label: 'Career Growth', value: currentCompany.careerGrowth },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-secondary">{item.label}</span>
                    <span className="font-medium text-text">{item.value}/5</span>
                  </div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"
                      style={{ width: `${(item.value / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Reviews List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Sort Options */}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-text">Employee Reviews</h2>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-xl border border-border bg-surface text-text 
                           focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              >
                <option value="most-recent">Most Recent</option>
                <option value="highest-rated">Highest Rated</option>
                <option value="lowest-rated">Lowest Rated</option>
                <option value="most-helpful">Most Helpful</option>
              </select>
            </div>

            {/* Reviews */}
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="p-5 rounded-2xl bg-surface border border-border"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className={`text-lg ${
                            star <= review.rating ? 'text-yellow-500' : 'text-gray-300'
                          }`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-sm font-medium text-text">{review.title}</span>
                    </div>
                    <div className="text-xs text-text-secondary">
                      {review.position} • {review.location} • {review.employment}
                    </div>
                  </div>
                  <span className="text-xs text-text-secondary">{review.date}</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium text-success mb-1">Pros:</div>
                    <p className="text-sm text-text-secondary">{review.pros}</p>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-error mb-1">Cons:</div>
                    <p className="text-sm text-text-secondary">{review.cons}</p>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-primary mb-1">Advice to Management:</div>
                    <p className="text-sm text-text-secondary">{review.advice}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                  <button className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors">
                    👍 Helpful ({review.helpful})
                  </button>
                  <button className="text-sm text-text-secondary hover:text-primary transition-colors">
                    🚩 Report
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Write Review Modal */}
      {showReviewModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowReviewModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg p-6 rounded-2xl bg-surface border border-border max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-text mb-4">Write a Review</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Company</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                                   focus:outline-none focus:ring-2 focus:ring-primary/50">
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Overall Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} className="text-3xl text-gray-300 hover:text-yellow-500 transition-colors">
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Review Title</label>
                <input
                  type="text"
                  placeholder="Summarize your experience"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Pros</label>
                <textarea
                  rows={2}
                  placeholder="What do you like about working here?"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Cons</label>
                <textarea
                  rows={2}
                  placeholder="What could be improved?"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Your Position</label>
                <input
                  type="text"
                  placeholder="e.g., Software Engineer"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                             placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Employment Status</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text 
                                   focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Current Employee</option>
                  <option>Former Employee</option>
                  <option>Current Contractor</option>
                  <option>Former Contractor</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 py-3 rounded-xl border border-border text-text-secondary 
                             hover:border-primary/30 transition-all font-medium"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    alert('Review submitted! It will be published after moderation.')
                    setShowReviewModal(false)
                  }}
                  className="flex-1 py-3 rounded-xl btn-gradient font-semibold"
                >
                  Submit Review
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
