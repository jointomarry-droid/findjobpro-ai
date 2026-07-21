'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const courses = [
  {
    id: 1,
    title: 'Advanced React Patterns',
    instructor: 'Sarah Johnson',
    platform: 'Udemy',
    rating: 4.8,
    students: 45230,
    duration: '42 hours',
    level: 'Advanced',
    price: '$89.99',
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'Design Patterns'],
    aiRecommendation: true,
  },
  {
    id: 2,
    title: 'System Design Interview Prep',
    instructor: 'Alex Chen',
    platform: 'Coursera',
    rating: 4.9,
    students: 32100,
    duration: '28 hours',
    level: 'Intermediate',
    price: '$79.99',
    category: 'Career',
    skills: ['System Design', 'Architecture', 'Scalability'],
    aiRecommendation: true,
  },
  {
    id: 3,
    title: 'AWS Solutions Architect',
    instructor: 'Mike Brown',
    platform: 'A Cloud Guru',
    rating: 4.7,
    students: 89450,
    duration: '56 hours',
    level: 'Intermediate',
    price: '$149.99',
    category: 'Cloud',
    skills: ['AWS', 'Cloud Architecture', 'DevOps'],
    aiRecommendation: false,
  },
  {
    id: 4,
    title: 'Python for Data Science',
    instructor: 'Emily Davis',
    platform: 'DataCamp',
    rating: 4.6,
    students: 125000,
    duration: '35 hours',
    level: 'Beginner',
    price: '$29/month',
    category: 'Data Science',
    skills: ['Python', 'Pandas', 'NumPy'],
    aiRecommendation: false,
  },
  {
    id: 5,
    title: 'Node.js Masterclass',
    instructor: 'James Wilson',
    platform: 'Udemy',
    rating: 4.7,
    students: 67800,
    duration: '48 hours',
    level: 'Intermediate',
    price: '$94.99',
    category: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB'],
    aiRecommendation: true,
  },
  {
    id: 6,
    title: 'Docker & Kubernetes',
    instructor: 'Chris Lee',
    platform: 'Pluralsight',
    rating: 4.8,
    students: 54300,
    duration: '32 hours',
    level: 'Intermediate',
    price: '$199/year',
    category: 'DevOps',
    skills: ['Docker', 'Kubernetes', 'CI/CD'],
    aiRecommendation: true,
  },
]

const categories = ['All', 'Frontend', 'Backend', 'Cloud', 'DevOps', 'Data Science', 'Career']

export default function LearningCenterPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([])

  const filtered = courses.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handleEnroll = (courseId: number) => {
    setEnrolledCourses(prev => 
      prev.includes(courseId) ? prev.filter(id => id !== courseId) : [...prev, courseId]
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Learning Center 📚</h1>
          <p className="text-text-secondary">Upskill with recommended courses to boost your career</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-success/10 text-success font-semibold text-sm">
          {enrolledCourses.length} courses enrolled
        </div>
      </div>

      {/* AI Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-bold text-text">AI Learning Path</h3>
            <p className="text-sm text-text-secondary">
              Based on your skill gaps, we recommend focusing on{' '}
              <span className="text-primary font-semibold">System Design</span> and{' '}
              <span className="text-primary font-semibold">Cloud Architecture</span> to increase your 
              match rate by 25% and qualify for senior roles.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search courses or skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-border bg-surface text-text 
                     placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-secondary hover:border-primary/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Enrolled Courses */}
      {enrolledCourses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-surface border border-border"
        >
          <h2 className="text-lg font-bold text-text mb-4">📖 My Learning Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrolledCourses.map((courseId) => {
              const course = courses.find(c => c.id === courseId)
              if (!course) return null
              const progress = ((courseId as number) * 7 + 20) % 100
              
              return (
                <div key={courseId} className="p-4 rounded-xl bg-background border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {course.category.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-text text-sm">{course.title}</div>
                      <div className="text-xs text-text-secondary">{course.platform}</div>
                    </div>
                    <span className="text-sm font-bold text-primary">{progress}%</span>
                  </div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                course.level === 'Beginner' ? 'bg-success/10 text-success' :
                course.level === 'Intermediate' ? 'bg-warning/10 text-warning' :
                'bg-error/10 text-error'
              }`}>
                {course.level}
              </span>
              {course.aiRecommendation && (
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  🤖 AI Recommended
                </span>
              )}
            </div>

            <h3 className="font-bold text-text mb-2">{course.title}</h3>
            <div className="text-sm text-text-secondary mb-2">by {course.instructor} • {course.platform}</div>
            
            <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
              <span className="flex items-center gap-1">
                <span className="text-yellow-500">★</span> {course.rating}
              </span>
              <span>{course.students.toLocaleString()} students</span>
              <span>{course.duration}</span>
            </div>

            <div className="flex flex-wrap gap-1 mb-4">
              {course.skills.map((skill) => (
                <span key={skill} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-text">{course.price}</span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleEnroll(course.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  enrolledCourses.includes(course.id)
                    ? 'bg-success/10 text-success border border-success/20'
                    : 'btn-gradient'
                }`}
              >
                {enrolledCourses.includes(course.id) ? '✓ Enrolled' : 'Enroll Now'}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
