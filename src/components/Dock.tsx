import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cases, t } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { useCanvasTools } from '../context/CanvasTools'

export function Dock() {
  const { copy, locale, setLocale } = usePreferences()
  const { tool, setTool } = useCanvasTools()
  const location = useLocation()
  const slug = location.pathname.startsWith('/work/') ? location.pathname.slice('/work/'.length) : ''
  const current = cases.find((entry) => entry.id === slug)
  const onCase = Boolean(current)
  const [openSwitch, setOpenSwitch] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const inkRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const nav = navRef.current
    const ink = inkRef.current
    if (!nav || !ink) return
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]')
    if (!active) {
      ink.style.opacity = '0'
      return
    }
    const navBox = nav.getBoundingClientRect()
    const box = active.getBoundingClientRect()
    ink.style.opacity = '1'
    ink.style.width = `${box.width}px`
    ink.style.transform = `translateX(${box.left - navBox.left}px)`
  }, [location.pathname, locale, onCase])

  return (
    <div className={`dock${onCase ? ' is-case' : ''}`} role="toolbar" aria-label={copy.navSections}>
      {onCase && current ? (
        <nav className="dock-case" aria-label={copy.caseNav}>
          <NavLink className="dock-case__btn dock-case__btn--icon" to="/work" aria-label={copy.allWorks} title={copy.allWorks}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="4" y="4" width="6" height="6" rx="1.5" />
              <rect x="14" y="4" width="6" height="6" rx="1.5" />
              <rect x="4" y="14" width="6" height="6" rx="1.5" />
              <rect x="14" y="14" width="6" height="6" rx="1.5" />
            </svg>
          </NavLink>
          <button
            className="dock-case__btn dock-case__project"
            type="button"
            aria-expanded={openSwitch}
            onClick={() => setOpenSwitch((value) => !value)}
          >
            <i className={`dock-case__sq p-${current.preview}`} aria-hidden="true" />
            <span>{t(current.title, locale)}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="m6 15 6-6 6 6" />
            </svg>
          </button>
          {openSwitch ? (
            <ul className="dock-case__menu">
              {cases.map((entry) => (
                <li key={entry.id}>
                  <NavLink to={`/work/${entry.id}`} onClick={() => setOpenSwitch(false)}>
                    <b>{t(entry.title, locale)}</b>
                    <span>
                      {t(entry.disciplines, locale)} · {entry.year}
                    </span>
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/work" onClick={() => setOpenSwitch(false)}>
                  {copy.allWorks}
                </NavLink>
              </li>
            </ul>
          ) : null}
        </nav>
      ) : (
        <nav ref={navRef} className="pill-nav" aria-label={copy.navSections}>
          <span ref={inkRef} className="pill-nav__ink" aria-hidden="true" />
          <NavLink to="/" end aria-current={location.pathname === '/' ? 'page' : undefined}>
            {copy.navHome}
          </NavLink>
          <NavLink
            to="/work"
            aria-current={location.pathname === '/work' || onCase ? 'page' : undefined}
          >
            {copy.navWork}
          </NavLink>
          <NavLink to="/about">{copy.navAbout}</NavLink>
        </nav>
      )}
      <span className="dock__sep" aria-hidden="true" />
      <button
        className="tb-btn"
        type="button"
        aria-pressed={tool === 'select'}
        aria-label={copy.toolSelect}
        title={copy.toolSelect}
        onClick={() => setTool('select')}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 2l10 5.2-4.4 1.2L6.8 13z" fill="currentColor" />
        </svg>
        <span className="tb-key">V</span>
      </button>
      <span className="dock__sep" aria-hidden="true" />
      <div className="lang" role="group" aria-label={copy.navLang}>
        <button type="button" aria-pressed={locale === 'es'} onClick={() => setLocale('es')}>
          ES
        </button>
        <button type="button" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>
          EN
        </button>
      </div>
    </div>
  )
}
