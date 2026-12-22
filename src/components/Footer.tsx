import { site } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { startChaos } from './ChaosLayer'

export function Footer() {
  const { copy } = usePreferences()

  return (
    <footer className="big-footer">
      <div className="big-footer__frame">
        <span className="big-footer__label">
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M5 .8 9.2 5 5 9.2.8 5Z" fill="none" stroke="currentColor" />
          </svg>
          Frame 12847
        </span>
        <p className="big-footer__name" aria-hidden="true">
          Agustín Rodríguez
        </p>
      </div>
      <ul className="socials" aria-label={copy.social}>
        <li>
          <a className="glossy-icon" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5A11.5 11.5 0 0 0 8.2 23c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />
            </svg>
          </a>
        </li>
        <li>
          <a className="glossy-icon" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3Zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4Z" />
            </svg>
          </a>
        </li>
        <li>
          <a className="glossy-icon" href={`mailto:${site.email}`} aria-label={site.email}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </li>
        <li>
          <a className="glossy-icon" href={site.cvPath} download aria-label={copy.ctaCv}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 4v11" />
              <path d="m7 11 5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
          </a>
        </li>
      </ul>
      <p className="big-footer__legal">
        <span>© {new Date().getFullYear()}</span>
        <button className="chaos-btn" type="button" onClick={startChaos}>
          {copy.chaosCta}
        </button>
      </p>
    </footer>
  )
}
