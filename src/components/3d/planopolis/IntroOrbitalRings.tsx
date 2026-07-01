import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface IntroOrbitalRingsProps {
  visible: boolean
}

export function IntroOrbitalRings({ visible }: IntroOrbitalRingsProps) {
  const groupRef = useRef<THREE.Group>(null)

  const rings = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        radius: 2.5 + i * 0.7,
        tilt: (i * Math.PI) / 10,
        speed: 0.15 + i * 0.05,
        color: i % 2 === 0 ? '#00E5CC' : '#4CAF50',
      })),
    [],
  )

  useFrame((state) => {
    if (!groupRef.current || !visible) return
    const t = state.clock.elapsedTime
    groupRef.current.children.forEach((child, i) => {
      child.rotation.x = rings[i].tilt + t * rings[i].speed
      child.rotation.y = t * rings[i].speed * 0.7
      const scale = 1 + Math.sin(t * 2 + i) * 0.03
      child.scale.setScalar(scale)
    })
  })

  if (!visible) return null

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} rotation={[ring.tilt, 0, 0]}>
          <torusGeometry args={[ring.radius, 0.025, 16, 80]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  )
}
