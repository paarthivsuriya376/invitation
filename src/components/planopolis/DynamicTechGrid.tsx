import { useEffect, useRef } from 'react'

export function DynamicTechGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let offset = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      const cx = w / 2
      const cy = h / 2
      offset = (offset + 0.6) % 48

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.7)
      bg.addColorStop(0, '#0a3d34')
      bg.addColorStop(0.4, '#062a22')
      bg.addColorStop(1, '#020e0c')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      const horizon = cy + h * 0.08
      const spacing = 42

      ctx.strokeStyle = 'rgba(0, 255, 200, 0.12)'
      ctx.lineWidth = 1

      for (let y = horizon; y < h + spacing; y += spacing) {
        const depth = (y - horizon) / (h - horizon)
        const alpha = 0.05 + depth * 0.2
        ctx.strokeStyle = `rgba(0, 220, 180, ${alpha})`
        ctx.beginPath()
        ctx.moveTo(0, y + offset * depth * 0.3)
        ctx.lineTo(w, y + offset * depth * 0.3)
        ctx.stroke()
      }

      for (let i = -20; i <= 20; i++) {
        const x = cx + i * spacing * 1.4
        const spread = 1 + Math.abs(i) * 0.08
        ctx.strokeStyle = `rgba(76, 200, 100, ${0.06 + (1 - Math.abs(i) / 20) * 0.1})`
        ctx.beginPath()
        ctx.moveTo(cx + (x - cx) * 0.15, horizon)
        ctx.lineTo(cx + (x - cx) * spread, h)
        ctx.stroke()
      }

      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden
    />
  )
}
