import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ExplodingCubesProps {
  active: boolean
}

export function ExplodingCubes({ active }: ExplodingCubesProps) {
  const groupRef = useRef<THREE.Group>(null)
  const cubes = useRef(
    Array.from({ length: 30 }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
      ),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.15,
        (Math.random() - 0.5) * 0.15,
        (Math.random() - 0.5) * 0.15,
      ),
      rotation: new THREE.Vector3(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ),
      scale: 0.1 + Math.random() * 0.2,
    })),
  )

  useFrame(() => {
    if (!groupRef.current || !active) return
    groupRef.current.children.forEach((child, i) => {
      const cube = cubes.current[i]
      cube.position.add(cube.velocity)
      child.position.copy(cube.position)
      child.rotation.x += 0.02
      child.rotation.y += 0.03
    })
  })

  if (!active) return null

  return (
    <group ref={groupRef}>
      {cubes.current.map((cube, i) => (
        <mesh key={i} position={cube.position} scale={cube.scale}>
          <boxGeometry />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#00E5FF' : '#7C4DFF'}
            transparent
            opacity={0.7}
            wireframe
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  )
}
