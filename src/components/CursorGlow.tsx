import { motion } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

export function CursorGlow() {
  const { x, y } = useMousePosition()

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[9999] hidden md:block"
        animate={{ x: x - 20, y: y - 20 }}
        transition={{ type: 'spring', damping: 30, stiffness: 400, mass: 0.5 }}
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1px solid rgba(0, 229, 255, 0.5)',
          boxShadow: '0 0 20px rgba(0, 229, 255, 0.3), inset 0 0 10px rgba(0, 229, 255, 0.1)',
        }}
      />
      <motion.div
        className="pointer-events-none fixed z-[9998] hidden md:block"
        animate={{ x: x - 150, y: y - 150 }}
        transition={{ type: 'spring', damping: 40, stiffness: 200, mass: 1 }}
        style={{
          width: 300,
          height: 300,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
        }}
      />
    </>
  )
}
