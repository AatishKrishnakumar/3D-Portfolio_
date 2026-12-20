import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Compact futuristic loading indicator for route suspense / lazy bundles.
 */
export function PageLoader({ label = 'Loading experience...' }) {
  const reducedMotion = useReducedMotion()

  return (
    <div
      className="flex min-h-[16rem] w-full flex-col items-center justify-center gap-4 px-4 py-12"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-12 w-12">
        <span
          className="absolute inset-0 rounded-full border-2 border-accent-cyan/20"
          aria-hidden="true"
        />
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-cyan border-r-accent-purple"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={
            reducedMotion
              ? undefined
              : { repeat: Infinity, duration: 1, ease: 'linear' }
          }
        />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
        {label}
      </p>
    </div>
  )
}
