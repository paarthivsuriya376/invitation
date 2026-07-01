import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TypewriterTextProps {
  text: string
  onComplete?: () => void
  className?: string
  speed?: number
}

export function TypewriterText({
  text,
  onComplete,
  className = '',
  speed = 40,
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
        setDone(true)
        onComplete?.()
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, onComplete])

  return (
    <AnimatePresence>
      <motion.p
        key={text}
        initial={{ opacity: 0, scale: 0.95, z: -50 }}
        animate={{ opacity: 1, scale: 1, z: 0 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`font-display text-2xl font-light tracking-wide text-white md:text-4xl lg:text-5xl ${className}`}
        style={{
          textShadow:
            '0 0 20px rgba(0, 229, 255, 0.6), 0 0 60px rgba(0, 229, 255, 0.2)',
          perspective: '1000px',
        }}
      >
        {displayed}
        {!done && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.6 }}
            className="ml-1 text-neon-blue"
          >
            |
          </motion.span>
        )}
      </motion.p>
    </AnimatePresence>
  )
}
