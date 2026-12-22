import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type FloatItem = {
  src: string
  x: string
  y: string
  w: string
  depth: number
}

const ITEMS: FloatItem[] = [
  { src: '/objects/keyboard.webp', x: '5.4%', y: '11%', w: '168px', depth: 0.55 },
  { src: '/objects/gemini.webp', x: '70.3%', y: '49.3%', w: '112px', depth: 0.9 },
  { src: '/objects/camera.webp', x: '20.3%', y: '37.6%', w: '142px', depth: 0.62 },
  { src: '/objects/dumbbell.webp', x: '83.7%', y: '69.3%', w: '168px', depth: 0.7 },
  { src: '/objects/grok.webp', x: '8.5%', y: '72%', w: '104px', depth: 0.78 },
  { src: '/objects/laptop.webp', x: '78%', y: '12.3%', w: '158px', depth: 0.6 },
]

export function FloatObjects() {
  const reduced = usePrefersReducedMotion()
  const wraps = useRef<Array<HTMLSpanElement | null>>([])
  const drag = useRef<{ index: number; dx: number; dy: number } | null>(null)
  const target = useRef(ITEMS.map(() => ({ x: 0, y: 0 })))
  const current = useRef(ITEMS.map(() => ({ x: 0, y: 0 })))
  const velocity = useRef(ITEMS.map(() => ({ x: 0, y: 0 })))
  const pointer = useRef({ x: 0, y: 0 })
  const last = useRef({ x: 0, y: 0, t: 0 })

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      }
      const active = drag.current
      if (!active) return
      const next = {
        x: event.clientX - active.dx,
        y: event.clientY - active.dy,
      }
      const now = performance.now()
      const dt = Math.max(16, now - last.current.t)
      velocity.current[active.index] = {
        x: ((next.x - last.current.x) / dt) * 16,
        y: ((next.y - last.current.y) / dt) * 16,
      }
      last.current = { x: next.x, y: next.y, t: now }
      target.current[active.index] = next
    }
    const onUp = () => {
      drag.current = null
      wraps.current.forEach((wrap) => wrap?.classList.remove('is-drag'))
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  useEffect(() => {
    let frame = 0
    const tick = (time: number) => {
      wraps.current.forEach((wrap, index) => {
        if (!wrap) return
        const item = ITEMS[index]
        const dragging = drag.current?.index === index
        if (!dragging) {
          target.current[index].x += velocity.current[index].x
          target.current[index].y += velocity.current[index].y
          velocity.current[index].x *= 0.92
          velocity.current[index].y *= 0.92
        }
        const ease = dragging ? 0.46 : 0.16
        current.current[index].x += (target.current[index].x - current.current[index].x) * ease
        current.current[index].y += (target.current[index].y - current.current[index].y) * ease
        const bob = reduced ? 0 : Math.sin(time / 900 + index) * 8 * item.depth
        const tilt = reduced ? 0 : Math.sin(time / 1400 + index * 0.7) * 3
        const px = reduced ? 0 : pointer.current.x * 18 * item.depth
        const py = reduced ? 0 : pointer.current.y * 14 * item.depth
        const extra = current.current[index]
        wrap.style.transform = `translate3d(${px + extra.x}px, ${bob + py + extra.y}px, 0) rotate(${tilt}deg)`
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced])

  return (
    <div className="hero__objects" aria-hidden="true">
      {ITEMS.map((item, index) => (
        <span
          key={item.src}
          ref={(node) => {
            wraps.current[index] = node
          }}
          className="float-wrap"
          style={{ ['--x' as string]: item.x, ['--y' as string]: item.y, ['--w' as string]: item.w }}
        >
          <img
            className="float-obj"
            src={item.src}
            alt=""
            draggable={false}
            onPointerDown={(event) => {
              drag.current = {
                index,
                dx: event.clientX - target.current[index].x,
                dy: event.clientY - target.current[index].y,
              }
              last.current = {
                x: target.current[index].x,
                y: target.current[index].y,
                t: performance.now(),
              }
              velocity.current[index] = { x: 0, y: 0 }
              wraps.current[index]?.classList.add('is-drag')
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
          />
          <i className="float-frame">
            <b />
            <b />
            <b />
            <b />
          </i>
        </span>
      ))}
    </div>
  )
}
