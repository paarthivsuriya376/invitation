import { useCallback, useState } from 'react'
import type { SceneId } from '../types/scenes'

const SCENE_ORDER: SceneId[] = [
  'loading',
  'scene1',
  'scene2',
  'scene3',
  'scene5',
  'scene9',
]

export function useSceneController() {
  const [scene, setScene] = useState<SceneId>('loading')
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goTo = useCallback((next: SceneId) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setScene(next)
      setIsTransitioning(false)
    }, 600)
  }, [])

  const nextScene = useCallback(() => {
    const idx = SCENE_ORDER.indexOf(scene)
    if (idx < SCENE_ORDER.length - 1) {
      goTo(SCENE_ORDER[idx + 1])
    }
  }, [scene, goTo])

  const jumpTo = useCallback(
    (target: SceneId) => {
      goTo(target)
    },
    [goTo],
  )

  return { scene, isTransitioning, goTo, nextScene, jumpTo }
}
