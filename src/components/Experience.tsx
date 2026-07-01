import { useState, useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { useSceneController } from '../hooks/useSceneController'
import { useAmbientAudio } from '../hooks/useAmbientAudio'
import { SceneCanvas } from './3d/SceneCanvas'
import { CursorGlow } from './CursorGlow'
import { MouseSpotlight } from './MouseSpotlight'
import { ParticlesOverlay } from './ParticlesOverlay'
import { LoadingSequence } from './LoadingSequence'
import { Scene1Intro } from './scenes/Scene1Intro'
import { Scene2LogoReveal } from './scenes/Scene2LogoReveal'
import { Scene3Messages } from './scenes/Scene3Messages'
import { PlanopolisIntro } from './scenes/PlanopolisIntro'
import { Scene9Ending } from './scenes/Scene9Ending'

export function Experience() {
  const { scene, isTransitioning, nextScene, goTo } = useSceneController()
  const { start: startAudio } = useAmbientAudio()

  const [particleIntensity, setParticleIntensity] = useState(0.3)
  const [audioStarted, setAudioStarted] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  const isPlanopolisIntro = scene === 'scene5'

  const startExperience = useCallback(() => {
    if (!audioStarted) {
      startAudio()
      setAudioStarted(true)
    }
    goTo('scene1')
  }, [audioStarted, startAudio, goTo])

  useEffect(() => {
    if (scene === 'scene1') {
      const ramp = setInterval(() => {
        setParticleIntensity((p) => Math.min(p + 0.05, 1))
      }, 200)
      return () => clearInterval(ramp)
    }
  }, [scene])

  const handleEndingComplete = useCallback(() => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, { opacity: 0, duration: 3, ease: 'power2.inOut' })
    }
  }, [])

  const dimParticles = ['scene2', 'scene3', 'scene9'].includes(scene)

  return (
    <div ref={overlayRef} className="relative h-full w-full overflow-hidden bg-black">
      <SceneCanvas scene={scene} particleIntensity={particleIntensity} />

      {!isPlanopolisIntro && <MouseSpotlight />}
      {!isPlanopolisIntro && (
        <ParticlesOverlay scene={scene} logoVisible={dimParticles} />
      )}
      {!isPlanopolisIntro && <CursorGlow />}

      <AnimatePresence>
        {scene === 'loading' && (
          <LoadingSequence key="loading" onComplete={startExperience} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!isTransitioning && scene === 'scene1' && (
          <Scene1Intro key="s1" onComplete={nextScene} />
        )}
        {!isTransitioning && scene === 'scene2' && (
          <Scene2LogoReveal key="s2" onComplete={nextScene} />
        )}
        {!isTransitioning && scene === 'scene3' && (
          <Scene3Messages key="s3" onComplete={nextScene} />
        )}
        {!isTransitioning && scene === 'scene9' && (
          <Scene9Ending key="s9" onFadeComplete={handleEndingComplete} />
        )}
      </AnimatePresence>

      {/* Planopolis intro — top layer, no portal */}
      {scene === 'scene5' && (
        <PlanopolisIntro key="s5" onComplete={nextScene} />
      )}

      {isTransitioning && scene !== 'scene5' && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-20 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </div>
  )
}
