import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Scroll-linked cinematic wrapper for page sections.
 * Gently settles scale and vertical depth as the section enters the viewport.
 */
export function CinematicSection({ children, className = '' }) {
  const reducedMotion = useReducedMotion()
  const wrapperRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'start 0.25'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [34, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [0.25, 0.92, 1])
  const scale = useTransform(scrollYProgress, [0, 1], [0.98, 1])

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={wrapperRef}
      style={{ y, opacity, scale, transformOrigin: 'center top' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
