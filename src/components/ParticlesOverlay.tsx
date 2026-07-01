import type { SceneId } from '../types/scenes'
import Particles from '@tsparticles/react'

interface ParticlesOverlayProps {
  scene: SceneId
  logoVisible?: boolean
}

export function ParticlesOverlay({ scene, logoVisible = false }: ParticlesOverlayProps) {
  const isConfetti = scene === 'scene9' && !logoVisible
  const isLogoScene = scene === 'scene2' || (scene === 'scene9' && logoVisible)

  const particleCount = isLogoScene ? 15 : isConfetti ? 120 : 40
  const maxOpacity = isLogoScene ? 0.12 : 0.5

  return (
    <Particles
      id="tsparticles"
      className="pointer-events-none fixed inset-0 z-[2]"
      options={{
        fullScreen: { enable: false },
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
          number: {
            value: particleCount,
            density: { enable: !isLogoScene },
          },
          color: { value: isConfetti ? ['#00E5FF', '#7C4DFF', '#FFFFFF'] : '#00E5FF' },
          opacity: { value: { min: 0.03, max: maxOpacity } },
          size: { value: { min: 1, max: isConfetti ? 4 : 2 } },
          move: {
            enable: true,
            speed: isLogoScene ? 0.2 : isConfetti ? 2 : 0.5,
            direction: isConfetti ? 'top' : 'none',
            outModes: { default: 'out' },
          },
          links: {
            enable: !isConfetti && !isLogoScene && scene !== 'scene1',
            distance: 120,
            color: '#00E5FF',
            opacity: 0.08,
          },
        },
        detectRetina: true,
      }}
    />
  )
}
