import type { CSSProperties } from 'react'
import { projects } from '../content'
import { Link } from '../lib/router'

/** Tiap panel menempel di atas layar, lalu tertutup panel berikutnya. */
export function Needs() {
  return (
    <section aria-label="Website yang bisa aku buatkan">
      {projects.map((project) => (
        <div
          key={project.id}
          className="stage top-0 lg:sticky"
          style={{ '--stage': project.stage, '--accent': project.accent } as CSSProperties}
        >
          <div className="mx-auto grid max-w-[88rem] items-center gap-8 px-5 py-16 sm:px-10 lg:min-h-svh lg:grid-cols-[5fr_8fr] lg:gap-16">
            <div>
              <h2 className="poster text-5xl lg:text-7xl">{project.need.title}</h2>
              <p className="mt-5 max-w-md text-lg text-white/85">{project.need.text}</p>
              <Link href={`/karya/${project.id}`} className="button button-accent mt-7">
                Lihat {project.name}
              </Link>
            </div>
            <img
              src={`/karya/${project.need.image}.webp`}
              alt={project.need.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className="h-auto w-full rounded-lg"
            />
          </div>
        </div>
      ))}
    </section>
  )
}
