import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface IntroEnergyPulseProps {
  trigger: boolean
}

export function IntroEnergyPulse({ trigger }: IntroEnergyPulseProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const active = useRef(false)
  const scale = useRef(0)

  useEffect(() => {
    if (trigger) {
      active.current = true
      scale.current = 0
    }
  }, [trigger])

  useFrame((_, delta) => {
    if (!meshRef.current || !active.current) return
    scale.current += delta * 4
    meshRef.current.scale.setScalar(scale.current)
    const mat = meshRef.current.material as THREE.MeshBasicMaterial
    mat.opacity = Math.max(0, 0.5 - scale.current * 0.04)

    if (scale.current > 12) {
      active.current = false
    }
  })

  if (!active.current && !trigger) return null

  return (
    <mesh ref={meshRef}>
      <ringGeometry args={[0.5, 0.8, 64]} />
      <meshBasicMaterial
        color="#00E5CC"
        transparent
        opacity={0.5}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}
