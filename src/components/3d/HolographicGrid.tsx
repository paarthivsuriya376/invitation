import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface HolographicGridProps {
  visible: boolean
}

export function HolographicGrid({ visible }: HolographicGridProps) {
  const gridRef = useRef<THREE.GridHelper>(null)

  useFrame((state) => {
    if (!gridRef.current || !visible) return
    gridRef.current.position.z = (state.clock.elapsedTime * 0.5) % 2
  })

  if (!visible) return null

  return (
    <group position={[0, -2, -3]} rotation={[Math.PI / 2, 0, 0]}>
      <gridHelper
        ref={gridRef}
        args={[30, 30, '#00E5FF', '#0a1628']}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.01]}>
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.03}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}
