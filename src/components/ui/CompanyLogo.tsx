import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { COMPANY } from '../../config/constants'
import { processCompanyLogo } from '../../utils/logoImage'

interface CompanyLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  visible?: boolean
  assembled?: boolean
  floating?: boolean
  className?: string
}

const IMG_WIDTH = {
  sm: 300,
  md: 420,
  lg: 540,
  xl: 620,
}

export function CompanyLogo({
  size = 'lg',
  visible = true,
  assembled = false,
  floating = false,
  className = '',
}: CompanyLogoProps) {
  const [logoSrc, setLogoSrc] = useState<string | null>(null)

  useEffect(() => {
    processCompanyLogo().then(setLogoSrc)
  }, [])

  if (!visible || !logoSrc) return null

  const width = IMG_WIDTH[size]

  return (
    <motion.div
      className={`relative z-20 flex flex-col items-center ${className}`}
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{
        opacity: assembled ? 1 : 0,
        scale: assembled ? 1 : 0.96,
        y: floating ? -20 : assembled ? 0 : 12,
      }}
      transition={{ duration: floating ? 1.2 : 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {assembled && (
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: width * 1.3,
            height: width * 0.4,
            background:
              'radial-gradient(ellipse at center, rgba(0, 200, 160, 0.22) 0%, transparent 70%)',
          }}
        />
      )}

      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: assembled ? 1 : 0, y: assembled ? 0 : 8 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={logoSrc}
          alt={COMPANY.name}
          className="block h-auto max-w-full select-none object-contain"
          style={{
            width,
            imageRendering: 'auto',
          }}
          draggable={false}
        />
      </motion.div>
    </motion.div>
  )
}
