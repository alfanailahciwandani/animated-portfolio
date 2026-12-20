import { projects } from '../content'
import { Mockup } from './Mockup'
import { Section } from './Section'

export function Projects() {
  return (
    <Section id="project" title="Contoh desain">
      <p className="-mt-6 mb-10 max-w-lg text-muted">
        Ini desain konsep untuk menunjukkan gaya kerjaku, bukan proyek klien.
      </p>
      <ul className="space-y-16">
        {projects.map((project, i) => (
          <li key={project.id} className="group grid items-center gap-6 md:grid-cols-2 md:gap-12">
            <div
              className={`transition-transform duration-500 ease-out group-hover:-translate-y-2 ${i % 2 ? 'md:order-2' : ''}`}
            >
              <Mockup id={project.id} />
            </div>
            <div>
              <h3 className="text-3xl font-bold">{project.title}</h3>
              <p className="mt-1 text-sm font-semibold text-green">{project.tag} · konsep</p>
              <p className="mt-3 max-w-sm text-muted">{project.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
