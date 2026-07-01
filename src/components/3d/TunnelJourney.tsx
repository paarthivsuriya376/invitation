import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface TunnelJourneyProps {
  active: boolean
}

export function TunnelJourney({ active }: TunnelJourneyProps) {
  const ringCount = 40
  const groupRef = useRef<THREE.Group>(null)

  const rings = useMemo(() => {
    return Array.from({ length: ringCount }, (_, i) => ({
      z: -i * 2,
      radius: 3 + Math.sin(i * 0.5) * 0.5,
      rotation: i * 0.3,
    }))
  }, [])

  useFrame((state) => {
    if (!groupRef.current || !active) return
    const t = state.clock.elapsedTime
    groupRef.current.position.z = (t * 8) % 4
  })

  if (!active) return null

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} position={[0, 0, ring.z]} rotation={[0, 0, ring.rotation + i * 0.1]}>
          <torusGeometry args={[ring.radius, 0.02, 8, 64]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? '#7C4DFF' : '#00E5FF'}
            transparent
            opacity={0.4}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#00E5FF" />
    </group>
  )
}
