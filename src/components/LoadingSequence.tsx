import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { preloadCompanyLogo } from '../utils/logoImage'

interface LoadingSequenceProps {
  onComplete: () => void
}

export function LoadingSequence({ onComplete }: LoadingSequenceProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    preloadCompanyLogo()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 400)
          return 100
        }
        return p + 2
      })
    }, 30)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 font-display text-xs tracking-[0.5em] text-neon-blue/60 uppercase"
        >
          Initializing Experience
        </motion.div>

        <div className="relative h-[2px] w-64 overflow-hidden rounded-full bg-white/5">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-blue via-[#4CAF50] to-soft-purple"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        <motion.p
          className="mt-4 font-display text-[10px] tracking-widest text-white/30"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {progress}%
        </motion.p>
      </motion.div>
    </AnimatePresence>
  )
}
