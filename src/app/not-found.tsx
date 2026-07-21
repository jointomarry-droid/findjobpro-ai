export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-6">🔍</div>
        <h1 className="text-2xl font-bold text-text mb-4">
          Page Not Found
        </h1>
        <p className="text-text-secondary mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/"
            className="px-6 py-3 rounded-xl btn-gradient font-semibold"
          >
            Go Home
          </a>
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
