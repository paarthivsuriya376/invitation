import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { CompanyLogo } from '../ui/CompanyLogo'
import { LogoSpotlight } from '../ui/LogoSpotlight'

interface Scene2LogoRevealProps {
  onComplete: () => void
}

export function Scene2LogoReveal({ onComplete }: Scene2LogoRevealProps) {
  const [revealed, setRevealed] = useState(false)
  const [floating, setFloating] = useState(false)

  useEffect(() => {
    const sweep = gsap.timeline()
    sweep
      .fromTo('#logo-sweep-line', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.inOut' })
      .to('#logo-sweep-line', { opacity: 0, duration: 0.4, ease: 'power2.out' })

    const t1 = setTimeout(() => setRevealed(true), 500)
    const t2 = setTimeout(() => setFloating(true), 2800)
    const t3 = setTimeout(onComplete, 4000)

    return () => {
      sweep.kill()
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete])

  return (
    <>
      <LogoSpotlight active={revealed} />

      <motion.div
        className="pointer-events-none fixed inset-0 z-[6]"
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 0.2 : 0.08 }}
        transition={{ duration: 1 }}
        style={{
          background:
            'radial-gradient(ellipse 40% 35% at 50% 50%, rgba(0, 200, 160, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="pointer-events-none fixed inset-0 z-[8] flex items-center justify-center overflow-hidden">
        <div
          id="logo-sweep-line"
          className="h-[2px] w-[80vw] max-w-3xl origin-center"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.2) 20%, rgba(0,229,255,0.9) 50%, rgba(76,175,80,0.8) 80%, transparent 100%)',
            boxShadow: '0 0 40px rgba(0,229,255,0.6), 0 0 80px rgba(0,229,255,0.2)',
          }}
        />
      </div>

      <motion.div
        className="pointer-events-none fixed inset-0 z-10 flex flex-col items-center justify-center px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <CompanyLogo size="lg" assembled={revealed} floating={floating} />
      </motion.div>
    </>
  )
}

export { Scene2LogoReveal as default }
