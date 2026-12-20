import { Hero } from './components/Hero'
import { MotionConfig } from 'motion/react'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Hero />
      </main>
    </MotionConfig>
  )
}
