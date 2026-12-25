import { useEffect, useRef, useState } from 'react'
import { award, education, experience, site, t } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { Footer } from '../components/Footer'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useWeather, weatherLabel } from '../hooks/useWeather'

const TOOLS = [
  { src: '/objects/laptop.webp', name: 'Mac', x: '-192px', r: '-15deg', y: '-8px', w: '76px' },
  { src: '/objects/phone.webp', name: 'iPhone', x: '-128px', r: '-10deg', y: '-26px', w: '58px' },
  { src: '/objects/claude.webp', name: 'Claude', x: '-64px', r: '-4deg', y: '-38px', w: '84px' },
  { src: '/objects/grok.webp', name: 'Grok', x: '0px', r: '0deg', y: '-44px', w: '80px' },
  { src: '/objects/gemini.webp', name: 'Gemini', x: '64px', r: '4deg', y: '-38px', w: '86px' },
  { src: '/objects/atom.webp', name: 'React', x: '128px', r: '10deg', y: '-26px', w: '78px' },
  { src: '/objects/database.webp', name: 'PostgreSQL', x: '192px', r: '15deg', y: '-8px', w: '44px' },
]

const TEAM = [
  {
    id: 'me',
    name: 'Agustín',
    role: { es: 'Tech Lead & Full Stack Engineer', en: 'Tech Lead & Full Stack Engineer' },
    spec: { es: 'Dirección', en: 'Direction' },
    body: {
      es: 'Marco la arquitectura, asigno el trabajo y apruebo lo que llega a producción. Si algo sale mal, es mío.',
      en: 'I set the architecture, assign the work, and approve what reaches production. If something ships wrong, that is on me.',
    },
    color: '#3d8be8',
    human: true,
    src: '/img/retrato.jpg',
  },
  {
    id: 'claude',
    name: 'Claude',
    role: { es: 'Arquitectura y código', en: 'Architecture and code' },
    spec: { es: 'Código', en: 'Code' },
    body: {
      es: 'Me ayuda a pensar el dominio, revisar PRs y escribir piezas densas sin perder el hilo del sistema.',
      en: 'Helps me think through the domain, review PRs, and write dense pieces without losing the system thread.',
    },
    color: '#ff8a5b',
    human: false,
    src: '/objects/claude.webp',
  },
  {
    id: 'grok',
    name: 'Grok',
    role: { es: 'Exploración y crítica', en: 'Exploration and critique' },
    spec: { es: 'Review', en: 'Review' },
    body: {
      es: 'Lo uso para tensionar una idea: qué se rompe, qué sobra y qué hay que decir más claro.',
      en: 'I use it to stress an idea: what breaks, what is extra, and what needs to be said more clearly.',
    },
    color: '#8ec8ff',
    human: false,
    src: '/objects/grok.webp',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    role: { es: 'Investigación y síntesis', en: 'Research and synthesis' },
    spec: { es: 'Research', en: 'Research' },
    body: {
      es: 'Sirve para cruzar documentación, comparar opciones y dejar un resumen que yo pueda decidir.',
      en: 'Useful for crossing docs, comparing options, and leaving a summary I can actually decide from.',
    },
    color: '#8b7cff',
    human: false,
    src: '/objects/gemini.webp',
  },
]

function Clock() {
  const [now, setNow] = useState('--:--')
  useEffect(() => {
    const tick = () =>
      setNow(
        new Intl.DateTimeFormat('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Europe/Madrid',
        }).format(new Date()),
      )
    tick()
    const id = window.setInterval(tick, 30000)
    return () => window.clearInterval(id)
  }, [])
  return <time>{now}</time>
}

export function AboutPage() {
  const { copy, locale } = usePreferences()
  const reduced = usePrefersReducedMotion()
  const [openTool, setOpenTool] = useState(false)
  const [hotOff, setHotOff] = useState(false)
  const [hotPlace, setHotPlace] = useState(false)

  useEffect(() => {
    const onHot = (event: Event) => {
      setHotPlace(Boolean((event as CustomEvent<boolean>).detail))
    }
    window.addEventListener('ar:place-hot', onHot)
    return () => window.removeEventListener('ar:place-hot', onHot)
  }, [])
  const weather = useWeather()
  const folderRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (reduced) {
      document.querySelectorAll('.about__intro, .about__row').forEach((node) => node.classList.add('is-in'))
      return
    }
    const nodes = [...document.querySelectorAll('.about__intro, .about__row')]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-in')
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    )
    nodes.forEach((node) => io.observe(node))
    return () => io.disconnect()
  }, [reduced])

  useEffect(() => {
    if (!openTool) return
    const onPointer = (event: PointerEvent) => {
      if (!folderRef.current?.contains(event.target as Node)) setOpenTool(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenTool(false)
    }
    window.addEventListener('pointerdown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [openTool])

  return (
    <main id="main" className="page page--about" tabIndex={-1}>
      <div className="about">
        <section className="about__intro" aria-label={copy.aboutTitle}>
          <div />
          <div>
            <span className="about__photo">
              <img className="about__avatar" src="/img/retrato.jpg" alt={site.shortName} width="40" height="40" />
              <i className="about__photo-frame" aria-hidden="true">
                <b>Image</b>
                <em>40 × 40</em>
                <span />
                <span />
                <span />
                <span />
              </i>
            </span>
            <h1 className="chip" tabIndex={-1}>
              {copy.aboutTitle}
            </h1>
            <p className="about__claim">{copy.aboutClaim}</p>
            <p className="lede">{copy.aboutLead}</p>
            <p className="lede">{copy.aboutBody}</p>
            <p className="lede">{copy.aboutBody2}</p>
            <p className="lede">{copy.aboutBody3}</p>
            <p className="lede">{copy.aboutBody4}</p>
            <a className="glossy glossy--light about__mail" href={`mailto:${site.email}`}>
              {copy.aboutWrite}
            </a>
          </div>
        </section>

        <section className="about__row" aria-label={copy.nowTitle}>
          <h2 className="label">{copy.nowTitle}</h2>
          <div className={`now-card-wrap${hotPlace ? ' is-hot' : ''}`}>
            <img className="now-card__giralda" src="/objects/giralda.webp" alt="" />
            <div className={`now-card${hotPlace ? ' is-hot' : ''}`}>
              <div className="now-card__head">
                <span className="now-card__who">
                  <img src="/img/retrato.jpg" alt="" width="28" height="28" />
                  <i className="now-card__dot" aria-hidden="true" />
                </span>
                <span className="now-card__state">
                  <b>{copy.nowState}</b>
                  <span>{copy.nowSub}</span>
                </span>
                <Clock />
              </div>
              <p
                className={`now-card__place${hotPlace ? ' is-hot' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setHotPlace(true)}
                onMouseLeave={() => setHotPlace(false)}
                onFocus={() => setHotPlace(true)}
                onBlur={() => setHotPlace(false)}
              >
                {copy.nowWhere}
              </p>
              {weather ? (
                <p className="now-card__weather">
                  {weatherLabel(weather.code).icon} {weather.temp}° · {weatherLabel(weather.code)[locale]}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="about__row" aria-label={copy.stackTitle}>
          <h2 className="label">{copy.stackTitle}</h2>
          <div>
            <button
              ref={folderRef}
              className={`folder${openTool ? ' is-open' : ''}`}
              type="button"
              aria-expanded={openTool}
              aria-label={copy.stackTitle}
              onClick={() => setOpenTool((value) => !value)}
            >
              <div className="folder__back" />
              <div className="folder__items" aria-hidden="true">
                {TOOLS.map((tool) => (
                  <figure
                    key={tool.name}
                    className="folder__item"
                    style={{
                      ['--x' as string]: tool.x,
                      ['--r' as string]: tool.r,
                      ['--y' as string]: tool.y,
                      ['--w' as string]: tool.w,
                    }}
                  >
                    <img src={tool.src} alt="" draggable={false} />
                    <figcaption>{tool.name}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="folder__front">
                <span className="folder__name">{copy.toolkitName}</span>
                <span className="folder__count">{copy.toolkitCount}</span>
              </div>
            </button>
            <ul className="toolkit-grid">
              {TOOLS.map((tool) => (
                <li key={tool.name}>
                  <img src={tool.src} alt="" />
                  <span>{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about__row" aria-label={copy.experienceTitle}>
          <h2 className="label">{copy.experienceTitle}</h2>
          <ol className="xp">
            {experience.map((job) => (
              <li className="xp__item" key={job.id}>
                {job.logo ? (
                  <img className="xp__logo" src={job.logo} alt="" width="24" height="24" />
                ) : (
                  <span className="xp__logo xp__logo--letter">{t(job.company, locale).slice(0, 1)}</span>
                )}
                <span className="xp__co">
                  {job.href ? (
                    <a href={job.href} target="_blank" rel="noopener noreferrer">
                      {t(job.company, locale)}
                    </a>
                  ) : (
                    t(job.company, locale)
                  )}
                </span>
                <i className="xp__line" aria-hidden="true" />
                <span className="xp__years">{t(job.period, locale)}</span>
                <span className="xp__role">{t(job.role, locale)}</span>
                <p className="xp__body">{t(job.highlights[0], locale)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about__row" aria-label={copy.educationTitle}>
          <h2 className="label">{copy.educationTitle}</h2>
          <ol className="xp">
            {education.map((item) => (
              <li className="xp__item" key={item.id}>
                {item.logo ? (
                  <img className="xp__logo" src={item.logo} alt="" width="24" height="24" />
                ) : (
                  <span className="xp__logo xp__logo--letter">{t(item.place, locale).slice(0, 1)}</span>
                )}
                <span className="xp__co xp__co--hint">{t(item.place, locale)}</span>
                <i className="xp__line" aria-hidden="true" />
                <span className="xp__years">{t(item.period, locale)}</span>
                <span className="xp__role">
                  {t(item.title, locale)}
                  {item.note ? ` · ${t(item.note, locale)}` : ''}
                </span>
              </li>
            ))}
            <li className="xp__item xp__item--lang">
              <span className="xp__logo xp__logo--letter">EN</span>
              <span className="xp__co">{copy.languages}</span>
              <i className="xp__line" aria-hidden="true" />
              <span className="xp__years">{copy.englishCert}</span>
              <span className="xp__role">{copy.englishLevel}</span>
            </li>
          </ol>
        </section>

        <section className="about__row" aria-label={copy.awardTitle}>
          <h2 className="label">{copy.awardTitle}</h2>
          <div>
            <p className="about__claim">{t(award.title, locale)}</p>
            <p className="lede">{t(award.body, locale)}</p>
          </div>
        </section>

        <section className="about__row" aria-label={copy.offTitle}>
          <h2 className="label">{copy.offTitle}</h2>
          <p className="offc">
            {locale === 'es' ? 'Fuera del teclado ' : 'Away from the keyboard '}
            <span
              className={`offc__word${hotOff ? ' is-hot' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setHotOff(true)}
              onMouseLeave={() => setHotOff(false)}
              onFocus={() => setHotOff(true)}
              onBlur={() => setHotOff(false)}
              onClick={() => setHotOff(true)}
            >
              {locale === 'es' ? 'entreno' : 'I train'}
              <img src="/objects/dumbbell.webp" alt="" draggable={false} />
            </span>
            {locale === 'es'
              ? ' en el gimnasio. La misma disciplina: series cortas, carga real y constancia.'
              : ' at the gym. Same discipline: short sets, real load, and consistency.'}
          </p>
        </section>

        <section className="about__row about__team" aria-label={copy.teamTitle}>
          <h2 className="label">{copy.teamTitle}</h2>
          <div>
            <p className="lede" style={{ marginBottom: 16 }}>
              {copy.teamLead}
            </p>
            <ol className="team">
              {TEAM.map((member) => (
                <li key={member.id}>
                  <button
                    className={`team__card${member.human ? ' is-human' : ''}`}
                    type="button"
                    style={{ ['--c' as string]: member.color }}
                    onClick={() => {
                      const next = member.human ? null : member.id
                      window.dispatchEvent(new CustomEvent('ar:follow', { detail: next }))
                    }}
                  >
                    <span className="team__avatar">
                      <img src={member.src} alt="" />
                    </span>
                    <span className="team__who">
                      <b>{member.name}</b>
                      <span>{t(member.role, locale)}</span>
                    </span>
                    <span className="team__spec">{t(member.spec, locale)}</span>
                    <p>{t(member.body, locale)}</p>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
