import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseX: number
  baseY: number
}

interface PlanopolisPlexusBgProps {
  active?: boolean
}

/**
 * Login-page style plexus network — dark green gradient, glowing nodes, animated links.
 */
export function PlanopolisPlexusBg({ active = true }: PlanopolisPlexusBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const startRef = useRef(performance.now())
  const activeRef = useRef(active)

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

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.floor((window.innerWidth * window.innerHeight) / 7500)
      nodes = Array.from({ length: Math.min(count, 140) }, () => {
        const x = Math.random() * window.innerWidth
        const y = Math.random() * window.innerHeight
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          radius: 1 + Math.random() * 1.8,
        }
      })
    }

    const draw = (now: number) => {
      if (!activeRef.current) {
        animId = requestAnimationFrame(draw)
        return
      }

      const w = window.innerWidth
      const h = window.innerHeight
      const cx = w / 2
      const cy = h / 2
      const t = (now - startRef.current) / 1000
      const conv = Math.min(1, t / 2)
      const pulse = 0.5 + Math.sin(t * 1.8) * 0.5

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.9)
      bg.addColorStop(0, '#0d3d35')
      bg.addColorStop(0.3, '#082a24')
      bg.addColorStop(0.65, '#051916')
      bg.addColorStop(1, '#010a08')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      const vignette = ctx.createRadialGradient(cx, cy, h * 0.1, cx, cy, Math.max(w, h) * 0.75)
      vignette.addColorStop(0, 'rgba(0,0,0,0)')
      vignette.addColorStop(0.6, 'rgba(0,0,0,0.15)')
      vignette.addColorStop(1, 'rgba(0,0,0,0.55)')
      ctx.fillStyle = vignette
      ctx.fillRect(0, 0, w, h)

      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 280 + pulse * 40)
      centerGlow.addColorStop(0, `rgba(0, 200, 160, ${0.12 + pulse * 0.08})`)
      centerGlow.addColorStop(0.5, `rgba(76, 175, 80, ${0.04 + pulse * 0.03})`)
      centerGlow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = centerGlow
      ctx.fillRect(0, 0, w, h)

      const linkDist = 130 + conv * 30
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      for (const node of nodes) {
        const targetX = node.baseX + (cx - node.baseX) * conv * 0.12
        const targetY = node.baseY + (cy - node.baseY) * conv * 0.12
        node.x += (targetX - node.x) * 0.02
        node.y += (targetY - node.y) * 0.02

        const dxm = mx - node.x
        const dym = my - node.y
        const md = Math.sqrt(dxm * dxm + dym * dym)
        if (md < 180 && md > 1) {
          node.x -= (dxm / md) * 0.8
          node.y -= (dym / md) * 0.8
        }

        node.x += node.vx * (0.6 + conv * 0.4)
        node.y += node.vy * (0.6 + conv * 0.4)

        if (node.x < 0 || node.x > w) node.vx *= -1
        if (node.y < 0 || node.y > h) node.vy *= -1
        node.x = Math.max(0, Math.min(w, node.x))
        node.y = Math.max(0, Math.min(h, node.y))
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (0.18 + conv * 0.22)
            const midX = (nodes[i].x + nodes[j].x) / 2
            const midY = (nodes[i].y + nodes[j].y) / 2
            const distCenter = Math.sqrt((midX - cx) ** 2 + (midY - cy) ** 2)
            const centerBoost = Math.max(0, 1 - distCenter / (Math.max(w, h) * 0.45)) * 0.15

            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(0, 220, 170, ${alpha + centerBoost})`
            ctx.lineWidth = 0.7 + centerBoost * 2
            ctx.stroke()
          }
        }
      }

      const waveR = ((t * 0.4) % 1) * Math.max(w, h) * 0.6
      ctx.beginPath()
      ctx.arc(cx, cy, waveR, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(0, 255, 200, ${(1 - waveR / (Math.max(w, h) * 0.6)) * 0.12})`
      ctx.lineWidth = 1.5
      ctx.stroke()

      for (const node of nodes) {
        const nodePulse = 0.55 + Math.sin(t * 2.5 + node.x * 0.02) * 0.45
        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 5)
        glow.addColorStop(0, `rgba(120, 255, 210, ${0.95 * nodePulse})`)
        glow.addColorStop(0.35, `rgba(76, 200, 100, ${0.55 * nodePulse})`)
        glow.addColorStop(1, 'rgba(0, 200, 160, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 3.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `rgba(200, 255, 230, ${0.9 * nodePulse})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 0.9, 0, Math.PI * 2)
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    resize()
    animId = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 block h-full w-full"
      aria-hidden
    />
  )
}
