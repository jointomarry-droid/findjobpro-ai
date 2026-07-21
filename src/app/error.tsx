'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const [showDetails, setShowDetails] = useState(false)
  const isDev = process.env.NODE_ENV === 'development'

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-6xl mb-6"
        >
          💥
        </motion.div>
        <h1 className="text-2xl font-bold text-text mb-4">
          Something went wrong!
        </h1>
        <p className="text-text-secondary mb-8">
          {error.message || 'An unexpected error occurred. Please try again.'}
        </p>

        {isDev && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => setShowDetails(!showDetails)}
            className="mb-6 px-4 py-2 text-sm text-text-secondary border border-border 
                       rounded-lg hover:border-primary/30 transition-all"
          >
            {showDetails ? 'Hide Details' : 'Show Error Details'}
          </motion.button>
        )}

        {isDev && showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-left"
          >
            <p className="text-sm font-mono text-red-400 break-all">
              {error.message}
            </p>
            {error.digest && (
              <p className="text-xs text-text-secondary mt-2">
                Digest: {error.digest}
              </p>
            )}
          </motion.div>
        )}

        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={reset}
            className="px-6 py-3 rounded-xl btn-gradient font-semibold"
          >
            Try Again
          </motion.button>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/"
            className="px-6 py-3 rounded-xl border border-border text-text-secondary 
                       hover:border-primary/30 transition-all font-semibold"
          >
            Go Home
          </motion.a>
        </div>
      </motion.div>
    </div>
  )
}
