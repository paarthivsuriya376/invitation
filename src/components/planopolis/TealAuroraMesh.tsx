import { useEffect, useRef } from 'react'

export function TealAuroraMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let start = performance.now()

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = (now: number) => {
      const w = canvas.width
      const h = canvas.height
      const t = (now - start) * 0.00035
      const cx = w / 2
      const cy = h / 2

      const base = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.75)
      base.addColorStop(0, '#0c3d36')
      base.addColorStop(0.35, '#062a24')
      base.addColorStop(0.7, '#041a16')
      base.addColorStop(1, '#020c0a')
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)

      const blobs = [
        { ox: Math.sin(t * 1.1) * 0.22, oy: Math.cos(t * 0.9) * 0.18, r: 0.55, c: [0, 255, 200] },
        { ox: Math.cos(t * 0.8 + 1) * 0.28, oy: Math.sin(t * 1.2) * 0.2, r: 0.45, c: [76, 175, 80] },
        { ox: Math.sin(t * 0.6 + 2) * 0.2, oy: Math.cos(t * 1.4 + 1) * 0.25, r: 0.5, c: [0, 200, 170] },
        { ox: Math.cos(t * 1.3) * 0.15, oy: Math.sin(t * 0.7 + 3) * 0.22, r: 0.38, c: [34, 197, 150] },
      ]

      ctx.globalCompositeOperation = 'screen'
      for (const blob of blobs) {
        const bx = cx + blob.ox * w
        const by = cy + blob.oy * h
        const radius = Math.max(w, h) * blob.r
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, radius)
        const [r, gC, b] = blob.c
        g.addColorStop(0, `rgba(${r}, ${gC}, ${b}, 0.22)`)
        g.addColorStop(0.45, `rgba(${r}, ${gC}, ${b}, 0.08)`)
        g.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      ctx.globalCompositeOperation = 'source-over'

      const vignette = ctx.createRadialGradient(cx, cy, h * 0.15, cx, cy, Math.max(w, h) * 0.72)
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)')
      vignette.addColorStop(0.55, 'rgba(2, 12, 10, 0.15)')
      vignette.addColorStop(1, 'rgba(2, 8, 6, 0.75)')
      ctx.fillStyle = vignette
      ctx.fillRect(0, 0, w, h)

      animId = requestAnimationFrame(draw)
    }

    resize()
    animId = requestAnimationFrame(draw)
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
