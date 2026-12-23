import type { CSSProperties } from 'react'
import { Contact } from '../components/Contact'
import { profile, projects, ui, type Project } from '../content'
import { useLang } from '../lib/lang'
import { Link, useTitle } from '../lib/router'

export function Work({ project }: { project: Project }) {
  const { t } = useLang()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  useTitle(`${project.name}, ${t(ui.works)} ${profile.name}`)
  return (
    <>
      <main tabIndex={-1} className="bg-paper" key={project.id}>
        <section className="stage" style={{ '--stage': project.stage, '--accent': project.accent } as CSSProperties}>
          <div className="mx-auto max-w-[88rem] px-5 pt-28 sm:px-10 lg:pt-40">
            <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end">
              <div>
                <p className="text-lg" style={{ color: project.accent }}>
                  {t(project.category)}
                </p>
                <h1 className="poster mt-2 text-[clamp(3.4rem,10vw,9rem)]">{project.name}</h1>
              </div>
              <div>
                <p className="max-w-lg text-xl leading-snug text-white/90">{t(project.summary)}</p>
                {project.url && (
                  <a href={project.url} target="_blank" rel="noreferrer" className="button button-accent mt-6">
                    {t(ui.visit)}
                    <span className="sr-only"> {t(ui.newTab)}</span>
                  </a>
                )}
              </div>
            </div>
            <div className="mt-12 grid items-end gap-6 lg:mt-20 lg:grid-cols-[1fr_17rem] lg:gap-10">
              <div
                tabIndex={0}
                role="region"
                aria-label={`${t(project.screens ? ui.screensScroll : ui.homepageOf)} ${project.name}`}
                className="h-[62vw] max-h-[44rem] overflow-y-auto rounded-t-lg bg-white"
              >
                <img
                  src={`/karya/${project.id}-halaman.webp`}
                  alt={`${t(project.screens ? ui.screensOf : ui.fullPage)} ${project.name}`}
                  width={1120}
                  height={project.pageHeight}
                  className="h-auto w-full"
                />
              </div>
              <img
                src={`/karya/${project.id}-hp.webp`}
                alt={`${t(ui.onPhone)} ${project.name}`}
                width={660}
                height={1428}
                className="hidden h-auto w-full rounded-t-[1.75rem] lg:block"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-10 lg:py-28">
          <dl className="grid gap-6 sm:grid-cols-3">
            {project.facts.map((fact) => (
              <div key={fact.label.en}>
                <dt className="text-muted">{t(fact.label)}</dt>
                <dd className="mt-1 text-xl font-semibold">{t(fact.value)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-muted">{t(ui.conceptOne)}</p>

          <h2 className="poster mt-20 text-5xl lg:mt-32 lg:text-7xl">{t(ui.features)}</h2>
          <ul className="mt-10 space-y-16 lg:mt-16 lg:space-y-28">
            {project.features.map((feature) => (
              <li key={feature.title.en} className="grid gap-6 lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-12">
                <img
                  src={`/karya/${feature.image}.webp`}
                  alt={t(feature.alt)}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  className="h-auto w-full rounded-lg"
                />
                <div>
                  <h3 className="text-3xl font-bold leading-tight tracking-tight">{t(feature.title)}</h3>
                  <p className="mt-3 max-w-md text-lg text-muted">{t(feature.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/karya/${next.id}`}
          className="stage block focus-visible:-outline-offset-8"
          style={{ '--stage': next.stage } as CSSProperties}
        >
          <span className="mx-auto flex max-w-[88rem] flex-wrap items-baseline justify-between gap-4 px-5 py-14 sm:px-10 lg:py-20">
            <span className="text-lg" style={{ color: next.accent }}>
              {t(ui.next)}
            </span>
            <span className="poster text-5xl lg:text-8xl">{next.name}</span>
          </span>
        </Link>
      </main>
      <Contact theme={{ stage: '#000', accent: project.accent }} />
    </>
  )
}
