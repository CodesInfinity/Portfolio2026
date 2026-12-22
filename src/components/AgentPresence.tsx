import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { Localized } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export const AGENTS = [
  {
    id: 'claude',
    name: 'Claude',
    src: '/objects/claude.webp',
    color: '#ff8a5b',
  },
  {
    id: 'grok',
    name: 'Grok',
    src: '/objects/grok.webp',
    color: '#8ec8ff',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    src: '/objects/gemini.webp',
    color: '#8b7cff',
  },
] as const

type Kind = 'image' | 'text' | 'button' | 'frame'

type Step = {
  sel: string
  index?: number
  kind: Kind
  line: Localized
}

const PATHS: Record<(typeof AGENTS)[number]['id'], Step[]> = {
  claude: [
    {
      sel: '.about__mail',
      kind: 'button',
      line: { es: 'El correo está listo. Falta su envío.', en: 'The mail is ready. It still needs his send.' },
    },
    {
      sel: '.about__claim',
      kind: 'text',
      line: { es: 'Esta frase es la que se queda.', en: 'This is the line that stays.' },
    },
    {
      sel: '.now-card',
      kind: 'frame',
      line: { es: 'Campohelios, remoto. El estado está claro.', en: 'Campohelios, remote. The status is clear.' },
    },
    {
      sel: '.xp__item',
      index: 0,
      kind: 'frame',
      line: { es: 'Tech Lead. Aquí está el peso del rol.', en: 'Tech Lead. This is where the role weighs.' },
    },
    {
      sel: '.xp__item',
      index: 4,
      kind: 'frame',
      line: { es: 'El grado cierra el perfil técnico.', en: 'The degree closes the technical profile.' },
    },
    {
      sel: '.team__card',
      index: 1,
      kind: 'frame',
      line: { es: 'Arquitectura y código. Encaja.', en: 'Architecture and code. That fits.' },
    },
  ],
  grok: [
    {
      sel: '.about .lede',
      index: 2,
      kind: 'text',
      line: { es: 'Este bloque aguanta en producción.', en: 'This block holds up in production.' },
    },
    {
      sel: '.now-card__place',
      kind: 'text',
      line: { es: 'Sevilla | Huelva. Activo el hover.', en: 'Seville | Huelva. Turning the hover on.' },
    },
    {
      sel: '.xp__item',
      index: 2,
      kind: 'frame',
      line: { es: 'Freelance. Sitios reales, no mockups.', en: 'Freelance. Real sites, not mockups.' },
    },
    {
      sel: '.about__row .about__claim',
      kind: 'text',
      line: { es: 'ScienCity 2024. El logro está bien puesto.', en: 'ScienCity 2024. The award sits well.' },
    },
    {
      sel: '.team__card',
      index: 2,
      kind: 'frame',
      line: { es: 'Review. Que no pase nada flojo.', en: 'Review. Nothing soft gets through.' },
    },
  ],
  gemini: [
    {
      sel: '.folder',
      kind: 'frame',
      line: { es: 'Toolkit de 7. Lo dejo ordenado.', en: 'Toolkit of 7. Leaving it tidy.' },
    },
    {
      sel: '.xp__item',
      index: 3,
      kind: 'frame',
      line: { es: 'Prácticas en Málaga. El origen está bien.', en: 'Internship in Málaga. The origin is clear.' },
    },
    {
      sel: '.xp__item--lang',
      kind: 'frame',
      line: { es: 'APTIS ESOL. Mejor que un nivel suelto.', en: 'APTIS ESOL. Better than a loose level.' },
    },
    {
      sel: '.offc',
      kind: 'text',
      line: { es: 'Fuera del teclado, misma disciplina.', en: 'Away from the keyboard, same discipline.' },
    },
    {
      sel: '.team__card',
      index: 3,
      kind: 'frame',
      line: { es: 'Tres roles, sin pisarse.', en: 'Three roles, no overlap.' },
    },
  ],
}

type AgentId = (typeof AGENTS)[number]['id']

type LiveState = {
  id: AgentId
  x: number
  y: number
  tx: number
  ty: number
  step: number
  mode: 'travel' | 'review'
  until: number
  target: HTMLElement | null
  kind: Kind | null
  speak: boolean
  line: string
  typed: string
}

type AgentPresenceProps = {
  following?: string | null
  onFollow?: (id: string | null) => void
}

function agentById(id: string) {
  return AGENTS.find((item) => item.id === id) ?? AGENTS[0]
}

function nodeFor(step: Step) {
  const nodes = [...document.querySelectorAll<HTMLElement>(step.sel)]
  return nodes[step.index ?? 0] ?? null
}

function inView(node: HTMLElement) {
  const rect = node.getBoundingClientRect()
  return rect.width > 8 && rect.height > 8 && rect.bottom > 88 && rect.top < window.innerHeight - 88
}

function pointFor(node: HTMLElement) {
  const rect = node.getBoundingClientRect()
  const chip = 236
  const floor = window.innerHeight - 132
  if (rect.right + 16 + chip < window.innerWidth - 12) {
    return {
      x: rect.right + 14,
      y: Math.min(floor, Math.max(72, rect.top + Math.min(16, rect.height * 0.28))),
    }
  }
  return {
    x: Math.min(window.innerWidth - chip, Math.max(16, Math.min(rect.left, window.innerWidth - chip))),
    y: Math.min(floor, rect.bottom + 10),
  }
}

function nextVisibleStep(id: AgentId, from: number, taken: Set<HTMLElement>) {
  const path = PATHS[id]
  for (let offset = 1; offset <= path.length; offset += 1) {
    const index = (from + offset) % path.length
    const node = nodeFor(path[index])
    if (node && inView(node) && !taken.has(node)) return { index, node, step: path[index] }
  }
  return null
}

export function AgentPresence({ following: followingProp, onFollow }: AgentPresenceProps) {
  const { copy, locale, cursors, toggleCursors } = usePreferences()
  const reduced = usePrefersReducedMotion()
  const location = useLocation()
  const nodes = useRef<Array<HTMLDivElement | null>>([])
  const frames = useRef<Array<HTMLDivElement | null>>([])
  const live = useRef<LiveState[]>([])
  const placeHot = useRef(false)
  const [internal, setInternal] = useState<string | null>(null)
  const [tip, setTip] = useState<string | null>(null)
  const [chats, setChats] = useState<Record<string, string>>({})
  const following = followingProp ?? internal
  const setFollow = onFollow ?? setInternal
  const onAbout = location.pathname.startsWith('/about')

  useEffect(() => {
    document.documentElement.classList.toggle('is-about', onAbout)
    document.documentElement.dataset.cursors = cursors ? 'on' : 'off'
    if (!onAbout) setFollow(null)
  }, [onAbout, cursors, setFollow])

  useEffect(() => {
    const onFollowEvent = (event: Event) => {
      const detail = (event as CustomEvent<string | null>).detail
      setFollow(detail ?? null)
    }
    window.addEventListener('ar:follow', onFollowEvent)
    return () => window.removeEventListener('ar:follow', onFollowEvent)
  }, [setFollow])

  useEffect(() => {
    document.documentElement.classList.toggle('is-following', Boolean(following && onAbout))
    const agent = following ? agentById(following) : null
    document.documentElement.style.setProperty('--follow', agent?.color ?? 'transparent')
    return () => {
      document.documentElement.classList.remove('is-following')
      document.documentElement.style.removeProperty('--follow')
    }
  }, [following, onAbout])

  useEffect(() => {
    if (!onAbout) {
      document.querySelector('.about__mail')?.classList.remove('is-hot')
      return
    }
    const mail = document.querySelector<HTMLElement>('.about__mail')
    const origin = mail ? pointFor(mail) : { x: window.innerWidth * 0.42, y: 320 }
    live.current = AGENTS.map((agent, index) => ({
      id: agent.id,
      x: origin.x + 18 + index * 26,
      y: origin.y + 28 + index * 18,
      tx: origin.x,
      ty: origin.y,
      step: -1,
      mode: 'travel' as const,
      until: 0,
      target: null,
      kind: null,
      speak: false,
      line: '',
      typed: '',
    }))
  }, [onAbout, location.pathname])

  useEffect(() => {
    if (!onAbout || reduced || !cursors) return
    let frame = 0
    const tick = (time: number) => {
      const nextChats: Record<string, string> = {}
      const taken = new Set(
        live.current.map((item) => item.target).filter((item): item is HTMLElement => Boolean(item)),
      )
      AGENTS.forEach((agent, index) => {
        const state = live.current[index]
        const node = nodes.current[index]
        const box = frames.current[index]
        if (!state || !node) return
        const followed = following === agent.id
        if (state.step >= 0) {
          const current = PATHS[agent.id][state.step]
          if (current && state.line !== current.line[locale]) {
            state.line = current.line[locale]
            state.typed = ''
          }
        }

        if (state.target && !inView(state.target) && !followed) {
          taken.delete(state.target)
          state.mode = 'travel'
          state.target = null
          state.until = 0
          state.speak = false
          state.line = ''
          state.typed = ''
        }

        if (time > state.until) {
          if (state.mode === 'travel' && state.target) {
            state.mode = 'review'
            state.until = time + (state.speak ? 3200 : 1800)
            state.typed = ''
          } else {
            if (state.target) taken.delete(state.target)
            const next = nextVisibleStep(agent.id, state.step, taken)
            if (next) {
              const point = pointFor(next.node)
              state.mode = 'travel'
              state.step = next.index
              state.target = next.node
              state.kind = next.step.kind
              state.speak = true
              state.line = next.step.line[locale]
              state.tx = point.x
              state.ty = point.y
              state.until = time + 1100
              state.typed = ''
              taken.add(next.node)
            } else {
              if (state.target) taken.add(state.target)
              state.until = time + 400
            }
          }
        }

        if (state.target && inView(state.target) && state.mode === 'review') {
          const point = pointFor(state.target)
          state.tx = point.x
          state.ty = point.y
        }

        if (state.mode === 'review' && state.speak && state.line) {
          if (state.typed.length < state.line.length) {
            state.typed = state.line.slice(0, Math.min(state.line.length, state.typed.length + 1))
          }
        }

        state.x += (state.tx - state.x) * (followed ? 0.14 : 0.1)
        state.y += (state.ty - state.y) * (followed ? 0.14 : 0.1)
        state.x = Math.min(window.innerWidth - (state.speak ? 228 : 132), Math.max(8, state.x))
        state.y = Math.min(window.innerHeight - 128, Math.max(56, state.y))
        node.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`
        node.classList.toggle('is-low', state.y > window.innerHeight - 210)
        node.style.opacity = !state.target ? '0' : following && !followed ? '0.34' : '1'

        if (box) {
          const show = Boolean(state.target && inView(state.target) && state.mode === 'review')
          box.style.opacity = show ? '1' : '0'
          if (state.target && show) {
            const rect = state.target.getBoundingClientRect()
            box.style.transform = `translate3d(${rect.left - 6}px, ${rect.top - 6}px, 0)`
            box.style.width = `${rect.width + 12}px`
            box.style.height = `${rect.height + 12}px`
            const label = box.querySelector('b')
            const size = box.querySelector('em')
            if (label) {
              label.textContent =
                state.kind === 'image'
                  ? copy.selImage
                  : state.kind === 'button'
                    ? copy.selButton
                    : state.kind === 'frame'
                      ? copy.selFrame
                      : copy.selText
            }
            if (size) size.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`
          }
        }

        if (state.mode === 'review' && state.speak && state.typed) nextChats[agent.id] = state.typed

        if (followed && state.target) {
          const rect = state.target.getBoundingClientRect()
          if (rect.top < 88 || rect.bottom > window.innerHeight - 88) {
            window.scrollBy({ top: rect.top - window.innerHeight * 0.32, behavior: 'auto' })
          }
        }
      })
      setChats((current) => {
        const same =
          Object.keys(nextChats).length === Object.keys(current).length &&
          Object.entries(nextChats).every(([key, value]) => current[key] === value)
        return same ? current : nextChats
      })
      const mail = document.querySelector<HTMLElement>('.about__mail')
      if (mail) {
        const reviewingMail = live.current.some(
          (item) => item.mode === 'review' && item.target === mail,
        )
        mail.classList.toggle('is-hot', reviewingMail)
      }
      const place = document.querySelector<HTMLElement>('.now-card__place')
      if (place) {
        const rect = place.getBoundingClientRect()
        const pad = 36
        const reviewingPlace = live.current.some(
          (item) => item.mode === 'review' && item.target?.classList.contains('now-card__place'),
        )
        const aiHit =
          reviewingPlace ||
          live.current.some(
            (item) =>
              item.x >= rect.left - pad &&
              item.x <= rect.right + pad &&
              item.y >= rect.top - pad &&
              item.y <= rect.bottom + pad,
          )
        const hot = aiHit || place.matches(':hover') || place.matches(':focus')
        if (hot !== placeHot.current) {
          placeHot.current = hot
          window.dispatchEvent(new CustomEvent('ar:place-hot', { detail: hot }))
        }
      } else if (placeHot.current) {
        placeHot.current = false
        window.dispatchEvent(new CustomEvent('ar:place-hot', { detail: false }))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [following, reduced, cursors, onAbout, locale, copy])

  useEffect(() => {
    if (!following) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFollow(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [following, setFollow])

  if (!onAbout) return null

  const followed = following ? agentById(following) : null

  return (
    <>
      <div className="presence" role="group" aria-label={copy.presence}>
        <span className="presence__av presence__av--me">
          <img src="/img/retrato.jpg" alt="" />
        </span>
        {AGENTS.map((agent) => {
          const active = following === agent.id
          return (
            <button
              key={agent.id}
              className={`presence__av${active ? ' is-on' : ''}`}
              type="button"
              aria-pressed={active}
              aria-label={`${active ? copy.following : copy.startFollow} ${agent.name}`}
              style={{ ['--c' as string]: agent.color }}
              onMouseEnter={() => setTip(`${agent.name} · ${active ? copy.following : copy.startFollow}`)}
              onMouseLeave={() => setTip(null)}
              onClick={() => {
                setTip(null)
                setFollow(active ? null : agent.id)
              }}
            >
              <img src={agent.src} alt="" />
            </button>
          )
        })}
        <button
          className={`presence__cursors${cursors ? ' is-on' : ''}`}
          type="button"
          aria-pressed={cursors}
          aria-label={cursors ? copy.cursorsOff : copy.cursorsOn}
          title={cursors ? copy.cursorsOff : copy.cursorsOn}
          onClick={toggleCursors}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1.5 1.2 14 6.6l-5.4 1.5-2.2 5.6z" fill="currentColor" />
          </svg>
        </button>
        {tip ? <span className="presence__tip">{tip}</span> : null}
      </div>
      {followed ? (
        <div className="follow-cam" aria-live="polite">
          <span className="follow-cam__tag">
            {copy.following} {followed.name}
          </span>
        </div>
      ) : null}
      {reduced || !cursors
        ? null
        : AGENTS.map((agent, index) => (
            <div key={agent.id}>
              <div
                ref={(node) => {
                  frames.current[index] = node
                }}
                className="agent-sel"
                style={{ ['--c' as string]: agent.color }}
                aria-hidden="true"
              >
                <b>{copy.selText}</b>
                <em />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div
                ref={(node) => {
                  nodes.current[index] = node
                }}
                className={`agent-cursor${following === agent.id ? ' is-following' : ''}${following && following !== agent.id ? ' is-dim' : ''}`}
                style={{ ['--c' as string]: agent.color }}
                aria-hidden="true"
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
                <span>
                  <img src={agent.src} alt="" />
                  {agent.name}
                </span>
                {chats[agent.id] ? <em>{chats[agent.id]}</em> : null}
              </div>
            </div>
          ))}
    </>
  )
}
