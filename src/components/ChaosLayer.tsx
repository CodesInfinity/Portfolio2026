import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { usePreferences } from '../context/Preferences'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { AGENTS } from './AgentPresence'

export const CHAOS_EVENT = 'ar:chaos'

const TARGETS = ['name', 'title', 'lead', 'lead2', 'contact', 'work'] as const
const CHAOS_AGENTS = AGENTS.slice(0, 3)

const CHAOS_BITS = [
  { src: '/objects/notion.webp', x: 2, y: 38, w: 86 },
  { src: '/objects/supabase.webp', x: 91, y: 4, w: 78 },
  { src: '/objects/python.webp', x: 2, y: 84, w: 84 },
  { src: '/objects/apple.webp', x: 90, y: 84, w: 88 },
  { src: '/objects/orange.webp', x: 44, y: 3, w: 72 },
] as const

const CHAOS_BITS_MOBILE = [
  { src: '/objects/notion.webp', x: 78, y: 28, w: 48 },
  { src: '/objects/supabase.webp', x: 84, y: 6, w: 46 },
  { src: '/objects/python.webp', x: 2, y: 74, w: 48 },
  { src: '/objects/apple.webp', x: 82, y: 74, w: 50 },
  { src: '/objects/orange.webp', x: 8, y: 2, w: 44 },
] as const

function chaosBits() {
  return window.matchMedia('(max-width: 760px)').matches ? CHAOS_BITS_MOBILE : CHAOS_BITS
}

type ChaosKey = (typeof TARGETS)[number]

export function startChaos() {
  window.dispatchEvent(new Event(CHAOS_EVENT))
}

export function ChaosLayer() {
  const { copy } = usePreferences()
  const reduced = usePrefersReducedMotion()
  const location = useLocation()
  const navigate = useNavigate()
  const [phase, setPhase] = useState<'idle' | 'cooking' | 'done'>('idle')
  const pending = useRef(false)
  const originals = useRef<Partial<Record<ChaosKey, string>>>({})
  const nodes = useRef<Array<HTMLDivElement | null>>([])
  const frames = useRef<Array<HTMLDivElement | null>>([])
  const bits = useRef<Array<HTMLImageElement | null>>([])
  const dialog = useRef<HTMLDivElement>(null)
  const drag = useRef<{ dx: number; dy: number } | null>(null)
  const bitDrag = useRef<{ index: number; dx: number; dy: number } | null>(null)
  const bitOffset = useRef(CHAOS_BITS.map(() => ({ x: 0, y: 0 })))
  const chase = useRef(CHAOS_AGENTS.map((_, index) => ({ x: 80 + index * 90, y: 120 + index * 40 })))
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const onStart = () => {
      if (window.matchMedia('(max-width: 760px), (pointer: coarse)').matches) return
      if (location.pathname !== '/') {
        pending.current = true
        navigate('/')
        return
      }
      setPhase('cooking')
    }
    window.addEventListener(CHAOS_EVENT, onStart)
    return () => window.removeEventListener(CHAOS_EVENT, onStart)
  }, [location.pathname, navigate])

  useEffect(() => {
    if (!pending.current || location.pathname !== '/') return
    pending.current = false
    setPhase('cooking')
  }, [location.pathname])

  useEffect(() => {
    if (phase === 'idle') {
      document.documentElement.classList.remove('is-chaos')
      setSpot(null)
      drag.current = null
      bitDrag.current = null
      bitOffset.current = CHAOS_BITS.map(() => ({ x: 0, y: 0 }))
      return
    }
    document.documentElement.classList.add('is-chaos')
  }, [phase])

  useEffect(() => {
    if (phase !== 'cooking') return
    let cancelled = false
    const timers: number[] = []

    let waits = 0
    const cook = () => {
      if (cancelled) return
      const hero = document.querySelector<HTMLElement>('.page--home .hero')
      if (hero && getComputedStyle(hero).display === 'none' && waits < 24) {
        waits += 1
        timers.push(window.setTimeout(cook, 40))
        return
      }

      const next: Record<ChaosKey, string> = {
        name: copy.chaosName,
        title: copy.chaosTitle,
        lead: copy.chaosLead,
        lead2: copy.chaosLead2,
        contact: copy.chaosContact,
        work: copy.chaosWork,
      }

      TARGETS.forEach((key) => {
        const node = document.querySelector<HTMLElement>(`[data-chaos="${key}"]`)
        if (!node) return
        if (!originals.current[key]) originals.current[key] = node.textContent ?? ''
        if (reduced) node.textContent = next[key]
      })

      if (reduced) {
        setPhase('done')
        return
      }

      TARGETS.forEach((key, index) => {
        const node = document.querySelector<HTMLElement>(`[data-chaos="${key}"]`)
        if (!node) return
        const text = next[key]
        timers.push(
          window.setTimeout(() => {
            if (!cancelled) node.textContent = ''
          }, 720 + index * 380),
        )
        text.split('').forEach((char, charIndex) => {
          timers.push(
            window.setTimeout(() => {
              if (cancelled) return
              node.textContent = `${node.textContent ?? ''}${char}`
            }, 740 + index * 380 + charIndex * 16),
          )
        })
      })
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) setPhase('done')
        }, 4600),
      )
    }

    cook()
    return () => {
      cancelled = true
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [phase, copy, reduced])

  useEffect(() => {
    if (phase === 'idle') return
    bits.current.forEach((node, index) => {
      if (!node) return
      const item = chaosBits()[index]
      const offset = bitOffset.current[index] ?? { x: 0, y: 0 }
      const x = (item.x / 100) * window.innerWidth + offset.x
      const y = (item.y / 100) * window.innerHeight + offset.y
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`
    })
  }, [phase])

  useEffect(() => {
    if (phase === 'idle' || reduced) return
    let frame = 0
    const tick = (time: number) => {
      const targets = TARGETS.map((key) => document.querySelector<HTMLElement>(`[data-chaos="${key}"]`))
      CHAOS_AGENTS.forEach((_, index) => {
        const node = nodes.current[index]
        const pos = chase.current[index]
        if (!node || !pos) return
        const target = targets[index] ?? targets[index + 3]
        let tx = pos.x
        let ty = pos.y
        if (phase === 'cooking' && target) {
          const rect = target.getBoundingClientRect()
          tx = rect.left + rect.width * (0.18 + index * 0.2)
          ty = rect.top - 10
        } else {
          tx = window.innerWidth * (0.16 + index * 0.24) + Math.sin(time / (900 + index * 160) + index) * 46
          ty = window.innerHeight * (0.18 + index * 0.16) + Math.cos(time / (1100 + index * 120) + index) * 32
        }
        pos.x += (tx - pos.x) * 0.1
        pos.y += (ty - pos.y) * 0.1
        node.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      })
      bits.current.forEach((node, index) => {
        if (!node) return
        const item = chaosBits()[index]
        const offset = bitOffset.current[index] ?? { x: 0, y: 0 }
        const dragging = bitDrag.current?.index === index
        const bob = dragging ? 0 : Math.sin(time / 780 + index) * 10
        const tilt = dragging ? 0 : Math.sin(time / 1200 + index) * 6
        const x = (item.x / 100) * window.innerWidth + offset.x
        const y = (item.y / 100) * window.innerHeight + offset.y + bob
        node.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`
      })
      const framed = [
        ...targets.filter((node): node is HTMLElement => Boolean(node)),
        ...bits.current.filter((node): node is HTMLImageElement => Boolean(node)),
      ]
      framed.forEach((object, index) => {
        const box = frames.current[index]
        if (!box) return
        const rect = object.getBoundingClientRect()
        box.style.transform = `translate3d(${rect.left - 8}px, ${rect.top - 8}px, 0)`
        box.style.width = `${rect.width + 16}px`
        box.style.height = `${rect.height + 16}px`
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase, reduced])

  useEffect(() => {
    if (phase === 'idle') return
    const revert = () => {
      TARGETS.forEach((key) => {
        const node = document.querySelector<HTMLElement>(`[data-chaos="${key}"]`)
        const original = originals.current[key]
        if (node && original) node.textContent = original
      })
      originals.current = {}
      setPhase('idle')
    }
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault()
        revert()
      }
      if (event.key === 'Escape') revert()
    }
    window.addEventListener('keydown', onKey)
    const button = document.querySelector('.chaos-dialog__btn')
    button?.addEventListener('click', revert)
    return () => {
      window.removeEventListener('keydown', onKey)
      button?.removeEventListener('click', revert)
    }
  }, [phase])

  if (phase === 'idle') return null

  const frameCount = TARGETS.length + CHAOS_BITS.length

  return (
    <div className="chaos" aria-live="polite">
      {chaosBits().map((item, index) => (
        <img
          key={item.src}
          ref={(node) => {
            bits.current[index] = node
          }}
          className={`chaos-bit${bitDrag.current?.index === index ? ' is-drag' : ''}`}
          src={item.src}
          alt=""
          draggable={false}
          style={{ width: item.w }}
          onPointerDown={(event) => {
            const node = bits.current[index]
            if (!node) return
            const rect = node.getBoundingClientRect()
            bitDrag.current = {
              index,
              dx: event.clientX - rect.left,
              dy: event.clientY - rect.top,
            }
            node.classList.add('is-drag')
            node.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            const active = bitDrag.current
            const node = bits.current[index]
            if (!active || active.index !== index || !node) return
            const nextLeft = event.clientX - active.dx
            const nextTop = event.clientY - active.dy
            const maxX = window.innerWidth - node.offsetWidth - 8
            const maxY = window.innerHeight - node.offsetHeight - 8
            const left = Math.min(maxX, Math.max(8, nextLeft))
            const top = Math.min(maxY, Math.max(8, nextTop))
            bitOffset.current[index] = {
              x: left - (item.x / 100) * window.innerWidth,
              y: top - (item.y / 100) * window.innerHeight,
            }
            node.style.transform = `translate3d(${left}px, ${top}px, 0)`
          }}
          onPointerUp={(event) => {
            const node = bits.current[index]
            if (bitDrag.current?.index === index) bitDrag.current = null
            node?.classList.remove('is-drag')
            if (node?.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId)
          }}
          onPointerCancel={(event) => {
            const node = bits.current[index]
            if (bitDrag.current?.index === index) bitDrag.current = null
            node?.classList.remove('is-drag')
            if (node?.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId)
          }}
        />
      ))}
      {CHAOS_AGENTS.map((agent, index) => (
        <div
          key={agent.id}
          ref={(node) => {
            nodes.current[index] = node
          }}
          className="agent-cursor is-chaos"
          style={{ ['--c' as string]: agent.color }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path
              d="M1.5 1.2 14 6.6l-5.4 1.5-2.2 5.6z"
              fill="var(--c)"
              stroke="#fff"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span>{agent.name}</span>
        </div>
      ))}
      {Array.from({ length: frameCount }, (_, index) => (
        <div
          key={index}
          ref={(node) => {
            frames.current[index] = node
          }}
          className="chaos-sel"
          style={{ ['--c' as string]: CHAOS_AGENTS[index % CHAOS_AGENTS.length].color }}
        >
          <b>{CHAOS_AGENTS[index % CHAOS_AGENTS.length].name}</b>
        </div>
      ))}
      <div
        ref={dialog}
        className={`chaos-dialog${phase === 'cooking' ? ' is-cooking' : ''}${drag.current ? ' is-drag' : ''}`}
        role="alertdialog"
        style={spot ? { left: spot.x, top: spot.y, bottom: 'auto', translate: 'none' } : undefined}
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest('button')) return
          const node = dialog.current
          if (!node) return
          const rect = node.getBoundingClientRect()
          drag.current = { dx: event.clientX - rect.left, dy: event.clientY - rect.top }
          node.setPointerCapture(event.pointerId)
          setSpot({ x: rect.left, y: rect.top })
        }}
        onPointerMove={(event) => {
          const active = drag.current
          const node = dialog.current
          if (!active || !node) return
          const x = Math.min(window.innerWidth - node.offsetWidth - 8, Math.max(8, event.clientX - active.dx))
          const y = Math.min(window.innerHeight - node.offsetHeight - 8, Math.max(8, event.clientY - active.dy))
          setSpot({ x, y })
        }}
        onPointerUp={() => {
          drag.current = null
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
      >
        <p className="chaos-dialog__title">{phase === 'cooking' ? copy.chaosCooking : copy.chaosOffscript}</p>
        {phase === 'done' ? (
          <button className="chaos-dialog__btn" type="button">
            {copy.chaosRevert}
          </button>
        ) : (
          <span className="chaos-dialog__dots" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}
