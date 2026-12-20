import { motion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { steps } from '../content'
import { Section } from './Section'

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 50%'] })

  return (
    <Section id="proses" title="Proses kerja">
      <div ref={ref} className="relative pl-10">
        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-2 top-0 w-1 origin-top rounded bg-mint"
          style={{ scaleY: scrollYProgress }}
        />
        <ol className="space-y-12">
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold">
                <span className="mr-3 text-mint">{i + 1}.</span>
                {step.title}
              </h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
