import { motion } from 'framer-motion'

interface HexPortalRingsProps {
  active: boolean
}

export function HexPortalRings({ active }: HexPortalRingsProps) {
  if (!active) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute border border-teal-400/30"
          style={{
            width: 120 + i * 80,
            height: 120 + i * 80,
            clipPath:
              'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            boxShadow: '0 0 30px rgba(0, 255, 221, 0.15), inset 0 0 20px rgba(0, 255, 221, 0.05)',
          }}
          initial={{ scale: 0, opacity: 0, rotate: i * 20 }}
          animate={{
            scale: [0, 1.8 + i * 0.3],
            opacity: [0.8, 0],
            rotate: 60 + i * 30,
          }}
          transition={{
            duration: 2.5,
            delay: i * 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      ))}

      <motion.div
        className="absolute h-4 w-4 rounded-full bg-teal-300"
        style={{ boxShadow: '0 0 40px 15px rgba(0, 255, 221, 0.6)' }}
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.5, 1] }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
    </div>
  )
}
