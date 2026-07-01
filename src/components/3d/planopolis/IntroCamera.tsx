import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { PlanopolisIntroPhase } from '../../../types/planopolis'
import * as THREE from 'three'

interface IntroCameraProps {
  phase: PlanopolisIntroPhase
}

export function IntroCamera({ phase }: IntroCameraProps) {
  const phaseStart = useRef(0)
  const prevPhase = useRef(phase)

  useFrame((state, delta) => {
    if (phase !== prevPhase.current) {
      phaseStart.current = state.clock.elapsedTime
      prevPhase.current = phase
    }
    const localT = state.clock.elapsedTime - phaseStart.current
    const cam = state.camera

    switch (phase) {
      case 'warp': {
        cam.position.z = 10 - localT * 3
        cam.position.x = Math.sin(localT * 1.2) * 0.6
        cam.position.y = Math.cos(localT * 0.9) * 0.3
        cam.lookAt(0, 0, -15)
        break
      }
      case 'converge': {
        const ease = 1 - Math.pow(1 - Math.min(localT / 1.8, 1), 3)
        cam.position.z = THREE.MathUtils.lerp(4, 7, ease)
        cam.position.x = THREE.MathUtils.lerp(cam.position.x, 0, delta * 2)
        cam.position.y = THREE.MathUtils.lerp(cam.position.y, 0.2, delta * 2)
        cam.lookAt(0, 0, 0)
        break
      }
      case 'reveal':
      case 'hold': {
        cam.position.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.4
        cam.position.y = 0.25 + Math.sin(state.clock.elapsedTime * 0.18) * 0.1
        cam.position.z = 6.5
        cam.lookAt(0, 0, 0)
        break
      }
    }
  })

  return null
}
