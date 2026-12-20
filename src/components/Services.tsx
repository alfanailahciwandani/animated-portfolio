import { motion } from 'motion/react'
import { services } from '../content'
import { Section } from './Section'

export function Services() {
  return (
    <Section id="layanan" title="Layanan">
      <ul className="grid gap-6 md:grid-cols-3">
        {services.map((service, i) => (
          <motion.li
            key={service.title}
            className="rounded-2xl border border-white/10 bg-panel p-6"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0, transition: { delay: i * 0.12 } }}
            whileHover={{ y: -8 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-2 text-xl font-semibold text-amber">{service.title}</h3>
            <p className="text-muted">{service.text}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}
