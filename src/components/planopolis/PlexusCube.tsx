import { useEffect, useRef } from 'react'

interface Point3D {
  x: number
  y: number
  z: number
}

const CUBE_VERTICES: Point3D[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
]

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
]

interface PlexusCubeProps {
  assemble?: number
  intensity?: number
}

function rotateX(p: Point3D, a: number): Point3D {
  const cos = Math.cos(a)
  const sin = Math.sin(a)
  return { x: p.x, y: p.y * cos - p.z * sin, z: p.y * sin + p.z * cos }
}

function rotateY(p: Point3D, a: number): Point3D {
  const cos = Math.cos(a)
  const sin = Math.sin(a)
  return { x: p.x * cos + p.z * sin, y: p.y, z: -p.x * sin + p.z * cos }
}

function rotateZ(p: Point3D, a: number): Point3D {
  const cos = Math.cos(a)
  const sin = Math.sin(a)
  return { x: p.x * cos - p.y * sin, y: p.x * sin + p.y * cos, z: p.z }
}

export function PlexusCube({ assemble = 1, intensity = 1 }: PlexusCubeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const assembleRef = useRef(assemble)
  const intensityRef = useRef(intensity)

  useEffect(() => {
    assembleRef.current = assemble
  }, [assemble])

  useEffect(() => {
    intensityRef.current = intensity
  }, [intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let t = 0

    const extraNodes: Point3D[] = Array.from({ length: 24 }, () => ({
      x: (Math.random() - 0.5) * 3,
      y: (Math.random() - 0.5) * 3,
      z: (Math.random() - 0.5) * 3,
    }))

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      const cx = w / 2
      const cy = h / 2
      const conv = assembleRef.current
      const inten = intensityRef.current

      ctx.clearRect(0, 0, w, h)
      t += 0.016

      const scale = Math.min(w, h) * 0.14 * (0.3 + conv * 0.7)
      const rx = t * 0.5
      const ry = t * 0.7
      const rz = t * 0.25

      const project = (p: Point3D) => {
        let pt = rotateX(p, rx)
        pt = rotateY(pt, ry)
        pt = rotateZ(pt, rz)
        const spread = 1 + (1 - conv) * 4
        pt = { x: pt.x * spread, y: pt.y * spread, z: pt.z * spread }
        const fov = 4
        const s = fov / (fov + pt.z)
        return { x: cx + pt.x * scale * s, y: cy + pt.y * scale * s, z: pt.z, s }
      }

      const verts = CUBE_VERTICES.map(project)
      const innerNodes = extraNodes.map((n) => {
        const target = { x: n.x * 0.4, y: n.y * 0.4, z: n.z * 0.4 }
        const p = {
          x: n.x * (1 - conv) + target.x * conv,
          y: n.y * (1 - conv) + target.y * conv,
          z: n.z * (1 - conv) + target.z * conv,
        }
        return project(p)
      })

      const allPoints = [...verts, ...innerNodes]

      for (let i = 0; i < CUBE_EDGES.length; i++) {
        const [a, b] = CUBE_EDGES[i]
        const pa = verts[a]
        const pb = verts[b]
        const depth = (pa.z + pb.z) / 2
        const alpha = (0.15 + (1 - conv) * 0.1 + (depth + 2) * 0.08) * inten

        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.strokeStyle = `rgba(0, 255, 200, ${Math.min(0.7, alpha)})`
        ctx.lineWidth = 1 + conv * 0.5
        ctx.stroke()
      }

      for (let i = 0; i < allPoints.length; i++) {
        for (let j = i + 1; j < allPoints.length; j++) {
          const dx = allPoints[i].x - allPoints[j].x
          const dy = allPoints[i].y - allPoints[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 90 + conv * 40) {
            const alpha = (1 - dist / (90 + conv * 40)) * 0.2 * inten * conv
            ctx.beginPath()
            ctx.moveTo(allPoints[i].x, allPoints[i].y)
            ctx.lineTo(allPoints[j].x, allPoints[j].y)
            ctx.strokeStyle = `rgba(76, 220, 120, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      for (const p of allPoints) {
        const pulse = 0.7 + Math.sin(t * 3 + p.x * 0.01) * 0.3
        const r = (2.5 + p.s * 2) * pulse * (0.5 + conv * 0.5)
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3)
        g.addColorStop(0, `rgba(0, 255, 220, ${0.9 * inten})`)
        g.addColorStop(0.5, `rgba(76, 220, 100, ${0.4 * inten})`)
        g.addColorStop(1, 'rgba(0, 200, 160, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, r * 2.5, 0, Math.PI * 2)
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
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
      aria-hidden
    />
  )
}
