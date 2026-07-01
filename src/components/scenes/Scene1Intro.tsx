import { useEffect } from 'react'
import { motion } from 'framer-motion'

interface Scene1IntroProps {
  onComplete: () => void
}

export function Scene1Intro({ onComplete }: Scene1IntroProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="absolute h-32 w-32 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
