import { MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { Achievements } from './components/Achievements'
import { Certificates } from './components/Certificates'
import { ContactFooter } from './components/ContactFooter'
import { Education } from './components/Education'
import { HeroAboutStage } from './components/HeroAboutStage'
import { Internship } from './components/Internship'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

const SaturnSwarmBackground = lazy(() =>
  import('./components/SaturnSwarmBackground').then((m) => ({
    default: m.SaturnSwarmBackground,
  }))
)

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <Suspense fallback={null}>
          <SaturnSwarmBackground theme="dark" />
        </Suspense>
        <div className="relative z-10">
          <Navbar />
          <main>
            <HeroAboutStage />
            <Education />
            <Skills />
            <Internship />
            <Achievements />
            <Certificates />
            <Projects />
          </main>
          <ContactFooter />
        </div>
      </div>
    </MotionConfig>
  )
}

export default App
