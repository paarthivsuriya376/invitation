import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'

interface PostProcessingEffectsProps {
  intensity?: number
}

export function PostProcessingEffects({ intensity = 1 }: PostProcessingEffectsProps) {
  return (
    <EffectComposer>
      <Bloom
        intensity={1.2 * intensity}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.1} darkness={0.8} />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={[0.0005, 0.0005]}
      />
    </EffectComposer>
  )
}
