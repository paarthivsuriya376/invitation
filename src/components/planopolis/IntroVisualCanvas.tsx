import { useEffect, useRef } from 'react'

interface Point3D {
  x: number
  y: number
  z: number
}

const CUBE_VERTICES: Point3D[] = [
  { x: -1, y: -1, z: -1 }, { x: 1, y: -1, z: -1 }, { x: 1, y: 1, z: -1 }, { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 }, { x: 1, y: -1, z: 1 }, { x: 1, y: 1, z: 1 }, { x: -1, y: 1, z: 1 },
]

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
]

function rotateX(p: Point3D, a: number): Point3D {
  const c = Math.cos(a), s = Math.sin(a)
  return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c }
}

function rotateY(p: Point3D, a: number): Point3D {
  const c = Math.cos(a), s = Math.sin(a)
  return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c }
}

function rotateZ(p: Point3D, a: number): Point3D {
  const c = Math.cos(a), s = Math.sin(a)
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z }
}

interface Particle {
  x: number
  y: number
  speed: number
  size: number
}

/** Animated grid + radar + rotating plexus cube */
export function IntroVisualCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const startRef = useRef(performance.now())

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0

    const extraNodes: Point3D[] = Array.from({ length: 24 }, () => ({
      x: (Math.random() - 0.5) * 3,
      y: (Math.random() - 0.5) * 3,
      z: (Math.random() - 0.5) * 3,
    }))

    const particles: Particle[] = Array.from({ length: 30 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.15 + Math.random() * 0.35,
      size: 1 + Math.random() * 2,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now: number) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const cx = w / 2
      const cy = h / 2
      const t = (now - startRef.current) / 1000
      const assemble = Math.min(1, t / 1.8)
      const pulse = 0.5 + Math.sin(t * 2.5) * 0.5

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.8)
      bg.addColorStop(0, `rgba(14, 72, 58, ${0.9 + pulse * 0.1})`)
      bg.addColorStop(0.4, '#063528')
      bg.addColorStop(1, '#020e0c')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      const gridScroll = (t * 55) % 48
      const horizon = cy + h * 0.04

      for (let y = horizon; y < h + 48; y += 38) {
        const depth = (y - horizon) / (h - horizon)
        const yPos = y + gridScroll * depth * 0.8
        ctx.strokeStyle = `rgba(0, 255, 200, ${0.1 + depth * 0.35})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, yPos)
        ctx.lineTo(w, yPos)
        ctx.stroke()
      }

      for (let i = -18; i <= 18; i++) {
        const spread = 1 + Math.abs(i) * 0.08
        const sway = Math.sin(t * 1.2 + i * 0.3) * 8
        ctx.strokeStyle = `rgba(76, 220, 120, ${0.08 + (1 - Math.abs(i) / 18) * 0.2})`
        ctx.beginPath()
        ctx.moveTo(cx + i * 16 + sway, horizon)
        ctx.lineTo(cx + i * 44 * spread, h)
        ctx.stroke()
      }

      const maxR = Math.max(w, h) * 0.55

      for (let i = 0; i < 6; i++) {
        const phase = (t * 0.35 + i * 0.16) % 1
        const r = phase * maxR
        const alpha = (1 - phase) * 0.45
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(0, 255, 200, ${alpha})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      for (let i = 0; i < 4; i++) {
        const r = 60 + i * 55 + Math.sin(t * 2 + i) * 6
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(0, 220, 180, ${0.12 + pulse * 0.15})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      const crossAngle = t * 0.15
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(crossAngle)
      ctx.strokeStyle = `rgba(0, 255, 200, ${0.15 + pulse * 0.1})`
      ctx.lineWidth = 1
      for (const a of [-1, 1]) {
        ctx.beginPath()
        ctx.moveTo(-maxR * 0.5, a * maxR * 0.5)
        ctx.lineTo(maxR * 0.5, -a * maxR * 0.5)
        ctx.stroke()
      }
      const boxSize = 90 + Math.sin(t * 3) * 8
      ctx.strokeStyle = `rgba(76, 200, 100, ${0.2 + pulse * 0.15})`
      ctx.strokeRect(-boxSize / 2, -boxSize / 2, boxSize, boxSize)
      ctx.restore()

      const radarAngle = t * 1.8
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(radarAngle)

      const beamGrad = ctx.createLinearGradient(0, 0, maxR, 0)
      beamGrad.addColorStop(0, 'rgba(0, 255, 220, 0.5)')
      beamGrad.addColorStop(0.7, 'rgba(76, 220, 100, 0.15)')
      beamGrad.addColorStop(1, 'rgba(0, 255, 200, 0)')
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(maxR, 0)
      ctx.lineWidth = 3
      ctx.strokeStyle = beamGrad
      ctx.stroke()

      const cone = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR * 0.7)
      cone.addColorStop(0, 'rgba(0, 255, 200, 0.25)')
      cone.addColorStop(0.4, 'rgba(76, 200, 100, 0.08)')
      cone.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, maxR * 0.7, -0.55, 0.1)
      ctx.closePath()
      ctx.fillStyle = cone
      ctx.fill()
      ctx.restore()

      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120 + pulse * 30)
      centerGlow.addColorStop(0, `rgba(0, 255, 200, ${0.15 + pulse * 0.1})`)
      centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = centerGlow
      ctx.fillRect(0, 0, w, h)

      const scale = Math.min(w, h) * 0.12
      const rx = t * 0.6, ry = t * 0.85, rz = t * 0.35

      const project = (p: Point3D) => {
        let pt = rotateX(p, rx)
        pt = rotateY(pt, ry)
        pt = rotateZ(pt, rz)
        const spread = 1 + (1 - assemble) * 4
        pt = { x: pt.x * spread, y: pt.y * spread, z: pt.z * spread }
        const s = 4 / (4 + pt.z)
        return { x: cx + pt.x * scale * s, y: cy + pt.y * scale * s, z: pt.z, s }
      }

      const verts = CUBE_VERTICES.map(project)
      const inner = extraNodes.map((n) => {
        const target = { x: n.x * 0.38, y: n.y * 0.38, z: n.z * 0.38 }
        return project({
          x: n.x * (1 - assemble) + target.x * assemble,
          y: n.y * (1 - assemble) + target.y * assemble,
          z: n.z * (1 - assemble) + target.z * assemble,
        })
      })
      const all = [...verts, ...inner]

      for (const [a, b] of CUBE_EDGES) {
        const pa = verts[a], pb = verts[b]
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.strokeStyle = `rgba(0, 255, 200, ${0.35 + pulse * 0.25})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          const dx = all[i].x - all[j].x, dy = all[i].y - all[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(all[i].x, all[i].y)
            ctx.lineTo(all[j].x, all[j].y)
            ctx.strokeStyle = `rgba(76, 220, 120, ${(1 - dist / 110) * 0.35})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      for (const p of all) {
        const nodePulse = 0.6 + Math.sin(t * 4 + p.x * 0.03) * 0.4
        const r = (2.5 + p.s * 2.5) * nodePulse
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5)
        g.addColorStop(0, 'rgba(0, 255, 220, 1)')
        g.addColorStop(0.4, 'rgba(76, 220, 100, 0.5)')
        g.addColorStop(1, 'rgba(0, 200, 160, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const p of particles) {
        p.y -= p.speed * 0.004
        if (p.y < 0) {
          p.y = 1
          p.x = Math.random()
        }
        const px = p.x * w
        const py = p.y * h
        const a = 0.3 + Math.sin(t * 5 + p.x * 10) * 0.3
        ctx.fillStyle = `rgba(0, 255, 200, ${a})`
        ctx.beginPath()
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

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
      className="pointer-events-none absolute inset-0 z-0 block h-full w-full"
      aria-hidden
    />
  )
}
