import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { FloatObjects } from '../components/FloatObjects'
import { WorkGrid } from '../components/WorkGrid'
import { Footer } from '../components/Footer'
import { CHAOS_EVENT, startChaos } from '../components/ChaosLayer'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { isCanvasEmbed } from '../lib/embed'

const HERO_OUT_MS = 280
const REVEAL_MS = 1200

export function HomePage() {
  const { copy } = usePreferences()
  const reduced = usePrefersReducedMotion()
  const embed = isCanvasEmbed()
  const [stage, setStage] = useState<'hero' | 'works'>(
    reduced || (typeof location !== 'undefined' && location.hash === '#works') ? 'works' : 'hero',
  )
  const [shift, setShift] = useState<'idle' | 'to-works' | 'to-hero'>('idle')
  const touchY = useRef<number | null>(null)
  const lock = useRef(false)

  const go = (next: 'hero' | 'works') => {
    if (lock.current || next === stage) return
    if (reduced || embed) {
      setStage(next)
      return
    }
    lock.current = true
    setShift(next === 'works' ? 'to-works' : 'to-hero')
    window.setTimeout(() => {
      setStage(next)
    }, next === 'works' ? HERO_OUT_MS : 280)
    window.setTimeout(() => {
      setShift('idle')
      lock.current = false
    }, next === 'works' ? REVEAL_MS : 720)
  }

  useEffect(() => {
    if (reduced) {
      setStage('works')
      document.documentElement.classList.remove('home-locked')
      return
    }
    document.documentElement.classList.toggle('home-locked', stage === 'hero' && shift === 'idle')
    return () => document.documentElement.classList.remove('home-locked')
  }, [reduced, stage, shift])

  useEffect(() => {
    if (location.hash === '#works') {
      if (embed || reduced) setStage('works')
      else go('works')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const onChaos = () => {
      lock.current = false
      setShift('idle')
      setStage('hero')
    }
    window.addEventListener(CHAOS_EVENT, onChaos)
    return () => window.removeEventListener(CHAOS_EVENT, onChaos)
  }, [])

  useEffect(() => {
    if (reduced) return
    const onWheel = (event: WheelEvent) => {
      if (stage === 'hero' && event.deltaY > 18) {
        event.preventDefault()
        go('works')
      } else if (stage === 'works' && event.deltaY < -18 && window.scrollY < 8) {
        event.preventDefault()
        go('hero')
      }
    }
    const onTouchStart = (event: TouchEvent) => {
      touchY.current = event.touches[0]?.clientY ?? null
    }
    const onTouchEnd = (event: TouchEvent) => {
      const start = touchY.current
      const end = event.changedTouches[0]?.clientY
      touchY.current = null
      if (start == null || end == null) return
      const delta = start - end
      if (stage === 'hero' && delta > 36) go('works')
      if (stage === 'works' && delta < -36 && window.scrollY < 8) go('hero')
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [reduced, stage])

  return (
    <main id="main" className={`page page--home is-${stage}${shift !== 'idle' ? ` is-${shift}` : ''}`} tabIndex={-1}>
      <section className="hero" aria-label={copy.navHome}>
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
            <button
              className="glossy glossy--blue"
              type="button"
              data-chaos="work"
              onClick={() => go('works')}
            >
              {copy.ctaWork}
            </button>
          </div>
          <p className="hero__chaos">
            <button className="chaos-btn" type="button" onClick={startChaos}>
              {copy.chaosCta}
            </button>
          </p>
        </div>
      </section>

      <section className="works" id="works" aria-labelledby="home-works-title">
        <h2 className="sr-only" id="home-works-title">
          {copy.workTitle}
        </h2>
        <WorkGrid reveal={(stage === 'works' || shift === 'to-works') && !reduced && !embed} />
      </section>
      <Footer />
      <p className="sr-only">
        <Link to="/work">{copy.workTitle}</Link>
      </p>
    </main>
  )
}
