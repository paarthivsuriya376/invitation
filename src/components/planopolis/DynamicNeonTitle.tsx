import { motion } from 'framer-motion'

const LETTERS = 'PLANOPOLIS'.split('')

interface DynamicNeonTitleProps {
  visible: boolean
  compact?: boolean
}

export function DynamicNeonTitle({ visible, compact = false }: DynamicNeonTitleProps) {
  if (!visible) return null

  return (
    <div className="relative w-full text-center">
      <motion.div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={{ opacity: [0.25, 0.55, 0.25], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: compact ? '110%' : '130%',
          height: compact ? '100%' : '120%',
          background:
            'radial-gradient(ellipse, rgba(0,255,200,0.18) 0%, rgba(76,200,100,0.06) 50%, transparent 70%)',
          filter: 'blur(18px)',
        }}
      />

      <h1
        className={`font-display relative mx-auto inline-flex font-bold text-white ${
          compact
            ? 'text-[1.65rem] tracking-[0.14em] whitespace-nowrap sm:text-4xl sm:tracking-[0.12em]'
            : 'flex-wrap justify-center gap-x-[0.05em] text-5xl tracking-[0.12em] sm:text-6xl md:text-7xl lg:text-8xl'
        }`}
        aria-label="Planopolis"
      >
        {LETTERS.map((letter, i) => (
          <motion.span
            key={`${letter}-${i}`}
            className="inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              textShadow:
                '0 0 16px rgba(0,255,200,0.95), 0 0 36px rgba(76,200,100,0.65), 0 2px 4px rgba(0,0,0,0.5)',
            }}
          >
            {letter}
          </motion.span>
        ))}
      </h1>

      <motion.div
        className="mx-auto mt-4 h-[2px]"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: compact ? 'min(280px, 85%)' : 'min(340px, 72vw)', opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
        style={{
          background:
            'linear-gradient(90deg, transparent, #00ffc8, #4caf50, #00ffc8, transparent)',
          boxShadow: '0 0 16px rgba(0, 255, 200, 0.85)',
        }}
      />
    </div>
  )
}
