import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { steps } from '../content'
import { Phone } from './Phone'
import { Section } from './Section'

function Step({ step, index, progress }: { step: (typeof steps)[number]; index: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const range = [index * 0.2, index * 0.2 + 0.25]
  const opacity = useTransform(progress, range, [0, 1])
  const x = useTransform(progress, range, [index % 2 ? -90 : 90, 0])
  return (
    <motion.li className="rounded-[1.5rem] bg-white p-6" style={reduce ? undefined : { opacity, x }}>
      <h3 className="text-xl font-bold">{step.title}</h3>
      <p className="mt-2 text-muted">{step.text}</p>
    </motion.li>
  )
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.75'] })
  return (
    <Section id="proses" title="Proses kerja">
      <div ref={ref} className="relative">
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex">
          <Phone className="h-[30rem] w-60">
            {steps.map((step, i) => (
              <div key={step.title} className={`rounded-2xl p-4 font-display font-bold ${i === 0 ? 'bg-lime' : 'bg-paper'}`}>
                {step.title}
              </div>
            ))}
          </Phone>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:min-h-[30rem] lg:content-around lg:gap-x-80">
          {steps.map((step, i) => (
            <Step key={step.title} step={step} index={i} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </Section>
  )
}
