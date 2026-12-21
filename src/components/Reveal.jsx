import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const DIRECTION_OFFSET = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: -32, y: 0 },
  right: { x: 32, y: 0 },
  none: { x: 0, y: 0 },
}

/**
 * Cinematic scroll-reveal wrapper powered by Motion.
 * Supports subtle directional choreography and scale settle while
 * respecting `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  delay = 0,
  y,
  direction = 'up',
  scale = 0.97,
  className = '',
}) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  const baseOffset = DIRECTION_OFFSET[direction] || DIRECTION_OFFSET.up
  const initialY = typeof y === 'number' ? y : baseOffset.y

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: baseOffset.x, y: initialY, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
