import { services } from '../content'
import { Section } from './Section'

export function Services() {
  return (
    <Section id="layanan" title="Layanan">
      <ul className="border-t border-ink/20">
        {services.map((service) => (
          <li key={service.title} className="grid gap-2 border-b border-ink/20 py-7 md:grid-cols-2 md:items-baseline">
            <h3 className="text-2xl font-bold sm:text-3xl">{service.title}</h3>
            <p className="max-w-md text-muted">{service.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
