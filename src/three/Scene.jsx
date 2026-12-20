import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, PerformanceMonitor } from '@react-three/drei'
import { SCENE_HOTSPOTS } from '../data/navigation'
import { Camera } from './Camera'
import { Workspace } from './Workspace'
import { FloatingIcons } from './FloatingIcons'

/**
 * Simple rotating geometric accent mesh (Task 10 foundation piece).
 * Concept: A MESH combines a geometry (the shape) and a material (its surface).
 * useFrame runs on every animation frame (~60fps) to gently rotate the mesh.
 */
function RotatingAccentMesh() {
  const meshRef = useRef(null)

  useFrame((_, rawDelta) => {
    if (!meshRef.current) return
    const delta = Math.min(rawDelta, 0.05)
    meshRef.current.rotation.y += delta * 0.45
    meshRef.current.rotation.x += delta * 0.18
  })

  return (
    <mesh ref={meshRef} position={[0, 1.45, -1.75]}>
      {/* Geometry: torus knot provides a crisp futuristic silhouette */}
      <torusKnotGeometry args={[0.58, 0.06, 96, 12]} />
      {/* Material: wireframe glowing shader-like standard surface */}
      <meshStandardMaterial
        color="#22d3ee"
        emissive="#6366f1"
        emissiveIntensity={0.65}
        wireframe
        transparent
        opacity={0.42}
      />
    </mesh>
  )
}

/**
 * Main 3D Hero Scene mounted inside #hero-visual via React.lazy + Suspense.
 *
 * Key React Three Fiber Concepts:
 * - SCENE: The 3D world created by <Canvas> holding all lights, cameras, and meshes.
 * - CAMERA: Perspective camera set at [0, 0.75, 6.2] with fov 42 (smoothly driven in Camera.jsx).
 * - LIGHTS: Ambient + Directional (key light with soft shadows) + colored PointLights for rim glow.
 * - MESH & MATERIAL: Every visible object is built from geometry + material (or loaded GLB).
 * - PerformanceMonitor: Lowers DPR on weaker GPUs so animations stay smooth.
 */
export default function Scene({ onNavigateSection }) {
  const [dpr, setDpr] = useState(1.25)
  const [focusTarget, setFocusTarget] = useState(null)
  const scrollProgressRef = useRef(0)

  // Track hero scroll progress without triggering React re-renders
  useEffect(() => {
    const updateScroll = () => {
      const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 600), 1)
      scrollProgressRef.current = progress
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  const handleHotspotSelect = (hotspotId) => {
    const hotspot = SCENE_HOTSPOTS.find((item) => item.id === hotspotId)
    if (!hotspot) return

    setFocusTarget(hotspot.cameraOffset)
    onNavigateSection?.(hotspot.targetSection)

    // Gently relax camera back to center after focus transition
    window.setTimeout(() => {
      setFocusTarget(null)
    }, 1800)
  }

  return (
    <div className="relative h-full min-h-[21rem] w-full overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-bg-surface/60 via-bg-secondary/75 to-[#120b30]/75 shadow-2xl shadow-slate-950/60 sm:min-h-[25rem] lg:min-h-[28rem]">
      <Canvas
        shadows
        dpr={Math.min(Math.max(dpr, 1), 1.5)}
        camera={{ position: [0, 0.75, 6.2], fov: 42, near: 0.1, far: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000000', 0)
        }}
        role="img"
        aria-label="Interactive 3D developer desk workspace with clickable objects linking to About, Projects, Experience, and Contact"
      >
        <PerformanceMonitor
          onIncline={() => setDpr(1.5)}
          onDecline={() => setDpr(1)}
        />

        {/* Subtle scene depth fog */}
        <fog attach="fog" args={['#050814', 7.5, 16]} />

        {/* LIGHTS */}
        <ambientLight intensity={0.48} color="#dbeafe" />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.35}
          color="#f8fafc"
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
        <pointLight position={[-3.5, 2.2, 2.5]} intensity={1.8} color="#22d3ee" />
        <pointLight position={[3.2, 1.8, 1.6]} intensity={1.6} color="#a855f7" />

        {/* CAMERA CONTROLLER */}
        <Camera focusTarget={focusTarget} scrollProgressRef={scrollProgressRef} />

        {/* 3D CONTENT */}
        <RotatingAccentMesh />
        <Workspace onHotspotSelect={handleHotspotSelect} />
        <FloatingIcons />

        {/* Lightweight grounded contact shadow */}
        <ContactShadows
          position={[0, -1.52, 0]}
          opacity={0.4}
          scale={8}
          blur={2.4}
          far={4}
          color="#020617"
        />
      </Canvas>

      {/* Keyboard-accessible hotspot bar matching the 3D interactive objects */}
      <div
        className="pointer-events-auto absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-border-subtle bg-bg-primary/75 p-1.5 backdrop-blur-md"
        role="group"
        aria-label="Interactive workspace shortcuts"
      >
        {SCENE_HOTSPOTS.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => handleHotspotSelect(spot.id)}
            className="rounded-lg border border-transparent px-2.5 py-1 font-mono text-[11px] font-medium text-text-secondary transition-colors hover:border-border-glow hover:bg-white/5 hover:text-accent-cyan"
            aria-label={`${spot.label}: ${spot.description}`}
          >
            {spot.label}
          </button>
        ))}
      </div>
    </div>
  )
}
