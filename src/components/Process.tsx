import { steps } from '../content'
import { Section } from './Section'

export function Process() {
  return (
    <Section id="proses" title="Proses kerja">
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title}>
            <span className="inline-grid size-10 place-items-center rounded-full bg-lime font-display font-bold">
              {i + 1}
            </span>
            <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
            <p className="mt-2 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
