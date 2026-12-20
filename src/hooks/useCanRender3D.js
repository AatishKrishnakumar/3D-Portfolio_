import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

function detectWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

/**
 * Determines whether to mount the 3D Hero scene.
 * Falls back to the 2D visual when WebGL is unavailable, on small screens (< 768px),
 * or when the user prefers reduced motion.
 */
export function useCanRender3D(minWidth = 768) {
  const reducedMotion = useReducedMotion()
  const [hasWebGL] = useState(() => detectWebGL())
  const [isWideEnough, setIsWideEnough] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth >= minWidth
  })

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const handleResize = () => setIsWideEnough(window.innerWidth >= minWidth)
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [minWidth])

  return {
    canRender3D: hasWebGL && isWideEnough && !reducedMotion,
    hasWebGL,
    isWideEnough,
    reducedMotion,
  }
}
