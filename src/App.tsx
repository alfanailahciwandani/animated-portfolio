import { MotionConfig } from 'motion/react'
import { AppPrompt } from './components/AppPrompt'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { Statement } from './components/Statement'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
        <Hero />
        <Statement />
        <Projects />
        <Services />
        <Process />
        <Contact />
      </main>
      <AppPrompt />
    </MotionConfig>
  )
}
