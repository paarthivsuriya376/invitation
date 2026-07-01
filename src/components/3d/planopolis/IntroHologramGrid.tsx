import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface IntroHologramGridProps {
  visible: boolean
}

export function IntroHologramGrid({ visible }: IntroHologramGridProps) {
  const gridRef = useRef<THREE.GridHelper>(null)
  const floorRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!visible) return
    const t = state.clock.elapsedTime
    if (gridRef.current) {
      gridRef.current.position.z = (t * 0.8) % 4
    }
    if (floorRef.current) {
      floorRef.current.rotation.z = t * 0.02
    }
  })

  if (!visible) return null

  return (
    <group position={[0, -2.5, 0]} rotation={[-Math.PI / 2.2, 0, 0]}>
      <gridHelper ref={gridRef} args={[40, 40, '#00E5CC', '#0a2a28']} />
      <mesh ref={floorRef} position={[0, 0, -0.02]}>
        <planeGeometry args={[40, 40, 1, 1]} />
        <meshBasicMaterial
          color="#00E5CC"
          transparent
          opacity={0.04}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
