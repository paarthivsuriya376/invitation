import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

interface PlexusBackgroundProps {
  intensity?: number
}

export function PlexusBackground({ intensity = 1 }: PlexusBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let nodes: Node[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.floor((canvas.width * canvas.height) / 14000)
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: 1.5 + Math.random() * 2,
      }))
    }

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      const cx = w / 2
      const cy = h / 2

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.7)
      grad.addColorStop(0, '#0d3d3d')
      grad.addColorStop(0.45, '#082828')
      grad.addColorStop(1, '#041515')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      const linkDist = 140 * intensity

      for (const node of nodes) {
        node.x += node.vx * intensity
        node.y += node.vy * intensity
        if (node.x < 0 || node.x > w) node.vx *= -1
        if (node.y < 0 || node.y > h) node.vy *= -1
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.35 * intensity
            ctx.beginPath()
            ctx.strokeStyle = `rgba(0, 200, 180, ${alpha})`
            ctx.lineWidth = 0.6
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }

      for (const node of nodes) {
        const pulse = 0.6 + Math.sin(Date.now() * 0.002 + node.x) * 0.4
        const g = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 4)
        g.addColorStop(0, `rgba(0, 229, 200, ${0.9 * pulse * intensity})`)
        g.addColorStop(0.5, `rgba(76, 175, 80, ${0.4 * pulse * intensity})`)
        g.addColorStop(1, 'rgba(0, 229, 200, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2)
        ctx.fill()
      }

      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [intensity])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden
    />
  )
}
