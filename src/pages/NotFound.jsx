import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

/**
 * Fallback 404 page for unmatched routes.
 */
export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="section-container flex max-w-lg flex-col items-center text-center">
        <div className="glass-card flex h-16 w-16 items-center justify-center rounded-2xl text-accent-purple">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="mt-6 font-mono text-sm font-semibold uppercase tracking-[0.22em] text-accent-cyan">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-text-secondary">
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return Home
        </Link>
      </div>
    </section>
  )
}
