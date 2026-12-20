import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { MotionConfig } from 'motion/react'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Hero />
        <Services />
        <Projects />
      </main>
    </MotionConfig>
  )
}
