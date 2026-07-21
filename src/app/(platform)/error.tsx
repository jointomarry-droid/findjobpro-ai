'use client'

import { useEffect } from 'react'

export default function PlatformError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-6">⚠️</div>
        <h1 className="text-2xl font-bold text-text mb-4">
          Something went wrong
        </h1>
        <p className="text-text-secondary mb-8">
          We encountered an error while loading this page.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 rounded-xl btn-gradient font-semibold"
          >
            Try Again
          </button>
          <a
            href="/dashboard"
            className="px-6 py-3 rounded-xl border border-border text-text-secondary 
                       hover:border-primary/30 transition-all font-semibold"
          >
            Dashboard
          </a>
        </div>
      </div>
    </div>
  )
}
