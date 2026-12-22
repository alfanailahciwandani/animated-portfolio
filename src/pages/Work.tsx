import type { CSSProperties } from 'react'
import { Contact } from '../components/Contact'
import { profile, projects, type Project } from '../content'
import { Link, useTitle } from '../lib/router'

export function Work({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  useTitle(`${project.name}, karya ${profile.shortName}`)
  return (
    <>
      <main tabIndex={-1} className="bg-paper" key={project.id}>
        <section className="stage" style={{ '--stage': project.stage, '--accent': project.accent } as CSSProperties}>
          <div className="mx-auto max-w-[88rem] px-5 pt-28 sm:px-10 lg:pt-40">
            <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end">
              <div>
                <p className="text-lg" style={{ color: project.accent }}>
                  {project.category}
                </p>
                <h1 className="poster mt-2 text-[clamp(3.4rem,10vw,9rem)]">{project.name}</h1>
              </div>
              <div>
                <p className="max-w-lg text-xl leading-snug text-white/90">{project.summary}</p>
                <a href={project.url} target="_blank" rel="noreferrer" className="button button-accent mt-6">
                  Buka websitenya
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </div>
            </div>
            <div className="mt-12 grid items-end gap-6 lg:mt-20 lg:grid-cols-[1fr_17rem] lg:gap-10">
              <div
                tabIndex={0}
                role="region"
                aria-label={`Halaman depan ${project.name}, bisa digulir`}
                className="h-[62vw] max-h-[44rem] overflow-y-auto rounded-t-lg bg-white"
              >
                <img
                  src={`/karya/${project.id}-halaman.webp`}
                  alt={`Halaman depan website ${project.name} dari atas sampai bawah`}
                  width={1120}
                  height={project.pageHeight}
                  className="h-auto w-full"
                />
              </div>
              <img
                src={`/karya/${project.id}-hp.webp`}
                alt={`Website ${project.name} di layar HP`}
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
              <div key={fact.label}>
                <dt className="text-muted">{fact.label}</dt>
                <dd className="mt-1 text-xl font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-muted">Proyek konsep. Perusahaan, orang, dan datanya fiktif.</p>

          <h2 className="poster mt-20 text-5xl lg:mt-32 lg:text-7xl">Yang bisa kamu coba</h2>
          <ul className="mt-10 space-y-16 lg:mt-16 lg:space-y-28">
            {project.features.map((feature) => (
              <li key={feature.title} className="grid gap-6 lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-12">
                <img
                  src={`/karya/${feature.image}.webp`}
                  alt={feature.alt}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  className="h-auto w-full rounded-lg"
                />
                <div>
                  <h3 className="text-3xl font-bold leading-tight tracking-tight">{feature.title}</h3>
                  <p className="mt-3 max-w-md text-lg text-muted">{feature.text}</p>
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
              Karya berikutnya
            </span>
            <span className="poster text-5xl lg:text-8xl">{next.name}</span>
          </span>
        </Link>
      </main>
      <Contact theme={{ stage: '#17171f', accent: project.accent }} />
    </>
  )
}
