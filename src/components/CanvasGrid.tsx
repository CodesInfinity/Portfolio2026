import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function CanvasGrid() {
  const reduced = usePrefersReducedMotion()
  const node = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    const onMove = (event: PointerEvent) => {
      const el = node.current
      if (!el) return
      const x = (event.clientX / window.innerWidth - 0.5) * 18
      const y = (event.clientY / window.innerHeight - 0.5) * 18
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  return <div ref={node} className="canvas-grid" aria-hidden="true" />
}
