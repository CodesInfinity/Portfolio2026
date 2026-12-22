import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { PreferencesProvider, usePreferences } from './context/Preferences'
import { CanvasToolsProvider } from './context/CanvasTools'
import { Dock } from './components/Dock'
import { ThemeButton } from './components/ThemeButton'
import { PageTransition } from './components/PageTransition'
import { CanvasGrid } from './components/CanvasGrid'
import { ChaosLayer } from './components/ChaosLayer'
import { AgentPresence } from './components/AgentPresence'
import { SiteCursor } from './components/SiteCursor'
import { HomeLoader } from './components/HomeLoader'
import { SmoothScroll } from './components/SmoothScroll'
import { HomePage } from './pages/Home'
import { WorkPage } from './pages/Work'
import { AboutPage } from './pages/About'
import { CasePage } from './pages/Case'
import { NotFoundPage } from './pages/NotFound'
import { isCanvasEmbed } from './lib/embed'

function ScrollReset() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const node = document.querySelector(hash)
      if (node) {
        node.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Shell() {
  const { copy } = usePreferences()
  const embed = isCanvasEmbed()

  useEffect(() => {
    document.documentElement.classList.toggle('is-embed', embed)
  }, [embed])

  return (
    <>
      <a className="skip" href="#main">
        {copy.skip}
      </a>
      <CanvasGrid />
      {embed ? null : <SmoothScroll />}
      {embed ? null : <SiteCursor />}
      {embed ? null : <HomeLoader />}
      {embed ? null : <AgentPresence />}
      {embed ? null : <ChaosLayer />}
      {embed ? null : <PageTransition />}
      <ScrollReset />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<CasePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {embed ? null : <Dock />}
      {embed ? null : <ThemeButton />}
    </>
  )
}

export default function App() {
  return (
    <PreferencesProvider>
      <CanvasToolsProvider>
        <BrowserRouter>
          <Shell />
        </BrowserRouter>
      </CanvasToolsProvider>
    </PreferencesProvider>
  )
}
