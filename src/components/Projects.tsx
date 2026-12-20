import { motion } from 'motion/react'
import { projects } from '../content'
import { Section } from './Section'

export function Projects() {
  return (
    <Section id="project" title="Project pilihan">
      <ul className="grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <motion.li
            key={project.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1, transition: { delay: i * 0.12 } }}
            whileHover={{ rotate: -1.5, scale: 1.03 }}
            viewport={{ once: true }}
          >
            <div className={`h-44 rounded-2xl bg-linear-to-br ${project.gradient}`} aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold">{project.title}</h3>
            <p className="text-sm text-muted">{project.tag}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}
