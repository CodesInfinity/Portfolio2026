import { logos, t } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'

export function LogoStrip() {
  const { copy, locale } = usePreferences()

  return (
    <section className="logos" aria-labelledby="logos-title">
      <h2 className="sr-only" id="logos-title">
        {copy.logosTitle}
      </h2>
      <ul className="logos__row">
        {logos.map((logo) => (
          <li key={logo.id}>
            <a
              className="logos__item"
              data-logo={logo.id}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={logo.src} alt={logo.name} />
              <span>{t(logo.role, locale)}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
