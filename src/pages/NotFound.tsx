import { Link } from 'react-router-dom'
import { usePreferences } from '../context/Preferences'
import { Footer } from '../components/Footer'

export function NotFoundPage() {
  const { copy } = usePreferences()

  return (
    <main id="main" className="page page--missing" tabIndex={-1}>
      <section className="missing">
        <p className="chip">{copy.frameMissing}</p>
        <h1 className="case-hero__title" tabIndex={-1}>
          {copy.notFound}
        </h1>
        <p className="lede">{copy.notFoundLead}</p>
        <Link className="glossy glossy--light case-link" to="/">
          {copy.backHome}
        </Link>
      </section>
      <Footer />
    </main>
  )
}
