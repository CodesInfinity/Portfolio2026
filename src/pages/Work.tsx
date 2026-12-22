import { usePreferences } from '../context/Preferences'
import { WorkGrid } from '../components/WorkGrid'
import { Footer } from '../components/Footer'

export function WorkPage() {
  const { copy } = usePreferences()

  return (
    <main id="main" className="page page--works" tabIndex={-1}>
      <section className="works" aria-label={copy.workTitle}>
        <div className="works__intro">
          <h1 className="hero__title" tabIndex={-1}>
            {copy.workTitle}
          </h1>
          <p className="lede">{copy.workLead}</p>
        </div>
        <WorkGrid />
      </section>
      <Footer />
    </main>
  )
}
