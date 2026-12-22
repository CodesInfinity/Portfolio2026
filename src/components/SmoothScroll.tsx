import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function SmoothScroll() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return

    let current = window.scrollY
    let target = window.scrollY
    let frame = 0
    let running = false

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

    const tick = () => {
      current += (target - current) * 0.12
      if (Math.abs(target - current) < 0.35) {
        current = target
        running = false
        window.scrollTo(0, current)
        return
      }
      window.scrollTo(0, current)
      frame = requestAnimationFrame(tick)
    }

    const onWheel = (event: WheelEvent) => {
      if (document.documentElement.classList.contains('home-locked')) return
      if (event.ctrlKey) return
      event.preventDefault()
      target = Math.min(maxScroll(), Math.max(0, target + event.deltaY))
      if (!running) {
        running = true
        current = window.scrollY
        frame = requestAnimationFrame(tick)
      }
    }

    const onScroll = () => {
      if (running) return
      current = window.scrollY
      target = window.scrollY
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  return null
}
