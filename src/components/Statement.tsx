import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Fragment, useRef } from 'react'

const words = 'Aku merancang dan membangun landing page, website bisnis, dan aplikasi web.'.split(' ')

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const opacity = useTransform(progress, [index / words.length, (index + 1) / words.length], [0.16, 1])
  return <motion.span style={reduce ? undefined : { opacity }}>{word}</motion.span>
}

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  return (
    <div className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-36">
      <p ref={ref} className="font-display text-4xl font-bold leading-tight sm:text-6xl">
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <Word word={word} index={i} progress={scrollYProgress} />{' '}
          </Fragment>
        ))}
      </p>
    </div>
  )
}
