import { useEffect, useRef } from 'react'

interface WarpStarfieldProps {
  speed?: number
}

interface Star {
  x: number
  y: number
  z: number
  pz: number
}

export function WarpStarfield({ speed = 1 }: WarpStarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const speedRef = useRef(0.5)

  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    const count = 400

    const initStars = (w: number, h: number) => {
      starsRef.current = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * w,
        y: (Math.random() - 0.5) * h,
        z: Math.random() * w,
        pz: 0,
      }))
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars(canvas.width, canvas.height)
    }

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      const cx = w / 2
      const cy = h / 2
      const spd = speedRef.current

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.8)
      bg.addColorStop(0, '#0a2e2e')
      bg.addColorStop(0.5, '#061a1a')
      bg.addColorStop(1, '#020808')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      for (const star of starsRef.current) {
        star.pz = star.z
        star.z -= spd * 12

        if (star.z <= 0) {
          star.x = (Math.random() - 0.5) * w
          star.y = (Math.random() - 0.5) * h
          star.z = w
          star.pz = w
        }

        const sx = (star.x / star.z) * w + cx
        const sy = (star.y / star.z) * h + cy
        const px = (star.x / star.pz) * w + cx
        const py = (star.y / star.pz) * h + cy

        const depth = 1 - star.z / w
        const alpha = Math.min(1, depth * 1.8)
        const hue = depth > 0.5 ? '#00FFDD' : '#66FF99'

        ctx.beginPath()
        ctx.strokeStyle = hue
        ctx.globalAlpha = alpha
        ctx.lineWidth = Math.max(1, depth * 3)
        ctx.moveTo(px, py)
        ctx.lineTo(sx, sy)
        ctx.stroke()
      }

      ctx.globalAlpha = 1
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
