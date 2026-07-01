import { motion } from 'framer-motion'

interface LogoSpotlightProps {
  active?: boolean
}

/** Dims particles & glow behind the logo so it stays readable */
export function LogoSpotlight({ active = true }: LogoSpotlightProps) {
  if (!active) return null

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[5]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
      style={{
        background: `
          radial-gradient(ellipse 55% 50% at 50% 48%, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.65) 35%, rgba(0, 0, 0, 0.2) 55%, transparent 72%),
          radial-gradient(ellipse 30% 25% at 50% 48%, rgba(0, 229, 255, 0.06) 0%, transparent 100%)
        `,
      }}
    />
  )
}
