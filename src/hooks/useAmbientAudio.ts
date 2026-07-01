import { useCallback, useRef } from 'react'

export function useAmbientAudio() {
  const ctxRef = useRef<AudioContext | null>(null)
  const startedRef = useRef(false)

  const start = useCallback(() => {
    if (startedRef.current) return
    startedRef.current = true

    try {
      const ctx = new AudioContext()
      ctxRef.current = ctx

      const master = ctx.createGain()
      master.gain.value = 0.06
      master.connect(ctx.destination)

      const createDrone = (freq: number, detune: number, vol: number) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const filter = ctx.createBiquadFilter()

        osc.type = 'sine'
        osc.frequency.value = freq
        osc.detune.value = detune

        filter.type = 'lowpass'
        filter.frequency.value = 400
        filter.Q.value = 1

        gain.gain.value = vol

        osc.connect(filter)
        filter.connect(gain)
        gain.connect(master)
        osc.start()

        const lfo = ctx.createOscillator()
        const lfoGain = ctx.createGain()
        lfo.frequency.value = 0.05 + Math.random() * 0.1
        lfoGain.gain.value = vol * 0.3
        lfo.connect(lfoGain)
        lfoGain.connect(gain.gain)
        lfo.start()
      }

      createDrone(55, 0, 0.4)
      createDrone(82.5, 5, 0.25)
      createDrone(110, -3, 0.15)

      const noise = ctx.createBufferSource()
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.02
      }
      noise.buffer = buffer
      noise.loop = true

      const noiseFilter = ctx.createBiquadFilter()
      noiseFilter.type = 'bandpass'
      noiseFilter.frequency.value = 200
      noiseFilter.Q.value = 0.5

      const noiseGain = ctx.createGain()
      noiseGain.gain.value = 0.08

      noise.connect(noiseFilter)
      noiseFilter.connect(noiseGain)
      noiseGain.connect(master)
      noise.start()
    } catch {
      /* Audio unavailable */
    }
  }, [])

  return { start }
}
