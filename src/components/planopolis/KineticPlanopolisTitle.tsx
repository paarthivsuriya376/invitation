import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const LETTERS = 'PLANOPOLIS'.split('')

interface KineticPlanopolisTitleProps {
  play: boolean
  onComplete?: () => void
}

export function KineticPlanopolisTitle({ play, onComplete }: KineticPlanopolisTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const playedRef = useRef(false)

  useEffect(() => {
    if (!play || !containerRef.current || playedRef.current) return
    playedRef.current = true

    const letters = containerRef.current.querySelectorAll('.kinetic-letter')
    const glow = containerRef.current.querySelector('.title-glow')

    const tl = gsap.timeline({ onComplete })

    tl.fromTo(
      letters,
      { y: 80, opacity: 0, rotateX: -90, scale: 0.5 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'back.out(2)',
      },
    )

    if (glow) {
      tl.fromTo(
        glow,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.4',
      )
      tl.to(glow, {
        scale: 1.15,
        opacity: 0.7,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }

    return () => {
      tl.kill()
    }
  }, [play, onComplete])

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center px-4"
      style={{ perspective: '800px' }}
    >
      <div
        className="title-glow pointer-events-none absolute inset-0 -z-10 scale-75 opacity-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 255, 221, 0.35) 0%, rgba(76, 175, 80, 0.1) 45%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <h1 className="font-display flex text-4xl font-bold tracking-[0.08em] sm:text-6xl md:text-7xl lg:text-8xl">
        {LETTERS.map((letter, i) => (
          <span
            key={`${letter}-${i}`}
            className="kinetic-letter inline-block text-[#00FFDD] opacity-0"
            style={{
              transformStyle: 'preserve-3d',
              textShadow:
                '0 0 20px rgba(0, 255, 221, 0.9), 0 0 50px rgba(76, 175, 80, 0.5), 0 2px 0 rgba(255, 255, 255, 0.3)',
            }}
          >
            {letter}
          </span>
        ))}
      </h1>
    </div>
  )
}
