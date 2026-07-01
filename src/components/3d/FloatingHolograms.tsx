import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FloatingHologramsProps {
  visible: boolean
}

export function FloatingHolograms({ visible }: FloatingHologramsProps) {
  const groupRef = useRef<THREE.Group>(null)

  const panels = useRef(
    Array.from({ length: 6 }, (_, i) => ({
      x: (Math.random() - 0.5) * 8,
      y: (Math.random() - 0.5) * 4 + 1,
      z: -2 - Math.random() * 4,
      rotSpeed: 0.1 + Math.random() * 0.2,
      floatOffset: i * 1.5,
    })),
  )

  useFrame((state) => {
    if (!groupRef.current || !visible) return
    const t = state.clock.elapsedTime
    groupRef.current.children.forEach((child, i) => {
      const panel = panels.current[i]
      child.position.y = panel.y + Math.sin(t + panel.floatOffset) * 0.3
      child.rotation.y = t * panel.rotSpeed
    })
  })

  if (!visible) return null

  return (
    <group ref={groupRef}>
      {panels.current.map((panel, i) => (
        <mesh key={i} position={[panel.x, panel.y, panel.z]}>
          <planeGeometry args={[1.5, 1]} />
          <meshBasicMaterial
            color="#00E5FF"
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  )
}
