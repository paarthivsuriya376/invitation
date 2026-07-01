import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { PlanopolisPlexusBg } from '../planopolis/PlanopolisPlexusBg'
import { DynamicNeonTitle } from '../planopolis/DynamicNeonTitle'
import { CompanyLogo } from '../ui/CompanyLogo'
import { TypewriterText } from '../ui/TypewriterText'

interface PlanopolisIntroProps {
  onComplete: () => void
}

const dataStreams = [
  { top: '8%', left: '20%', width: 360, delay: 0 },
  { top: '13%', left: '38%', width: 440, delay: 0.7 },
  { top: '18%', left: '58%', width: 320, delay: 1.4 },
] as const

export function PlanopolisIntro({ onComplete }: PlanopolisIntroProps) {
  const onCompleteRef = useRef(onComplete)
  const finishedRef = useRef(false)
  onCompleteRef.current = onComplete

  const [showCard, setShowCard] = useState(false)
  const [showLogo, setShowLogo] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showSubtitles, setShowSubtitles] = useState(false)
  const [showSubtitle2, setShowSubtitle2] = useState(false)

  useEffect(() => {
    const tCard = setTimeout(() => setShowCard(true), 200)
    const tLogo = setTimeout(() => setShowLogo(true), 500)
    const tTitle = setTimeout(() => setShowTitle(true), 1400)
    const tSubtitle = setTimeout(() => setShowSubtitles(true), 7000)
    const tSubtitle2 = setTimeout(() => setShowSubtitle2(true), 9000)
    const tDone = setTimeout(() => {
      if (!finishedRef.current) {
        finishedRef.current = true
        onCompleteRef.current()
      }
    }, 12000)

    return () => {
      clearTimeout(tCard)
      clearTimeout(tLogo)
      clearTimeout(tTitle)
      clearTimeout(tSubtitle)
      clearTimeout(tSubtitle2)
      clearTimeout(tDone)
    }
  }, [])

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 99999 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      role="presentation"
    >
      <PlanopolisPlexusBg />

      <div className="absolute inset-x-0 top-0 z-[3] h-[30%] overflow-hidden">
        {dataStreams.map((stream) => (
          <motion.div
            key={`${stream.left}-${stream.top}`}
            className="absolute h-[2px] origin-left rounded-full"
            style={{
              top: stream.top,
              left: stream.left,
              width: stream.width,
              background:
                'linear-gradient(90deg, transparent, rgba(0,255,200,0.1), rgba(0,229,255,0.75), rgba(76,255,150,0.55), transparent)',
              boxShadow: '0 0 18px rgba(0, 255, 200, 0.45)',
            }}
            initial={{ opacity: 0, scaleX: 0, x: -80 }}
            animate={{ opacity: [0, 0.75, 0], scaleX: [0, 1, 0.25], x: [-80, 60, 180] }}
            transition={{
              duration: 4.2,
              delay: stream.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        <motion.div
          className="absolute top-[9%] left-1/2 h-24 w-24 -translate-x-1/2 rounded-full border border-teal-300/25"
          animate={{ opacity: [0.2, 0.65, 0.2], scale: [0.85, 1.18, 0.85] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ boxShadow: '0 0 40px rgba(0, 255, 200, 0.18)' }}
        />
      </div>

      <div className="absolute inset-0 z-[5] flex items-center justify-center px-4 py-8">
        <motion.div
          className="relative w-full max-w-xl rounded-2xl px-6 py-8 text-center sm:max-w-2xl sm:px-10 sm:py-10"
          initial={{ opacity: 0, scale: 0.9, y: 36 }}
          animate={
            showCard
              ? { opacity: 1, scale: 1, y: [0, -6, 0] }
              : { opacity: 0, scale: 0.9, y: 36 }
          }
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              'linear-gradient(165deg, rgba(8, 42, 38, 0.94) 0%, rgba(4, 24, 20, 0.97) 100%)',
            border: '1px solid rgba(0, 255, 200, 0.2)',
            boxShadow:
              '0 0 60px rgba(0, 200, 160, 0.2), 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            animate={{ opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ boxShadow: 'inset 0 0 50px rgba(0, 255, 200, 0.07)' }}
          />

          {/* NODEDATAA logo — login card header */}
          <div className="relative mb-5 flex justify-center overflow-visible">
            <CompanyLogo size="md" assembled={showLogo} />
          </div>

          <div className="relative border-t border-teal-500/20 pt-5">
            {!showTitle ? (
              <motion.div>
                <motion.p
                  className="font-display text-lg tracking-[0.15em] text-white/90 uppercase sm:text-xl"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                >
                  Planopolis
                </motion.p>
                <motion.p
                  className="mt-2 font-body text-sm text-teal-300/70"
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                >
                  Initializing platform...
                </motion.p>
                <motion.div className="mx-auto mt-5 h-1 w-36 overflow-hidden rounded-full bg-teal-950/70">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-400"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ width: '50%' }}
                  />
                </motion.div>
              </motion.div>
            ) : (
              <DynamicNeonTitle visible compact />
            )}
          </div>

          <motion.p
            className="relative mt-5 font-body text-[11px] text-teal-200/75 sm:text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: showTitle ? 0.85 : 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            style={{ textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}
          >
            © Nodedataa Technologies. All rights reserved.
          </motion.p>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-[6%] z-[5] flex flex-col items-center gap-3 px-6 text-center">
        {showSubtitles && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <TypewriterText
              text="Transforming Enterprise Planning"
              className="!text-base !text-emerald-100 md:!text-xl"
              speed={28}
            />
          </motion.div>
        )}
        {showSubtitles && showSubtitle2 && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <TypewriterText
              text="Our New Internal Platform"
              className="!text-sm !text-teal-200/80 md:!text-lg"
              speed={28}
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
