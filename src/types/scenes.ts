export type SceneId =
  | 'loading'
  | 'scene1'
  | 'scene2'
  | 'scene3'
  | 'scene5'
  | 'scene9'

export interface SceneState {
  current: SceneId
  progress: number
  isTransitioning: boolean
}
