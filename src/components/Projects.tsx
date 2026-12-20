import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { projects } from '../content'
import { Mockup } from './Mockup'
import { Section } from './Section'

const panels = { kopi: 'bg-[#f1ddc6]', klinik: 'bg-[#d6e8ff]', kasir: 'bg-lime' }

function Project({ project, flip }: { project: (typeof projects)[number]; flip: boolean }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(16% 16% round 4rem)', 'inset(0% 0% round 2rem)'])
  const y = useTransform(scrollYProgress, [0, 1], [70, 0])

  return (
    <li ref={ref} className={`grid items-center gap-6 md:gap-14 ${flip ? 'md:grid-cols-[2fr_3fr]' : 'md:grid-cols-[3fr_2fr]'}`}>
      <motion.div
        className={`rounded-[2rem] p-3 sm:p-14 ${panels[project.id]} ${flip ? 'md:order-2' : ''}`}
        style={reduce ? undefined : { clipPath }}
      >
        <motion.div style={reduce ? undefined : { y }}>
          <Mockup id={project.id} />
        </motion.div>
      </motion.div>
      <div className={flip ? 'md:order-1' : ''}>
        <h3 className="text-4xl font-bold">{project.title}</h3>
        <p className="mt-2 text-sm font-semibold text-green">{project.tag} · konsep</p>
        <p className="mt-4 max-w-sm text-muted">{project.text}</p>
      </div>
    </li>
  )
}

export function Projects() {
  return (
    <Section id="project" title="Contoh desain">
      <p className="-mt-6 mb-10 max-w-lg text-muted">
        Ini desain konsep untuk menunjukkan gaya kerjaku, bukan proyek klien.
      </p>
      <ul className="space-y-20">
        {projects.map((project, i) => (
          <Project key={project.id} project={project} flip={i % 2 === 1} />
        ))}
      </ul>
    </Section>
  )
}
