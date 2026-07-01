import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import type { SceneId } from '../../types/scenes'
import { AmbientParticles } from './AmbientParticles'
import { CameraRig } from './CameraRig'
import { FloatingHolograms } from './FloatingHolograms'
import { PostProcessingEffects } from './PostProcessingEffects'

interface SceneCanvasProps {
  scene: SceneId
  particleIntensity: number
}

const MINIMAL_PARTICLE_SCENES: SceneId[] = ['scene2', 'scene3', 'scene5']

export function SceneCanvas({ scene, particleIntensity }: SceneCanvasProps) {
  const isMinimal = MINIMAL_PARTICLE_SCENES.includes(scene)
  const isPlanopolis = scene === 'scene5'
  const showHolograms = scene === 'scene9'
  const showParticles = scene !== 'loading' && !isPlanopolis

  if (isPlanopolis) {
    return (
      <div
        className="pointer-events-none fixed inset-0 bg-black"
        style={{ zIndex: 0 }}
        aria-hidden
      />
    )
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#000510', 5, 25]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00E5FF" />
      <pointLight position={[-5, -3, 3]} intensity={0.3} color="#7C4DFF" />

      <CameraRig scene={scene} />

      <Suspense fallback={null}>
        {showParticles && (
          <AmbientParticles
            count={
              isMinimal ? 80 : scene === 'scene1' ? 350 : scene === 'scene9' ? 200 : 500
            }
            intensity={isMinimal ? particleIntensity * 0.2 : particleIntensity}
            spread={20}
          />
        )}
        {showHolograms && <FloatingHolograms visible />}
      </Suspense>

      {!isMinimal && scene !== 'scene2' && <PostProcessingEffects intensity={1} />}
    </Canvas>
  )
}
