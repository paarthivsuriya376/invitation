import { motion } from 'framer-motion'

interface TealPulseRingsProps {
  active: boolean
}

export function TealPulseRings({ active }: TealPulseRingsProps) {
  if (!active) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-hidden">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            border: '1px solid',
            borderColor: i % 2 === 0 ? 'rgba(0, 255, 200, 0.35)' : 'rgba(76, 200, 100, 0.3)',
            boxShadow: '0 0 30px rgba(0, 220, 180, 0.15), inset 0 0 20px rgba(76, 175, 80, 0.05)',
          }}
          initial={{ width: 40, height: 40, opacity: 0.7 }}
          animate={{ width: '140vmax', height: '140vmax', opacity: 0 }}
          transition={{
            duration: 3.2,
            delay: i * 0.75,
            repeat: Infinity,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      ))}

      <motion.div
        className="absolute h-3 w-3 rounded-full"
        style={{
          background: 'radial-gradient(circle, #00ffcc 0%, #4caf50 60%, transparent 100%)',
          boxShadow: '0 0 40px 12px rgba(0, 255, 200, 0.5)',
        }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
