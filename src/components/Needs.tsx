import type { CSSProperties } from 'react'
import { projects, ui } from '../content'
import { useLang } from '../lib/lang'
import { Link } from '../lib/router'

/** Tiap panel menempel di atas layar, lalu tertutup panel berikutnya. */
// Halaman depan hitam putih: tiap panel sedikit lebih terang dari sebelumnya.
const shades = ['#161616', '#262626', '#383838']

export function Needs() {
  const { t } = useLang()
  return (
    <section aria-label={t(ui.needs)}>
      {projects.map((project, i) => (
        <div
          key={project.id}
          className="stage top-0 lg:sticky"
          style={{ '--stage': shades[i % shades.length], '--accent': '#fff' } as CSSProperties}
        >
          <div className="mx-auto grid max-w-[88rem] items-center gap-8 px-5 py-16 sm:px-10 lg:min-h-svh lg:grid-cols-[5fr_8fr] lg:gap-16">
            <div>
              <h2 className="poster text-5xl lg:text-7xl">{t(project.need.title)}</h2>
              <p className="mt-5 max-w-md text-lg text-white/85">{t(project.need.text)}</p>
              <Link href={`/karya/${project.id}`} className="button button-accent mt-7">
                {t(ui.view)} {project.name}
              </Link>
            </div>
            <img
              src={`/karya/${project.need.image}.webp`}
              alt={t(project.need.alt)}
              width={1600}
              height={1000}
              loading="lazy"
              className="h-auto w-full rounded-lg grayscale transition-[filter] duration-500 hover:grayscale-0"
            />
          </div>
        </div>
      ))}
    </section>
  )
}
