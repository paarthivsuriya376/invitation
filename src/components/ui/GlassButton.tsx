import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useMagneticEffect } from '../../hooks/useMagneticEffect'

interface GlassButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export function GlassButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
}: GlassButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagneticEffect(0.25)
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([])

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      const id = Date.now()
      setRipples((prev) => [
        ...prev,
        { x: e.clientX - rect.left, y: e.clientY - rect.top, id },
      ])
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600)
      onClick?.()
    },
    [onClick],
  )

  const baseClasses = `
    relative overflow-hidden rounded-2xl px-8 py-4
    font-display text-sm font-semibold tracking-widest uppercase
    transition-all duration-500 ease-out
    glass-panel sweep-shine animate-float
    ${variant === 'primary'
      ? 'neon-border text-neon-blue hover:shadow-[0_0_40px_rgba(0,229,255,0.4)]'
      : 'border border-soft-purple/30 text-soft-purple hover:shadow-[0_0_30px_rgba(124,77,255,0.3)]'
    }
    ${className}
  `

  const content = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-neon-blue/30"
          style={{
            left: r.x,
            top: r.y,
            width: 10,
            height: 10,
            transform: 'translate(-50%, -50%)',
            animation: 'ripple 0.6s ease-out forwards',
          }}
        />
      ))}
      <span className="relative z-10">{children}</span>
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-block ${baseClasses}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      onClick={handleClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={baseClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  )
}
