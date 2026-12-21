import { motion, useScroll, useSpring } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Ultra-thin cinematic scroll progress beam pinned along the top of the viewport.
 * Uses GPU-accelerated scaleX driven by Motion's useScroll + useSpring.
 */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (reducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple shadow-[0_0_12px_rgba(34,211,238,0.8)]"
      style={{ scaleX: smoothProgress }}
    />
  )
}
