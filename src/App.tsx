import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { TechStack } from './components/TechStack'
import { Process } from './components/Process'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { IntroReveal, shouldShowIntro } from './components/IntroReveal'
import { Terminal } from './components/Terminal'
import { Resume } from './components/Resume'
import { Testimonials } from './components/Testimonials'
import { ParticleBackground } from './components/ParticleBackground'
import { CustomCursor } from './components/CustomCursor'
import { PreferencesProvider, usePrefs } from './config/i18n'
import { MotionConfig } from 'framer-motion'

function AppInner() {
  const [loaded, setLoaded] = useState(false)
  const [showIntro, setShowIntro] = useState(shouldShowIntro)
  const [introRevealing, setIntroRevealing] = useState(false)
  const { t } = usePrefs()
  useEffect(() => {
    if (showIntro) return
    const timer = window.setTimeout(() => setLoaded(true), 60)
    return () => window.clearTimeout(timer)
  }, [showIntro])
  return (
    <div className={`app${introRevealing ? ' intro-revealing' : ''}`}>
      <div className="site-bg" aria-hidden="true" />
      <ParticleBackground />
      <CustomCursor />
      <a className="skip-link" href="#main">{t.skip}</a>
      <Navbar />
      <main id="main">
        <Hero ready={loaded} />
        <About />
        <Projects />
        <Terminal />
        <Services />
        <TechStack />
        <Process />
        <Resume />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      {showIntro && <IntroReveal onRevealStart={() => { setIntroRevealing(true); window.setTimeout(() => setLoaded(true), 120) }} onComplete={() => { setIntroRevealing(false); setShowIntro(false) }} />}
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PreferencesProvider><AppInner /></PreferencesProvider>
    </MotionConfig>
  )
}
