import { motion } from 'framer-motion'

interface IrisRevealProps {
  open: boolean
}

export function IrisReveal({ open }: IrisRevealProps) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-[2]"
      initial={{ clipPath: 'circle(0% at 50% 50%)' }}
      animate={{
        clipPath: open ? 'circle(150% at 50% 50%)' : 'circle(0% at 50% 50%)',
      }}
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background:
          'radial-gradient(circle at 50% 50%, rgba(0, 255, 221, 0.08) 0%, transparent 60%)',
      }}
    />
  )
}
