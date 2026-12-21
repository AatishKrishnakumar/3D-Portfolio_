import { motion, useScroll, useTransform } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Fixed atmospheric aurora orbs that drift smoothly with vertical scroll,
 * giving the entire dark futuristic page cinematic depth without hurting performance.
 */
export function ParallaxGlow() {
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const cyanY = useTransform(scrollYProgress, [0, 1], ['0%', '36%'])
  const cyanX = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const purpleY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%'])
  const purpleX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const blueScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.22, 0.95])

  if (reducedMotion) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{ y: cyanY, x: cyanX }}
        className="absolute -top-32 left-[-10%] h-[30rem] w-[30rem] rounded-full bg-accent-cyan/10 blur-[120px] sm:h-[38rem] sm:w-[38rem]"
      />
      <motion.div
        style={{ y: purpleY, x: purpleX }}
        className="absolute top-[38%] right-[-12%] h-[32rem] w-[32rem] rounded-full bg-accent-purple/12 blur-[130px] sm:h-[42rem] sm:w-[42rem]"
      />
      <motion.div
        style={{ scale: blueScale }}
        className="absolute bottom-[-18%] left-[24%] h-[28rem] w-[28rem] rounded-full bg-accent-blue/10 blur-[120px] sm:h-[36rem] sm:w-[36rem]"
      />
    </div>
  )
}
