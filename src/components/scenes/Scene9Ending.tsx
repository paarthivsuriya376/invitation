import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TypewriterText } from '../ui/TypewriterText'
import { GlassButton } from '../ui/GlassButton'
import { ENDING_MESSAGES, PROJECT_URL } from '../../config/constants'

interface Scene9EndingProps {
  onFadeComplete: () => void
}

export function Scene9Ending({ onFadeComplete }: Scene9EndingProps) {
  const [index, setIndex] = useState(0)
  const [showLink, setShowLink] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  const handleComplete = useCallback(() => {
    setTimeout(() => {
      if (index < ENDING_MESSAGES.length - 1) {
        setIndex((i) => i + 1)
      } else {
        setTimeout(() => setShowLink(true), 2000)
      }
    }, 2000)
  }, [index])

  useEffect(() => {
    if (showLink) {
      const t1 = setTimeout(() => setFadeOut(true), 12000)
      const t2 = setTimeout(onFadeComplete, 14000)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
      }
    }
  }, [showLink, onFadeComplete])

  return (
    <motion.div
      className="fixed inset-0 z-10 flex items-center justify-center"
      animate={{ opacity: fadeOut ? 0 : 1 }}
      transition={{ duration: 2 }}
    >
      {!showLink ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="px-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <TypewriterText
              text={ENDING_MESSAGES[index]}
              onComplete={handleComplete}
              className={
                index === ENDING_MESSAGES.length - 1 ? '!text-neon-blue' : ''
              }
            />
          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div
          className="pointer-events-auto px-6 text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassButton href={PROJECT_URL}>Enter Planopolis</GlassButton>
        </motion.div>
      )}
    </motion.div>
  )
}
