import { useMemo, useState } from 'react'
import { Float, Html } from '@react-three/drei'
import { SKILLS_DATA } from '../data/skills'

const ORBIT_POSITIONS = [
  [-2.35, 1.35, -0.5], // React
  [2.25, 1.25, -0.45], // Tailwind
  [-2.1, -0.55, 0.55], // Node
  [2.2, -0.35, 0.45],  // MongoDB
  [0.15, 1.85, -1.0],  // Git
]

function SkillGeometry({ shape }) {
  switch (shape) {
    case 'torus':
      return <torusGeometry args={[0.24, 0.08, 12, 24]} />
    case 'octahedron':
      return <octahedronGeometry args={[0.26, 0]} />
    case 'dodecahedron':
      return <dodecahedronGeometry args={[0.25, 0]} />
    case 'cylinder':
      return <cylinderGeometry args={[0.18, 0.18, 0.34, 16]} />
    case 'tetrahedron':
      return <tetrahedronGeometry args={[0.26, 0]} />
    default:
      return <boxGeometry args={[0.28, 0.28, 0.28]} />
  }
}

/**
 * Floating 3D tech icons powered by data from src/data/skills.js
 * and drei's <Float> helper.
 */
export function FloatingIcons() {
  const [hoveredId, setHoveredId] = useState(null)

  const floatingSkills = useMemo(
    () => SKILLS_DATA.filter((skill) => skill.float3D?.enabled).slice(0, 5),
    []
  )

  return (
    <group name="floating-tech-icons">
      {floatingSkills.map((skill, index) => {
        const position = ORBIT_POSITIONS[index % ORBIT_POSITIONS.length]
        const isHovered = hoveredId === skill.id

        return (
          <Float
            key={skill.id}
            speed={1.4 + index * 0.2}
            rotationIntensity={0.7}
            floatIntensity={0.55}
            position={position}
          >
            {/*
              MESH = Geometry (shape) + Material (surface appearance).
              Hovering smoothly bumps the emissive glow and reveals a label.
            */}
            <mesh
              scale={isHovered ? 1.2 : 1}
              onPointerOver={(event) => {
                event.stopPropagation()
                setHoveredId(skill.id)
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                setHoveredId(null)
                document.body.style.cursor = 'auto'
              }}
            >
              <SkillGeometry shape={skill.float3D.shape} />
              <meshStandardMaterial
                color={skill.accent}
                emissive={skill.accent}
                emissiveIntensity={isHovered ? 0.85 : 0.32}
                metalness={0.45}
                roughness={0.28}
              />
            </mesh>

            {isHovered && (
              <Html center distanceFactor={6} position={[0, 0.55, 0]}>
                <div className="pointer-events-none whitespace-nowrap rounded-md border border-border-glow bg-bg-primary/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-text-primary shadow-lg backdrop-blur-md">
                  {skill.float3D.label || skill.name}
                </div>
              </Html>
            )}
          </Float>
        )
      })}
    </group>
  )
}
