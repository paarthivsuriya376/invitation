import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface EnergyBurstProps {
  active: boolean
}

export function EnergyBurst({ active }: EnergyBurstProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scale = useRef(0)

  useFrame((_, delta) => {
    if (!meshRef.current || !active) return
    scale.current = Math.min(scale.current + delta * 3, 15)
    meshRef.current.scale.setScalar(scale.current)
    const mat = meshRef.current.material as THREE.MeshBasicMaterial
    mat.opacity = Math.max(0, 1 - scale.current / 15) * 0.5
  })

  if (!active) return null

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial
        color="#00E5FF"
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  )
}
