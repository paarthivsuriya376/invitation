import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TypewriterText } from '../ui/TypewriterText'
import { MESSAGES } from '../../config/constants'

interface Scene3MessagesProps {
  onComplete: () => void
}

export function Scene3Messages({ onComplete }: Scene3MessagesProps) {
  const [index, setIndex] = useState(0)
  const onCompleteRef = useRef(onComplete)
  const advancedRef = useRef(false)
  onCompleteRef.current = onComplete

  const handleComplete = useCallback(() => {
    setTimeout(() => {
      if (index < MESSAGES.length - 1) {
        setIndex((i) => i + 1)
      } else if (!advancedRef.current) {
        advancedRef.current = true
        setTimeout(() => onCompleteRef.current(), 2500)
      }
    }, 2000)
  }, [index])

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center px-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <TypewriterText
            text={MESSAGES[index]}
            onComplete={handleComplete}
            speed={50}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
