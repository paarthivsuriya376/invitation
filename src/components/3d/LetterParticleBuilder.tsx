import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface LetterParticleBuilderProps {
  text: string
  letterIndex: number
  onPulse?: () => void
}

export function LetterParticleBuilder({
  text,
  letterIndex,
  onPulse,
}: LetterParticleBuilderProps) {
  const particlesRef = useRef<THREE.Points>(null)
  const textRef = useRef<THREE.Group>(null)
  const pulseRef = useRef(false)
  const prevIndex = useRef(-1)
  const count = 500

  const positions = useMemo(() => new Float32Array(count * 3), [])

  useEffect(() => {
    if (letterIndex > prevIndex.current && letterIndex >= 0) {
      pulseRef.current = true
      onPulse?.()
      setTimeout(() => {
        pulseRef.current = false
      }, 500)
    }
    prevIndex.current = letterIndex

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
  }, [letterIndex, onPulse, positions])

  useFrame((state, delta) => {
    if (!particlesRef.current) return
    const t = state.clock.elapsedTime

    if (pulseRef.current) {
      const scale = 1 + Math.sin(t * 20) * 0.1
      particlesRef.current.scale.setScalar(scale)
    }

    particlesRef.current.rotation.y = delta * 0.1
  })

  return (
    <group>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#00E5FF"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <group ref={textRef}>
        <Text
          font="/fonts/Orbitron-Bold.ttf"
          fontSize={1.2}
          color="#00E5FF"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#7C4DFF"
        >
          {text}
          <meshStandardMaterial
            emissive="#00E5FF"
            emissiveIntensity={pulseRef.current ? 3 : 1.5}
            toneMapped={false}
          />
        </Text>
      </group>

      {pulseRef.current && (
        <mesh position={[0, 0, -0.5]}>
          <ringGeometry args={[2, 2.5, 64]} />
          <meshBasicMaterial
            color="#00E5FF"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  )
}
