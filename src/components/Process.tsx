import { steps, ui } from '../content'
import { useLang } from '../lib/lang'

export function Process() {
  const { t } = useLang()
  return (
    <section id="proses" className="relative bg-paper">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-10 lg:py-32">
        <h2 className="poster text-5xl lg:text-7xl">{t(ui.processTitle)}</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <li key={step.title.en}>
              <span aria-hidden="true" className="poster block text-7xl lg:text-8xl">
                {i + 1}
              </span>
              <h3 className="mt-4 text-2xl font-bold">{t(step.title)}</h3>
              <p className="mt-2 max-w-xs text-muted">{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
