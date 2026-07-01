import { useMousePosition } from '../hooks/useMousePosition'

export function MouseSpotlight() {
  const { x, y } = useMousePosition()

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 229, 255, 0.04), transparent 60%)`,
      }}
    />
  )
}
