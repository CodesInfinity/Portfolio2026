import { useEffect, useState } from 'react'
import type { CaseStudy } from '../data/portfolio'
import { t, type Locale } from '../data/portfolio'

type WorkPreviewProps = {
  item: CaseStudy
  locale: Locale
  playing?: boolean
}

export function WorkPreview({ item, locale, playing = false }: WorkPreviewProps) {
  const frames = item.gallery.length > 0 ? item.gallery : [item.cover]
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!playing || frames.length < 2) {
      setStep(0)
      return
    }
    const id = window.setInterval(() => {
      setStep((current) => (current + 1) % frames.length)
    }, 1400)
    return () => window.clearInterval(id)
  }, [playing, frames.length])

  const src = playing ? frames[step] : item.cover

  return (
    <div className={`preview preview--shot${playing ? ' is-playing' : ''}`}>
      <img src={src} alt={t(item.coverAlt, locale)} width="1440" height="900" />
    </div>
  )
}
