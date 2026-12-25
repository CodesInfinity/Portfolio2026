import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { cases, t } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { WorkPreview } from '../components/WorkPreview'
import { Footer } from '../components/Footer'
import { NotFoundPage } from './NotFound'

export function CasePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { copy, locale } = usePreferences()
  const item = cases.find((entry) => entry.id === slug)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') navigate('/work')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  if (!item) return <NotFoundPage />

  const next = cases[(cases.findIndex((entry) => entry.id === item.id) + 1) % cases.length]

  return (
    <main id="main" className="page page--case" tabIndex={-1}>
      <Link className="case-close" to="/work" aria-label={copy.closeCase} title={copy.closeCase}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
        <span className="case-close__label">{copy.navWork}</span>
      </Link>
      <article className={`case p-${item.preview}`}>
        <header className="case-hero">
          <div>
            <p className="case-hero__tag">
              <i className={`case-hero__mark p-${item.preview}`} aria-hidden="true" />
              <span>{t(item.title, locale)}</span>
            </p>
            <h1 className="case-hero__title" tabIndex={-1}>
              {t(item.headline, locale)}
            </h1>
          </div>
          <p className="case-hero__lede">{t(item.summary, locale)}</p>
        </header>
        <dl className="case-facts">
          <div>
            <dt>{copy.role}</dt>
            <dd>{t(item.disciplines, locale)}</dd>
          </div>
          <div>
            <dt>{copy.teamTitle}</dt>
            <dd className="case-facts__team">
              <img src="/img/retrato.jpg" alt="" width="22" height="22" />
              <img src="/objects/claude.webp" alt="" width="22" height="22" />
              <img src="/objects/grok.webp" alt="" width="22" height="22" />
              <img src="/objects/gemini.webp" alt="" width="22" height="22" />
            </dd>
          </div>
          <div>
            <dt>{copy.year}</dt>
            <dd>{item.year}</dd>
          </div>
          <div>
            <dt>{copy.outcome}</dt>
            <dd>{item.metrics[0]?.value ?? t(item.result, locale)}</dd>
          </div>
        </dl>

        <figure className={`case-cover p-${item.preview}`}>
          <WorkPreview item={item} locale={locale} playing={playing} />
          <button className="case-play" type="button" onClick={() => setPlaying((value) => !value)}>
            {playing ? copy.pauseFilm : copy.playFilm}
          </button>
        </figure>

        <section className="case-meta" aria-label={copy.stack}>
          <div>
            <p className="case-chapter__eyebrow">{copy.flow}</p>
            <ol className="case-flow">
              {item.flow.map((step) => (
                <li key={t(step, locale)}>{t(step, locale)}</li>
              ))}
            </ol>
          </div>
          <div>
            <p className="case-chapter__eyebrow">{copy.stack}</p>
            <ul className="case-stack">
              {item.stack.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="case-section" id="context">
          <p className="case-chapter__eyebrow">{copy.context}</p>
          <div>
            <h2 className="case-chapter__title">{t(item.contextTitle, locale)}</h2>
            {item.contextBody.map((paragraph) => (
              <p key={t(paragraph, locale)}>{t(paragraph, locale)}</p>
            ))}
          </div>
        </section>
        <section className="case-section" id="problem">
          <p className="case-chapter__eyebrow">{copy.problem}</p>
          <div>
            <h2 className="case-chapter__title">{t(item.problemTitle, locale)}</h2>
            {item.problemBody.map((paragraph) => (
              <p key={t(paragraph, locale)}>{t(paragraph, locale)}</p>
            ))}
          </div>
        </section>
        <section className="case-section" id="decision">
          <p className="case-chapter__eyebrow">{copy.decision}</p>
          <div>
            <h2 className="case-chapter__title">{t(item.decisionTitle, locale)}</h2>
            {item.decisionBody.map((paragraph) => (
              <p key={t(paragraph, locale)}>{t(paragraph, locale)}</p>
            ))}
          </div>
        </section>
        <section className="case-section" id="result">
          <p className="case-chapter__eyebrow">{copy.result}</p>
          <div>
            <h2 className="case-chapter__title">{t(item.resultTitle, locale)}</h2>
            {item.resultBody.map((paragraph) => (
              <p key={t(paragraph, locale)}>{t(paragraph, locale)}</p>
            ))}
            {item.href ? (
              <a className="glossy glossy--blue case-link" href={item.href} target="_blank" rel="noopener noreferrer">
                {item.hrefLabel ? t(item.hrefLabel, locale) : item.href}
              </a>
            ) : null}
          </div>
        </section>

        <nav className="case-next" aria-label={copy.nextCase}>
          <p className="case-chapter__eyebrow">{copy.nextCase}</p>
          <Link
            className={`work p-${next.preview}`}
            to={`/work/${next.id}`}
            aria-label={`${t(next.title, locale)}. ${t(next.summary, locale)}`}
          >
            <span className="work__media">
              <WorkPreview item={next} locale={locale} />
            </span>
            <span className="work__meta">
              <b>{t(next.title, locale)}</b>
              <em>{next.year}</em>
              <span className="work__role">{t(next.disciplines, locale)}</span>
            </span>
          </Link>
        </nav>
      </article>
      <Footer />
    </main>
  )
}
