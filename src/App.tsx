import { MotionConfig } from 'motion/react'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Services } from './components/Services'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
        <Hero />
        <Projects />
        <Services />
        <Process />
        <Contact />
      </main>
    </MotionConfig>
  )
}
