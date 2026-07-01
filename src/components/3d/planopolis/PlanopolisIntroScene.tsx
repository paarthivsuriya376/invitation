import type { PlanopolisIntroPhase } from '../../../types/planopolis'
import { IntroCamera } from './IntroCamera'
import { IntroWarpParticles } from './IntroWarpParticles'
import { IntroOrbitalRings } from './IntroOrbitalRings'
import { IntroHologramGrid } from './IntroHologramGrid'
import { IntroEnergyPulse } from './IntroEnergyPulse'

interface PlanopolisIntroSceneProps {
  phase: PlanopolisIntroPhase
  energyPulse: boolean
}

export function PlanopolisIntroScene({ phase, energyPulse }: PlanopolisIntroSceneProps) {
  const showWarp = phase === 'warp'
  const showConverge = phase === 'converge' || phase === 'reveal' || phase === 'hold'
  const showGrid = phase !== 'warp'

  return (
    <>
      <color attach="background" args={['#041515']} />
      <fog attach="fog" args={['#082828', 6, 40]} />

      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 6]} intensity={1.5} color="#00E5CC" />
      <pointLight position={[-4, -2, 4]} intensity={1} color="#4CAF50" />
      <spotLight
        position={[0, 5, 8]}
        angle={0.5}
        penumbra={0.8}
        intensity={2}
        color="#00E5CC"
      />

      <IntroCamera phase={phase} />
      <IntroWarpParticles active={showWarp || phase === 'converge'} />
      <IntroOrbitalRings visible={showConverge} />
      <IntroHologramGrid visible={showGrid} />
      <IntroEnergyPulse trigger={energyPulse} />
    </>
  )
}
