import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Camera controller for React Three Fiber.
 * Concept: The CAMERA is the viewer's eye into the 3D scene.
 *
 * Features:
 * - Subtle, smoothed mouse parallax so the workspace reacts naturally to pointer movement
 * - Scroll-linked vertical drift driven smoothly via ref (no React re-renders)
 * - Smooth camera focus glide when a user clicks an interactive 3D object
 */
export function Camera({ focusTarget = null, scrollProgressRef = null }) {
  const { camera, pointer } = useThree()
  const targetPosition = useRef(new THREE.Vector3(0, 0.75, 6.2))
  const lookAtTarget = useRef(new THREE.Vector3(0, 0.15, 0))

  useFrame((_, rawDelta) => {
    // Clamp delta to avoid sudden jumps when switching browser tabs
    const delta = Math.min(rawDelta, 0.05)
    const smoothFactor = 1 - Math.exp(-delta * 4)

    const scrollProgress = scrollProgressRef?.current ?? 0

    // Base position + gentle focus offset when an object is selected
    const baseX = focusTarget ? focusTarget[0] : 0
    const baseY = (focusTarget ? focusTarget[1] : 0.75) - scrollProgress * 0.45
    const baseZ = (focusTarget ? focusTarget[2] : 6.2) + scrollProgress * 0.8

    // Subtle pointer parallax
    targetPosition.current.set(
      baseX + pointer.x * 0.55,
      baseY + pointer.y * 0.28,
      baseZ
    )

    camera.position.lerp(targetPosition.current, smoothFactor)
    camera.lookAt(lookAtTarget.current)
  })

  return null
}
