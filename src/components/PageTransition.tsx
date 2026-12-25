import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { usePreferences } from '../context/Preferences'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { isCanvasEmbed } from '../lib/embed'
import { AGENTS } from './AgentPresence'

export const CANVAS_MS = 2480
const FADE_OUT_MS = 380
const FADE_IN_MS = 460

type Board = {
  id: string
  src: string
  label: string
}

type Cam = { x: number; y: number; s: number }
type Fade = 'off' | 'out' | 'hold' | 'in'

function routeIndex(pathname: string) {
  if (pathname.startsWith('/about')) return 2
  if (pathname.startsWith('/work')) return 1
  return 0
}

function isCasePath(pathname: string) {
  return pathname.startsWith('/work/') && pathname !== '/work/'
}

function wantsScreenFade(from: string, to: string) {
  return isCasePath(from) || isCasePath(to)
}

function prefersSimpleMotion() {
  return window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
}

function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t
}

export function PageTransition() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { copy } = usePreferences()
  const reduced = usePrefersReducedMotion()
  const embed = isCanvasEmbed()
  const [warm, setWarm] = useState(false)
  const [boards, setBoards] = useState<Board[]>([])
  const [active, setActive] = useState(false)
  const [fade, setFade] = useState<Fade>('off')
  const world = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const prevPath = useRef(pathname)
  const frame = useRef(0)
  const selected = useRef(0)
  const hideTimer = useRef(0)
  const fadeTimer = useRef(0)
  const fadeNav = useRef(false)
  const canvasCursors = useRef<Array<HTMLDivElement | null>>([])
  const canvasPos = useRef(AGENTS.slice(0, 3).map((_, index) => ({ x: 180 + index * 80, y: 220 + index * 40 })))

  const routeBoards = (): Board[] => [
    { id: 'home', src: '/?canvas=1', label: copy.navHome },
    { id: 'work', src: '/work?canvas=1', label: copy.navWork },
    { id: 'about', src: '/about?canvas=1', label: copy.navAbout },
  ]

  useEffect(() => {
    if (embed || reduced) return
    const id = window.setTimeout(() => setWarm(true), 700)
    return () => window.clearTimeout(id)
  }, [embed, reduced])

  useEffect(() => {
    if (embed || reduced) return

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as HTMLElement | null)?.closest('a')
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return
      const href = link.getAttribute('href')
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return
      const url = new URL(link.href, window.location.origin)
      if (url.origin !== window.location.origin) return
      if (url.pathname === pathname && url.search === window.location.search) return
      if (prefersSimpleMotion()) return
      if (!wantsScreenFade(pathname, url.pathname)) return
      event.preventDefault()
      event.stopPropagation()
      startFade(`${url.pathname}${url.search}${url.hash}`)
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !isCasePath(pathname) || fadeNav.current) return
      if (prefersSimpleMotion()) return
      event.preventDefault()
      event.stopImmediatePropagation()
      startFade('/work')
    }

    const startFade = (to: string) => {
      window.clearTimeout(fadeTimer.current)
      fadeNav.current = true
      setFade('out')
      document.documentElement.classList.add('is-screen-fade')
      fadeTimer.current = window.setTimeout(() => {
        setFade('hold')
        navigate(to)
      }, FADE_OUT_MS)
    }

    document.addEventListener('click', onClick, true)
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [embed, reduced, navigate, pathname])

  useEffect(() => {
    if (embed || reduced) return

    const markSelected = (index: number) => {
      selected.current = index
      world.current?.querySelectorAll('.canvas-cam__board').forEach((node, i) => {
        node.classList.toggle('is-selected', i === index)
      })
    }

    const play = (nextBoards: Board[], from: number, to: number) => {
      cancelAnimationFrame(frame.current)
      window.clearTimeout(hideTimer.current)
      setBoards(nextBoards)
      setActive(true)
      document.documentElement.classList.add('is-canvas-cam')

      const start = performance.now()
      const tick = (now: number) => {
        const node = world.current
        if (!node) {
          frame.current = requestAnimationFrame(tick)
          return
        }
        const t = Math.min(1, (now - start) / CANVAS_MS)
        const board = node.querySelector<HTMLElement>('.canvas-cam__board')
        const boardW = board?.offsetWidth ?? 420
        const boardH = board?.offsetHeight ?? 262
        const gap = 64
        const viewW = window.innerWidth
        const viewH = window.innerHeight
        const count = nextBoards.length
        const trackW = count * boardW + (count - 1) * gap
        const fit = Math.min((viewW - 80) / trackW, (viewH - 140) / boardH, 1)
        const fill = Math.min((viewW * 0.98) / boardW, (viewH * 0.92) / boardH)

        const camFor = (index: number, scale: number): Cam => {
          const cx = index * (boardW + gap) + boardW / 2 - trackW / 2
          return { x: -cx * scale, y: 0, s: scale }
        }

        let cam: Cam
        if (t < 0.36) {
          const k = ease(t / 0.36)
          const a = camFor(from, fill)
          const b = camFor(from, fit)
          cam = { x: mix(a.x, b.x, k), y: 0, s: mix(a.s, b.s, k) }
          markSelected(from)
        } else if (t < 0.7) {
          const k = ease((t - 0.36) / 0.34)
          const a = camFor(from, fit)
          const b = camFor(to, fit)
          cam = { x: mix(a.x, b.x, k), y: 0, s: fit }
          markSelected(k > 0.42 ? to : from)
        } else {
          const k = ease((t - 0.7) / 0.3)
          const a = camFor(to, fit)
          const b = camFor(to, fill)
          cam = { x: mix(a.x, b.x, k), y: 0, s: mix(a.s, b.s, k) }
          markSelected(to)
        }

        node.style.transform = `translate3d(calc(-50% + ${cam.x}px), calc(-50% + ${cam.y}px), 0) scale(${cam.s})`

        const selectedBoard = node.querySelector<HTMLElement>('.canvas-cam__board.is-selected')
        const boardRect = selectedBoard?.getBoundingClientRect()
        AGENTS.slice(0, 3).forEach((_, index) => {
          const cursor = canvasCursors.current[index]
          const pos = canvasPos.current[index]
          if (!cursor || !pos || !boardRect) return
          const anchors = [
            { x: boardRect.left - 8, y: boardRect.bottom + 10 },
            { x: boardRect.right - 18, y: boardRect.bottom + 28 },
            { x: boardRect.right + 16, y: boardRect.top + boardRect.height * 0.42 },
          ]
          const dest = anchors[index] ?? anchors[0]
          pos.x += (dest.x - pos.x) * 0.14
          pos.y += (dest.y - pos.y) * 0.14
          cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
          cursor.style.opacity = t > 0.18 && t < 0.96 ? '1' : '0'
        })

        if (t < 1) {
          frame.current = requestAnimationFrame(tick)
          return
        }
        document.documentElement.classList.remove('is-canvas-cam')
        hideTimer.current = window.setTimeout(() => setActive(false), 420)
      }
      frame.current = requestAnimationFrame(tick)
    }

    const playFadeIn = () => {
      window.clearTimeout(fadeTimer.current)
      setFade('hold')
      document.documentElement.classList.add('is-screen-fade')
      fadeTimer.current = window.setTimeout(() => {
        setFade('in')
        fadeTimer.current = window.setTimeout(() => {
          setFade('off')
          document.documentElement.classList.remove('is-screen-fade')
          fadeNav.current = false
        }, FADE_IN_MS)
      }, 40)
    }

    if (first.current) {
      first.current = false
      prevPath.current = pathname
      return () => {
        cancelAnimationFrame(frame.current)
        window.clearTimeout(hideTimer.current)
        window.clearTimeout(fadeTimer.current)
        document.documentElement.classList.remove('is-canvas-cam')
        document.documentElement.classList.remove('is-screen-fade')
      }
    }

    if (prevPath.current !== pathname) {
      const from = prevPath.current
      prevPath.current = pathname
      if (prefersSimpleMotion()) {
        return
      }
      if (fadeNav.current || wantsScreenFade(from, pathname)) {
        playFadeIn()
      } else if (routeIndex(from) !== routeIndex(pathname)) {
        play(routeBoards(), routeIndex(from), routeIndex(pathname))
      }
    }

    return () => {
      cancelAnimationFrame(frame.current)
    }
  }, [pathname, copy, embed, reduced])

  if (embed || reduced) return null

  const shown = boards.length ? boards : routeBoards()

  return (
    <>
      <div className={`screen-fade${fade !== 'off' ? ` is-${fade}` : ''}`} aria-hidden="true" />
      <div className={`canvas-cam${active ? ' is-on' : ''}${warm ? ' is-warm' : ''}`} aria-hidden="true">
        <div ref={world} className="canvas-cam__world">
          {shown.map((board) => (
            <figure key={board.id} className="canvas-cam__board">
              <figcaption>{board.label}</figcaption>
              <iframe title="" src={board.src} tabIndex={-1} loading={warm || active ? 'eager' : 'lazy'} />
              <i />
              <i />
              <i />
              <i />
              <b>
                {typeof window === 'undefined' ? '1440 × 900' : `${window.innerWidth} × ${window.innerHeight}`}
              </b>
            </figure>
          ))}
        </div>
        {AGENTS.slice(0, 3).map((agent, index) => (
          <div
            key={agent.id}
            ref={(node) => {
              canvasCursors.current[index] = node
            }}
            className="agent-cursor is-canvas"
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
      </div>
    </>
  )
}
