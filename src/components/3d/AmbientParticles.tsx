import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface AmbientParticlesProps {
  count?: number
  intensity?: number
  spread?: number
}

export function AmbientParticles({
  count = 800,
  intensity = 1,
  spread = 20,
}: AmbientParticlesProps) {
  const ref = useRef<THREE.Points>(null)

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread
      vel[i * 3] = (Math.random() - 0.5) * 0.002
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.002
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002
    }
    return { positions: pos, velocities: vel }
  }, [count, spread])

  useFrame((state) => {
    if (!ref.current) return
    const posAttr = ref.current.geometry.attributes.position
    const arr = posAttr.array as Float32Array
    const t = state.clock.elapsedTime

    for (let i = 0; i < count; i++) {
      arr[i * 3] += velocities[i * 3] * intensity
      arr[i * 3 + 1] += velocities[i * 3 + 1] * intensity + Math.sin(t + i) * 0.0005
      arr[i * 3 + 2] += velocities[i * 3 + 2] * intensity

      for (let j = 0; j < 3; j++) {
        const idx = i * 3 + j
        if (Math.abs(arr[idx]) > spread / 2) velocities[idx] *= -1
      }
    }
    posAttr.needsUpdate = true
    ref.current.rotation.y = t * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04 * intensity}
        color="#00E5FF"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
