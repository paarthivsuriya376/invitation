import { COMPANY } from '../config/constants'

const processedCache = new Map<string, string>()
const OUTPUT_SCALE = 2

function isBackgroundPixel(
  r: number,
  g: number,
  b: number,
  a: number,
  yFrac: number,
): boolean {
  if (a < 10) return true
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const chroma = max - min
  const lum = 0.299 * r + 0.587 * g + 0.114 * b

  if (lum < 32 && chroma < 28) return true

  // White/light backdrop only above the tagline band (white text lives below ~52% height).
  if (yFrac < 0.52) {
    if (r > 240 && g > 240 && b > 240) return true
    if (max > 195 && chroma < 30) return true
  }

  return false
}

function isWhiteTextPixel(r: number, g: number, b: number, yFrac: number): boolean {
  if (yFrac < 0.52) return false
  if (isBrandColoredPixel(r, g, b)) return false
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  return lum > 130 && max - min < 55
}

function boostWhiteTextPixel(a: number): [number, number, number, number] {
  return [255, 255, 255, Math.min(255, Math.max(a, 235))]
}

function isBrandColoredPixel(r: number, g: number, b: number): boolean {
  return (g > 80 && b > 60 && g >= r - 20) || (g > 110 && r < 175)
}

function boostBrandPixel(r: number, g: number, b: number, a: number): [number, number, number, number] {
  const lift = 1.15
  return [
    Math.min(255, r * lift + 8),
    Math.min(255, g * lift + 10),
    Math.min(255, b * lift + 8),
    a,
  ]
}

/**
 * Prepare logo for dark backgrounds: remove white or black backdrop, boost brand colors.
 */
export function processLogoForDarkBg(src: string): Promise<string> {
  const cacheKey = `${src}|dark-v2`
  const cached = processedCache.get(cacheKey)
  if (cached) return Promise.resolve(cached)

  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width * OUTPUT_SCALE
      canvas.height = img.height * OUTPUT_SCALE
      const ctx = canvas.getContext('2d', { alpha: true })
      if (!ctx) {
        reject(new Error('Canvas unavailable'))
        return
      }

      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        const a = data[i + 3]
        const yFrac = Math.floor(i / 4 / canvas.width) / canvas.height

        if (isBackgroundPixel(r, g, b, a, yFrac)) {
          data[i + 3] = 0
          continue
        }

        if (isWhiteTextPixel(r, g, b, yFrac)) {
          const [wr, wg, wb, wa] = boostWhiteTextPixel(a)
          data[i] = wr
          data[i + 1] = wg
          data[i + 2] = wb
          data[i + 3] = wa
          continue
        }

        if (isBrandColoredPixel(r, g, b)) {
          const [nr, ng, nb, na] = boostBrandPixel(r, g, b, a)
          data[i] = nr
          data[i + 1] = ng
          data[i + 2] = nb
          data[i + 3] = na
        }
      }

      ctx.putImageData(imageData, 0, 0)

      const result = canvas.toDataURL('image/png')
      processedCache.set(cacheKey, result)
      resolve(result)
    }
    img.onerror = reject
    img.src = src
  })
}

export function processCompanyLogo(): Promise<string> {
  return processLogoForDarkBg(COMPANY.logoUrl)
}

export function preloadCompanyLogo(): Promise<string> {
  return processCompanyLogo()
}
