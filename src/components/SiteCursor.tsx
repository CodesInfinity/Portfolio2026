import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function SiteCursor() {
  const reduced = usePrefersReducedMotion()
  const node = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches || reduced) return

    document.documentElement.classList.add('has-cursor')
    const el = node.current
    if (!el) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    let frame = 0
    let down = false

    const onMove = (event: PointerEvent) => {
      tx = event.clientX
      ty = event.clientY
    }
    const onDown = () => {
      down = true
      el.classList.add('is-down')
    }
    const onUp = () => {
      down = false
      el.classList.remove('is-down')
    }
    const tick = () => {
      x += (tx - x) * 0.38
      y += (ty - y) * 0.38
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${down ? 0.86 : 1})`
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    frame = requestAnimationFrame(tick)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  return (
    <div ref={node} className="site-cursor" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 16 16">
        <path
          d="M1.5 1.2 14 6.6l-5.4 1.5-2.2 5.6z"
          fill="#3d8be8"
          stroke="#fff"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
