import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Scroll-reveal wrapper powered by Motion.
 * Respects `prefers-reduced-motion` by skipping motion transitions completely.
 */
export function Reveal({ children, delay = 0, y = 22, className = '' }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
