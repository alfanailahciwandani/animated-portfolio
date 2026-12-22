import { steps } from '../content'

export function Process() {
  return (
    <section id="proses" className="relative bg-paper">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-10 lg:py-32">
        <h2 className="poster text-5xl lg:text-7xl">Dari ngobrol sampai online</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true" className="poster block text-7xl text-green lg:text-8xl">
                {i + 1}
              </span>
              <h3 className="mt-4 text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 max-w-xs text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
