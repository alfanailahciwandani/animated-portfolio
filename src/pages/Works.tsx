import type { CSSProperties } from 'react'
import { Contact } from '../components/Contact'
import { PageWindow } from '../components/PageWindow'
import { profile, projects, ui } from '../content'
import { useLang } from '../lib/lang'
import { Link, useTitle } from '../lib/router'

export function Works() {
  const { t } = useLang()
  useTitle(`${t(ui.works)}, ${profile.shortName}`)
  return (
    <>
      <main tabIndex={-1} className="stage" style={{ '--stage': '#000' } as CSSProperties}>
        <div className="mx-auto max-w-[88rem] px-5 pb-20 pt-32 sm:px-10 lg:pb-32 lg:pt-44">
          <div className="grid items-end gap-6 lg:grid-cols-[auto_minmax(18rem,26rem)] lg:justify-between">
            <h1 className="text-[clamp(3.6rem,13.5vw,12rem)] font-extrabold leading-[0.78] tracking-[-0.05em] [font-stretch:112%]">
              {t(ui.works)}
            </h1>
            <p className="max-w-md text-lg text-white/80">
              {t(ui.worksText)}
            </p>
          </div>
          <ul className="mt-14 grid gap-x-6 gap-y-12 lg:mt-24 lg:grid-cols-2 lg:gap-y-20">
            {projects.map((project, i) => (
              <li key={project.id} className={i % 3 === 0 ? 'lg:col-span-2' : ''}>
                <Link href={`/karya/${project.id}`} className="group block">
                  <div className="stage rounded-2xl p-4 sm:p-10 lg:p-14" style={{ '--stage': project.stage } as CSSProperties}>
                    <PageWindow project={project} className={i % 3 === 0 ? 'aspect-[16/10] lg:aspect-[2/1]' : 'aspect-[16/10]'} />
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h2 className="text-3xl font-bold tracking-tight underline-offset-8 group-hover:underline lg:text-4xl">{project.name}</h2>
                    <p className="text-lg" style={{ color: project.accent }}>
                      {t(project.category)}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Contact />
    </>
  )
}
