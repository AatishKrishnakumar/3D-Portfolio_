import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Pure 2D futuristic fallback visual for the hero stage.
 * Displayed on small screens, without WebGL, during reduced motion,
 * and while the lazy-loaded 3D Canvas initializes.
 */
export function Hero2DFallback() {
  const reducedMotion = useReducedMotion()

  return (
    <div
      className="relative flex h-full min-h-[20rem] w-full items-center justify-center overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-bg-surface/80 via-bg-secondary/90 to-[#110c2e]/85 p-8 shadow-2xl shadow-slate-950/50 sm:min-h-[24rem]"
      aria-hidden="true"
    >
      {/* Subtle blueprint grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-60" />

      {/* Glowing ambient orbs */}
      <div
        className={`absolute -top-10 -left-10 h-48 w-48 rounded-full bg-accent-cyan/25 blur-3xl ${
          reducedMotion ? '' : 'animate-float-slow'
        }`}
      />
      <div
        className={`absolute -right-8 -bottom-10 h-56 w-56 rounded-full bg-accent-purple/25 blur-3xl ${
          reducedMotion ? '' : 'animate-float-reverse'
        }`}
      />

      {/* Concentric orbital rings */}
      <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
        <motion.div
          className="absolute inset-0 rounded-full border border-accent-cyan/30"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={
            reducedMotion ? undefined : { duration: 24, repeat: Infinity, ease: 'linear' }
          }
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent-cyan shadow-[0_0_16px_#22d3ee]" />
        </motion.div>

        <motion.div
          className="absolute inset-5 rounded-full border border-dashed border-accent-purple/40"
          animate={reducedMotion ? undefined : { rotate: -360 }}
          transition={
            reducedMotion ? undefined : { duration: 30, repeat: Infinity, ease: 'linear' }
          }
        >
          <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-accent-purple shadow-[0_0_14px_#a855f7]" />
        </motion.div>

        {/* Core glass emblem */}
        <motion.div
          className="glass-card-strong relative flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-accent-cyan/35 sm:h-32 sm:w-32"
          animate={reducedMotion ? undefined : { y: [-6, 6, -6] }}
          transition={
            reducedMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <span className="font-mono text-2xl font-bold tracking-wider text-gradient sm:text-3xl">
            &lt;/&gt;
          </span>
          <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
            MEARN
          </span>
        </motion.div>
      </div>

      {/* Decorative floating code chips */}
      <div
        className={`glass-card absolute top-6 right-6 rounded-xl px-3 py-1.5 font-mono text-xs text-accent-cyan ${
          reducedMotion ? '' : 'animate-float-slow'
        }`}
      >
        React.js
      </div>
      <div
        className={`glass-card absolute bottom-8 left-6 rounded-xl px-3 py-1.5 font-mono text-xs text-purple-300 ${
          reducedMotion ? '' : 'animate-float-reverse'
        }`}
      >
        Node.js
      </div>
      <div className="glass-card absolute bottom-6 right-8 rounded-xl px-3 py-1.5 font-mono text-xs text-emerald-300">
        MongoDB
      </div>
    </div>
  )
}
