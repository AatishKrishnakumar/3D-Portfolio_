import { Suspense, useEffect, useState } from 'react'
import { Html, useGLTF } from '@react-three/drei'
import { ErrorBoundary } from '../components/ErrorBoundary'

const MODEL_PATHS = {
  desk: '/models/desk.glb',
  computer: '/models/computer.glb',
  laptop: '/models/laptop.glb',
  books: '/models/books.glb',
  envelope: '/models/envelope.glb',
}

/**
 * Checks whether a GLB model actually exists on disk and is not an SPA HTML fallback.
 * Important on Vite dev & Vercel where missing paths return index.html (HTTP 200).
 */
function useModelAvailability(url) {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    let active = true
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        if (!active) return
        const contentType = res.headers.get('content-type') || ''
        const isBinaryModel =
          res.ok && !contentType.includes('text/html') && !contentType.includes('application/json')
        setAvailable(isBinaryModel)
      })
      .catch(() => {
        if (active) setAvailable(false)
      })
    return () => {
      active = false
    }
  }, [url])

  return available
}

/**
 * Renders a real GLB model using drei's useGLTF hook.
 * Tip: Once you drop real models into public/models/, you can also call:
 *   useGLTF.preload('/models/desk.glb')
 * after compressing them via `npx gltfjsx model.glb --transform` or `gltf-transform`.
 */
function GLBAsset({ url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} scale={scale} position={position} rotation={rotation} />
}

function OptionalGLB({ url, fallback, scale, position, rotation }) {
  const isAvailable = useModelAvailability(url)
  if (!isAvailable) return fallback

  return (
    <ErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GLBAsset url={url} scale={scale} position={position} rotation={rotation} />
      </Suspense>
    </ErrorBoundary>
  )
}

/**
 * Reusable interactive wrapper adding hover highlight, pointer cursor,
 * tooltip label, and click handler to each workspace object.
 */
function InteractiveObject({
  label,
  sectionName,
  accent,
  position,
  onSelect,
  children,
}) {
  const [hovered, setHovered] = useState(false)

  const handleOver = (event) => {
    event.stopPropagation()
    setHovered(true)
    document.body.style.cursor = 'pointer'
  }

  const handleOut = () => {
    setHovered(false)
    document.body.style.cursor = 'auto'
  }

  const handleClick = (event) => {
    event.stopPropagation()
    onSelect?.()
  }

  return (
    <group
      position={position}
      scale={hovered ? 1.08 : 1}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      {children(hovered)}

      {hovered && (
        <Html center distanceFactor={6.2} position={[0, 0.92, 0]}>
          <div
            className="pointer-events-none whitespace-nowrap rounded-lg border bg-bg-primary/92 px-2.5 py-1 text-center font-mono text-[10px] font-semibold text-text-primary shadow-xl backdrop-blur-md"
            style={{ borderColor: accent }}
          >
            <span style={{ color: accent }}>{label}</span>
            <span className="ml-1.5 text-text-muted">&rarr; {sectionName}</span>
          </div>
        </Html>
      )}
    </group>
  )
}

/**
 * Interactive developer desk workspace.
 * Supports real GLB assets placed in public/models/ (desk.glb, computer.glb,
 * laptop.glb, books.glb, envelope.glb) and falls back cleanly to stylized
 * procedural 3D meshes whenever any model file is missing.
 */
export function Workspace({ onHotspotSelect }) {
  return (
    <group name="developer-workspace" position={[0, -0.45, 0]}>
      {/* DESK */}
      <OptionalGLB
        url={MODEL_PATHS.desk}
        position={[0, -0.5, 0]}
        fallback={
          <group name="desk-placeholder" position={[0, -0.5, 0]}>
            <mesh receiveShadow castShadow position={[0, 0, 0]}>
              <boxGeometry args={[3.9, 0.14, 1.85]} />
              <meshStandardMaterial color="#0f172a" metalness={0.55} roughness={0.35} />
            </mesh>
            {/* Glowing cyan desk rim */}
            <mesh position={[0, 0.08, 0.92]}>
              <boxGeometry args={[3.92, 0.02, 0.03]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#22d3ee"
                emissiveIntensity={1.1}
              />
            </mesh>
            {/* Desk legs */}
            {[
              [-1.7, -0.55, -0.72],
              [1.7, -0.55, -0.72],
              [-1.7, -0.55, 0.72],
              [1.7, -0.55, 0.72],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos} castShadow>
                <boxGeometry args={[0.1, 1.0, 0.1]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
              </mesh>
            ))}
          </group>
        }
      />

      {/* COMPUTER MONITOR -> ABOUT */}
      <InteractiveObject
        label="Computer"
        sectionName="About"
        accent="#22d3ee"
        position={[-1.02, 0.16, -0.25]}
        onSelect={() => onHotspotSelect?.('computer')}
      >
        {(hovered) => (
          <OptionalGLB
            url={MODEL_PATHS.computer}
            fallback={
              <group name="computer-placeholder">
                {/* Stand */}
                <mesh position={[0, -0.45, 0]} castShadow>
                  <boxGeometry args={[0.42, 0.06, 0.3]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
                </mesh>
                <mesh position={[0, -0.22, -0.05]} castShadow>
                  <boxGeometry args={[0.1, 0.42, 0.08]} />
                  <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.25} />
                </mesh>
                {/* Frame */}
                <mesh castShadow>
                  <boxGeometry args={[1.18, 0.74, 0.07]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.25} />
                </mesh>
                {/* Glowing screen */}
                <mesh position={[0, 0, 0.042]}>
                  <planeGeometry args={[1.06, 0.62]} />
                  <meshStandardMaterial
                    color={hovered ? '#67e8f9' : '#083344'}
                    emissive="#22d3ee"
                    emissiveIntensity={hovered ? 1.15 : 0.48}
                    roughness={0.2}
                  />
                </mesh>
              </group>
            }
          />
        )}
      </InteractiveObject>

      {/* LAPTOP -> PROJECTS */}
      <InteractiveObject
        label="Laptop"
        sectionName="Projects"
        accent="#3b82f6"
        position={[0.18, -0.36, 0.25]}
        onSelect={() => onHotspotSelect?.('laptop')}
      >
        {(hovered) => (
          <OptionalGLB
            url={MODEL_PATHS.laptop}
            fallback={
              <group name="laptop-placeholder">
                {/* Keyboard base */}
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.92, 0.05, 0.62]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
                </mesh>
                {/* Hinged screen */}
                <group position={[0, 0.02, -0.29]} rotation={[-0.28, 0, 0]}>
                  <mesh position={[0, 0.3, 0]} castShadow>
                    <boxGeometry args={[0.92, 0.6, 0.04]} />
                    <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
                  </mesh>
                  <mesh position={[0, 0.3, 0.025]}>
                    <planeGeometry args={[0.82, 0.5]} />
                    <meshStandardMaterial
                      color={hovered ? '#93c5fd' : '#172554'}
                      emissive="#3b82f6"
                      emissiveIntensity={hovered ? 1.2 : 0.55}
                      roughness={0.2}
                    />
                  </mesh>
                </group>
              </group>
            }
          />
        )}
      </InteractiveObject>

      {/* BOOKS STACK -> EXPERIENCE */}
      <InteractiveObject
        label="Books"
        sectionName="Experience"
        accent="#a855f7"
        position={[1.28, -0.28, -0.24]}
        onSelect={() => onHotspotSelect?.('books')}
      >
        {(hovered) => (
          <OptionalGLB
            url={MODEL_PATHS.books}
            fallback={
              <group name="books-placeholder">
                <mesh position={[0, -0.06, 0]} castShadow>
                  <boxGeometry args={[0.66, 0.12, 0.48]} />
                  <meshStandardMaterial
                    color="#581c87"
                    emissive="#a855f7"
                    emissiveIntensity={hovered ? 0.65 : 0.16}
                    roughness={0.45}
                  />
                </mesh>
                <mesh position={[0.04, 0.06, 0.02]} rotation={[0, 0.18, 0]} castShadow>
                  <boxGeometry args={[0.6, 0.11, 0.44]} />
                  <meshStandardMaterial
                    color="#312e81"
                    emissive="#6366f1"
                    emissiveIntensity={hovered ? 0.7 : 0.2}
                    roughness={0.45}
                  />
                </mesh>
                <mesh position={[-0.03, 0.17, -0.01]} rotation={[0, -0.14, 0]} castShadow>
                  <boxGeometry args={[0.52, 0.1, 0.38]} />
                  <meshStandardMaterial
                    color="#6b21a8"
                    emissive="#c084fc"
                    emissiveIntensity={hovered ? 0.75 : 0.22}
                    roughness={0.4}
                  />
                </mesh>
              </group>
            }
          />
        )}
      </InteractiveObject>

      {/* ENVELOPE -> CONTACT */}
      <InteractiveObject
        label="Envelope"
        sectionName="Contact"
        accent="#38bdf8"
        position={[1.18, -0.36, 0.48]}
        onSelect={() => onHotspotSelect?.('envelope')}
      >
        {(hovered) => (
          <OptionalGLB
            url={MODEL_PATHS.envelope}
            fallback={
              <group name="envelope-placeholder" rotation={[0, -0.32, 0]}>
                <mesh castShadow>
                  <boxGeometry args={[0.54, 0.05, 0.36]} />
                  <meshStandardMaterial
                    color={hovered ? '#7dd3fc' : '#e0f2fe'}
                    emissive="#38bdf8"
                    emissiveIntensity={hovered ? 0.75 : 0.22}
                    roughness={0.35}
                  />
                </mesh>
                {/* Accent seal */}
                <mesh position={[0, 0.032, 0]}>
                  <cylinderGeometry args={[0.055, 0.055, 0.015, 20]} />
                  <meshStandardMaterial
                    color="#22d3ee"
                    emissive="#22d3ee"
                    emissiveIntensity={hovered ? 1.3 : 0.6}
                  />
                </mesh>
              </group>
            }
          />
        )}
      </InteractiveObject>
    </group>
  )
}
