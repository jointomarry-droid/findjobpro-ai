'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: 'How to Ace Your Technical Interview in 2026',
    excerpt: 'Learn the essential strategies and common questions asked in technical interviews at top tech companies.',
    category: 'Interview Tips',
    readTime: '8 min read',
    date: 'Jul 18, 2026',
    image: '🎯',
    featured: true,
  },
  {
    id: 2,
    title: 'Building an ATS-Friendly Resume: Complete Guide',
    excerpt: 'Discover how to optimize your resume for Applicant Tracking Systems and get past the first screening.',
    category: 'Resume',
    readTime: '12 min read',
    date: 'Jul 15, 2026',
    image: '📄',
    featured: true,
  },
  {
    id: 3,
    title: 'Top 10 High-Paying Tech Skills in 2026',
    excerpt: 'Explore the most in-demand technical skills that command premium salaries in the current job market.',
    category: 'Career Advice',
    readTime: '6 min read',
    date: 'Jul 12, 2026',
    image: '💰',
    featured: false,
  },
  {
    id: 4,
    title: 'Remote Work Best Practices for Job Seekers',
    excerpt: 'Tips for finding and thriving in remote positions, including how to showcase remote work experience.',
    category: 'Remote Work',
    readTime: '7 min read',
    date: 'Jul 10, 2026',
    image: '🌍',
    featured: false,
  },
  {
    id: 5,
    title: 'Salary Negotiation: How to Get What You Deserve',
    excerpt: 'A comprehensive guide to negotiating your salary, including scripts and strategies for success.',
    category: 'Salary',
    readTime: '10 min read',
    date: 'Jul 8, 2026',
    image: '📊',
    featured: true,
  },
  {
    id: 6,
    title: 'AI in Hiring: How Companies Use AI to Screen Candidates',
    excerpt: 'Understanding how AI is used in recruitment and how to optimize your application for AI screening.',
    category: 'AI & Technology',
    readTime: '9 min read',
    date: 'Jul 5, 2026',
    image: '🤖',
    featured: false,
  },
]

const categories = ['All', 'Career Advice', 'Resume', 'Interview Tips', 'Salary', 'Remote Work', 'AI & Technology']

export default function BlogPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text mb-2">Career Resources 📚</h1>
        <p className="text-text-secondary">Expert advice to help you land your dream job</p>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              cat === 'All'
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Posts */}
      <div>
        <h2 className="text-xl font-bold text-text mb-4">Featured Articles ⭐</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.filter(p => p.featured).slice(0, 2).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <span className="text-5xl">{post.image}</span>
                <div className="flex-1">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-bold text-text mt-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-text-secondary mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-text-secondary">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* All Posts */}
      <div>
        <h2 className="text-xl font-bold text-text mb-4">All Articles 📝</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-2xl bg-surface border border-border overflow-hidden hover:border-primary/30 transition-all"
            >
              <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <span className="text-5xl">{post.image}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="text-xs text-text-secondary">{post.readTime}</span>
                </div>
                <h3 className="font-bold text-text group-hover:text-primary transition-colors mb-2">
                  {post.title}
                </h3>
                <p className="text-sm text-text-secondary line-clamp-2 mb-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">{post.date}</span>
                  <Link href={`/blog/${post.id}`} className="text-sm text-primary hover:underline">
                    Read more →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-center"
      >
        <span className="text-4xl block mb-4">📬</span>
        <h2 className="text-xl font-bold text-text mb-2">Stay Updated</h2>
        <p className="text-text-secondary mb-4">
          Get the latest career tips and job market insights delivered to your inbox.
        </p>
        <div className="flex gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-xl border border-border bg-surface text-text 
                       placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-xl btn-gradient font-semibold whitespace-nowrap"
          >
            Subscribe
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
