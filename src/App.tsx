import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { Process } from './components/Process'
import { Contact } from './components/Contact'
import { MotionConfig } from 'motion/react'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
        <Hero />
        <Services />
        <Projects />
        <Process />
        <Contact />
      </main>
    </MotionConfig>
  )
}
