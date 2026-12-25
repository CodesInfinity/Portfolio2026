import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { AGENTS } from './AgentPresence'
import { isCanvasEmbed } from '../lib/embed'

const KEY = 'ar.loader.v1'

export function HomeLoader() {
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (reduced || isCanvasEmbed()) return
    if (location.pathname !== '/') return
    try {
      if (sessionStorage.getItem(KEY)) return
    } catch {
      /* ignore */
    }
    setVisible(true)
    document.documentElement.classList.add('is-loading')
    const leave = window.setTimeout(() => setLeaving(true), 1680)
    const done = window.setTimeout(() => {
      setVisible(false)
      document.documentElement.classList.remove('is-loading')
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* ignore */
      }
    }, 2140)
    return () => {
      window.clearTimeout(leave)
      window.clearTimeout(done)
      document.documentElement.classList.remove('is-loading')
    }
  }, [reduced])

  if (!visible) return null

  return (
    <div className={`home-loader${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <p className="home-loader__brand">Agustín Rodríguez</p>
      <div className="home-loader__frame">
        <span className="home-loader__label">Home</span>
        <i className="home-loader__h home-loader__h--tl" />
        <i className="home-loader__h home-loader__h--tr" />
        <i className="home-loader__h home-loader__h--bl" />
        <i className="home-loader__h home-loader__h--br" />
        <img className="home-loader__obj home-loader__obj--kb" src="/objects/keyboard.webp" alt="" />
        <img className="home-loader__obj home-loader__obj--gemini" src="/objects/gemini.webp" alt="" />
        <img className="home-loader__obj home-loader__obj--camera" src="/objects/camera.webp" alt="" />
        <img className="home-loader__obj home-loader__obj--grok" src="/objects/grok.webp" alt="" />
        <img className="home-loader__obj home-loader__obj--laptop" src="/objects/laptop.webp" alt="" />
        <img className="home-loader__obj home-loader__obj--bell" src="/objects/dumbbell.webp" alt="" />
        <b className="home-loader__size">
          {typeof window === 'undefined' ? '1440 × 900' : `${window.innerWidth} × ${window.innerHeight}`}
        </b>
        {AGENTS.slice(0, 3).map((agent, index) => (
          <span
            key={agent.id}
            className="home-loader__agent"
            style={{
              ['--c' as string]: agent.color,
              left: `${18 + index * 24}%`,
              top: `${22 + index * 16}%`,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16">
              <path
                d="M1.5 1.2 14 6.6l-5.4 1.5-2.2 5.6z"
                fill="var(--c)"
                stroke="#fff"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            {agent.name}
          </span>
        ))}
      </div>
    </div>
  )
}
