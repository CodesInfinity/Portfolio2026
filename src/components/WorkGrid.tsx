import { useEffect, useLayoutEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { cases, t } from '../data/portfolio'
import { usePreferences } from '../context/Preferences'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { WorkPreview } from './WorkPreview'

const REVEAL_MS = 720

export function WorkGrid({ reveal = false, kind }: { reveal?: boolean; kind?: (typeof cases)[number]['kind'] }) {
  const { locale, copy } = usePreferences()
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState<'ready' | 'in' | 'grid'>(!reveal || reduced ? 'grid' : 'ready')
  const items = kind ? cases.filter((item) => item.kind === kind) : cases

  useLayoutEffect(() => {
    if (!reveal || reduced) {
      setPhase('grid')
      return
    }
    setPhase('ready')
  }, [reveal, reduced])

  useEffect(() => {
    if (!reveal || reduced) return
    const start = window.setTimeout(() => setPhase('in'), 40)
    const done = window.setTimeout(() => setPhase('grid'), REVEAL_MS + 90 * Math.max(0, items.length - 1))
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(done)
    }
  }, [reveal, reduced, items.length])

  const shown = phase === 'in' || phase === 'grid'

  return (
    <div
      className={`works__grid${reveal ? ' is-reveal' : ''}${phase === 'in' ? ' is-in' : ''}${phase === 'grid' ? ' is-dealt' : ''}`}
    >
      {reveal && shown ? (
        <>
          <span className="works__auto">{copy.autoLayout}</span>
          <i className="works__handle works__handle--bl" aria-hidden="true" />
          <i className="works__handle works__handle--br" aria-hidden="true" />
        </>
      ) : null}
      {items.map((item, index) => (
        <Link
          key={item.id}
          className={`work p-${item.preview}`}
          to={`/work/${item.id}`}
          aria-label={`${t(item.title, locale)}. ${t(item.summary, locale)}`}
          style={{ ['--i' as string]: String(index) } as CSSProperties}
        >
          <span className="work__media">
            <WorkPreview item={item} locale={locale} />
          </span>
          <span className="work__meta">
            <b>{t(item.title, locale)}</b>
            <em>{item.year}</em>
            <span className="work__role">{t(item.disciplines, locale)}</span>
            <span className="work__summary">{t(item.summary, locale)}</span>
          </span>
          <i className="work__sel" aria-hidden="true">
            <b />
            <b />
            <b />
            <b />
          </i>
        </Link>
      ))}
    </div>
  )
}
