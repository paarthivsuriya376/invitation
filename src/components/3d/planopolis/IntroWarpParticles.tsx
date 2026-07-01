import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface IntroWarpParticlesProps {
  active: boolean
}

export function IntroWarpParticles({ active }: IntroWarpParticlesProps) {
  const ref = useRef<THREE.Points>(null)
  const count = 2500

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 1 + Math.random() * 8
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8
      pos[i * 3 + 2] = -Math.random() * 50 - 2
      spd[i] = 0.2 + Math.random() * 0.4
    }
    return { positions: pos, speeds: spd }
  }, [])

  useFrame(() => {
    if (!ref.current || !active) return
    const arr = ref.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 2] += speeds[i]
      if (arr[i * 3 + 2] > 8) {
        arr[i * 3 + 2] = -40 - Math.random() * 20
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  if (!active) return null

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#00FFDD"
        transparent
        opacity={0.9}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
