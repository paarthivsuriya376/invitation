import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  homeX: number
  homeY: number
  vx: number
  vy: number
  radius: number
}

interface TealPlexusFieldProps {
  converge?: number
  active?: boolean
}

export function TealPlexusField({ converge = 0, active = true }: TealPlexusFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const convergeRef = useRef(converge)
  const activeRef = useRef(active)

  useEffect(() => {
    convergeRef.current = converge
  }, [converge])

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let nodes: Node[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.floor((canvas.width * canvas.height) / 12000)
      nodes = Array.from({ length: count }, () => {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        return {
          x,
          y,
          homeX: x,
          homeY: y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: 1.2 + Math.random() * 2,
        }
      })
    }

    const draw = () => {
      if (!activeRef.current) {
        animId = requestAnimationFrame(draw)
        return
      }

      const w = canvas.width
      const h = canvas.height
      const cx = w / 2
      const cy = h / 2
      const conv = convergeRef.current

      ctx.clearRect(0, 0, w, h)

      const linkDist = 130 + conv * 40

      for (const node of nodes) {
        const targetX = node.homeX + (cx - node.homeX) * conv * 0.85
        const targetY = node.homeY + (cy - node.homeY) * conv * 0.85
        node.x += (targetX - node.x) * 0.04 + node.vx * (1 - conv * 0.7)
        node.y += (targetY - node.y) * 0.04 + node.vy * (1 - conv * 0.7)

        if (conv < 0.3) {
          if (node.x < 0 || node.x > w) node.vx *= -1
          if (node.y < 0 || node.y > h) node.vy *= -1
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (0.2 + conv * 0.25)
            const green = dist < linkDist * 0.5
            ctx.beginPath()
            ctx.strokeStyle = green
              ? `rgba(76, 200, 120, ${alpha})`
              : `rgba(0, 220, 190, ${alpha * 0.8})`
            ctx.lineWidth = 0.5 + conv * 0.4
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }

      for (const node of nodes) {
        const pulse = 0.55 + Math.sin(Date.now() * 0.003 + node.x * 0.01) * 0.45
        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 5)
        glow.addColorStop(0, `rgba(0, 255, 210, ${0.85 * pulse})`)
        glow.addColorStop(0.4, `rgba(76, 200, 100, ${0.45 * pulse})`)
        glow.addColorStop(1, 'rgba(0, 200, 160, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * (2.5 + conv), 0, Math.PI * 2)
        ctx.fill()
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
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      aria-hidden
    />
  )
}
