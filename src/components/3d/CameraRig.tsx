import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import type { SceneId } from '../../types/scenes'

interface CameraRigProps {
  scene: SceneId
}

export function CameraRig({ scene }: CameraRigProps) {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    const cam = state.camera

    switch (scene) {
      case 'scene1':
        cam.position.z = 8 - t * 0.15
        cam.position.y = Math.sin(t * 0.2) * 0.1
        break
      case 'scene2':
        cam.position.x = Math.sin(t * 0.15) * 2
        cam.position.z = 6 + Math.cos(t * 0.15) * 1.5
        cam.position.y = 0.5 + Math.sin(t * 0.3) * 0.2
        cam.lookAt(0, 0, 0)
        break
      case 'scene3':
        cam.position.z = 5 + Math.sin(t * 0.1) * 0.3
        cam.position.x = Math.sin(t * 0.08) * 0.5
        break
      case 'scene9':
        cam.position.z = 6 + t * 0.1
        cam.position.y = 2
        break
      default:
        cam.position.z = 8
    }
  })

  return <group ref={groupRef} />
}
