import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { FloatObjects } from '../components/FloatObjects'
import { HeroLight } from '../components/HeroLight'
import { CHAOS_EVENT, startChaos } from '../components/ChaosLayer'

export function HomePage() {
  const { copy } = usePreferences()

  useEffect(() => {
    document.documentElement.classList.add('home-locked')
    return () => document.documentElement.classList.remove('home-locked')
  }, [])

  useEffect(() => {
    const onChaos = () => {
      window.scrollTo(0, 0)
    }
    window.addEventListener(CHAOS_EVENT, onChaos)
    return () => window.removeEventListener(CHAOS_EVENT, onChaos)
  }, [])

  return (
    <main id="main" className="page page--home is-hero" tabIndex={-1}>
      <section className="hero" aria-label={copy.navHome}>
        <HeroLight />
        <FloatObjects />
        <div className="hero__inner">
          <img className="hero__avatar" src="/img/retrato.jpg" alt={site.shortName} width="72" height="72" />
          <div className="hero__hello">
            <p className="hero__im">{copy.hello}</p>
            <h1 className="hero__name" tabIndex={-1}>
              <span className="sel">
                <span className="sel__text" data-chaos="name">
                  {site.shortName}
                </span>
                <i className="sel__c sel__c--tl" aria-hidden="true" />
                <i className="sel__c sel__c--tr" aria-hidden="true" />
                <i className="sel__c sel__c--bl" aria-hidden="true" />
                <i className="sel__c sel__c--br" aria-hidden="true" />
              </span>
            </h1>
          </div>
          <p className="hero__at">
            <span>{copy.status}</span>
            <span className="sel-bar">
              <a className="sel-bar__btn" href={site.campohelios} target="_blank" rel="noopener noreferrer">
                <img className="sel-bar__logo" src="/logos/campohelios-icon.png" alt="" width="18" height="18" />
                <span>{copy.company}</span>
              </a>
            </span>
          </p>
          <p className="hero__title" data-chaos="title">
            {copy.heroLine}
          </p>
          <p className="lede" data-chaos="lead">
            {copy.heroLead}
          </p>
          <p className="lede" data-chaos="lead2">
            {copy.heroLead2}
          </p>
          <div className="hero__cta">
            <a className="glossy glossy--light" href={`mailto:${site.email}`} data-chaos="contact">
              {copy.ctaContact}
            </a>
            <Link className="glossy glossy--blue" to="/work" data-chaos="work">
              {copy.ctaWork}
            </Link>
          </div>
          <p className="hero__chaos">
            <button className="chaos-btn" type="button" onClick={startChaos}>
              {copy.chaosCta}
            </button>
          </p>
        </div>
      </section>
    </main>
  )
}
