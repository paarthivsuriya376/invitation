import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CodeFragmentsProps {
  active: boolean
}

const FRAGMENTS = [
  'const plan = await init();',
  'export default App;',
  '01001000',
  'async function()',
  'import { useState }',
  '01110100',
  'return <Plan />;',
  'interface Props',
]

export function CodeFragments({ active }: CodeFragmentsProps) {
  const groupRef = useRef<THREE.Group>(null)

  const items = useRef(
    FRAGMENTS.map((text) => ({
      text,
      x: (Math.random() - 0.5) * 12,
      y: (Math.random() - 0.5) * 8,
      z: (Math.random() - 0.5) * 10,
      speed: 0.01 + Math.random() * 0.02,
    })),
  )

  useFrame(() => {
    if (!groupRef.current || !active) return
    groupRef.current.children.forEach((child, i) => {
      child.position.z += items.current[i].speed
      if (child.position.z > 5) child.position.z = -10
    })
  })

  if (!active) return null

  return (
    <group ref={groupRef}>
      {items.current.map((item, i) => (
        <sprite key={i} position={[item.x, item.y, item.z]} scale={[2, 0.5, 1]}>
          <spriteMaterial
            color={i % 2 === 0 ? '#00E5FF' : '#7C4DFF'}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  )
}
