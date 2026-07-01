import { useEffect, useRef } from 'react'

export function RadarScanner() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let angle = 0
    let ringPhase = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      const cx = w / 2
      const cy = h / 2
      const maxR = Math.max(w, h) * 0.55

      ctx.clearRect(0, 0, w, h)

      ringPhase += 0.012
      for (let i = 0; i < 5; i++) {
        const r = ((ringPhase + i * 0.2) % 1) * maxR
        const alpha = (1 - r / maxR) * 0.25
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(0, 255, 200, ${alpha})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      angle += 0.025
      const sweepW = 0.35

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(angle)

      const cone = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR)
      cone.addColorStop(0, 'rgba(0, 255, 200, 0.18)')
      cone.addColorStop(0.4, 'rgba(76, 200, 100, 0.06)')
      cone.addColorStop(1, 'rgba(0, 0, 0, 0)')

      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, maxR, -sweepW, sweepW)
      ctx.closePath()
      ctx.fillStyle = cone
      ctx.fill()

      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(maxR * Math.cos(-sweepW), maxR * Math.sin(-sweepW))
      ctx.strokeStyle = 'rgba(0, 255, 220, 0.5)'
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(maxR * Math.cos(sweepW), maxR * Math.sin(sweepW))
      ctx.strokeStyle = 'rgba(76, 220, 120, 0.35)'
      ctx.lineWidth = 1
      ctx.stroke()

      ctx.restore()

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
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      aria-hidden
    />
  )
}
