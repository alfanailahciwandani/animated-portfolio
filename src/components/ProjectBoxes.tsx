import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { projects, ui, type Project } from '../content'
import { useLang } from '../lib/lang'
import { Link } from '../lib/router'

function Box({ project }: { project: Project }) {
  const { t } = useLang()
  const ref = useRef<HTMLLIElement>(null)
  const [on, setOn] = useState(false)

  // Layar sentuh tidak punya kursor: kotak berwarna saat berada di tengah layar.
  useEffect(() => {
    if (!window.matchMedia?.('(hover: none)').matches) return
    const watch = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), { rootMargin: '-49% 0px -49% 0px' })
    watch.observe(ref.current!)
    return () => watch.disconnect()
  }, [])

  // Warna menyebar dari titik kursor masuk dan surut ke titik kursor keluar.
  function point(event: PointerEvent, next: boolean) {
    if (event.pointerType !== 'mouse') return
    const box = ref.current!.getBoundingClientRect()
    ref.current!.style.setProperty('--x', `${event.clientX - box.left}px`)
    ref.current!.style.setProperty('--y', `${event.clientY - box.top}px`)
    setOn(next)
  }

  return (
    <li
      ref={ref}
      data-on={on}
      className="box"
      style={{ '--stage': project.stage, '--accent': project.accent } as CSSProperties}
      onPointerEnter={(event) => point(event, true)}
      onPointerLeave={(event) => point(event, false)}
    >
      <Link
        href={`/karya/${project.id}`}
        className="flex h-full flex-col focus-visible:-outline-offset-8"
        onFocus={(event) => event.currentTarget.matches(':focus-visible') && setOn(true)}
        onBlur={() => setOn(false)}
      >
        <span aria-hidden="true" className="box-flood" />
        <div className="relative p-6 lg:p-5 xl:p-6">
          <p className="box-category font-semibold lg:max-xl:min-h-[3em]">{t(project.category)}</p>
          <h3 className="poster mt-2 text-[2.75rem] lg:min-h-[1.9em] lg:max-w-[4.1em] lg:text-[min(2.35vw,2.4rem)]">{project.name}</h3>
          <div className="box-more">
            <p className="box-text max-w-sm pt-3 leading-snug">{t(project.need.text)}</p>
          </div>
        </div>
        <div aria-hidden="true" className="relative mt-auto h-72 sm:h-96 lg:mt-0 lg:h-auto lg:min-h-0 lg:flex-1">
          <div className="box-page">
            <img src={`/karya/${project.id}-halaman.webp`} alt="" width={1120} height={project.pageHeight} loading="lazy" />
          </div>
          <img className="box-phone" src={`/karya/${project.id}-hp.webp`} alt="" width={660} height={1428} loading="lazy" />
        </div>
      </Link>
    </li>
  )
}

/** Semua proyek dalam satu layar. */
export function ProjectBoxes() {
  const { t } = useLang()
  return (
    <section className="bg-[#161616] text-white">
      <div className="mx-auto flex max-w-[88rem] flex-col px-5 py-16 sm:px-10 lg:h-svh lg:max-h-[64rem] lg:min-h-[42rem] lg:py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="poster text-5xl lg:text-6xl">{t(ui.selected)}</h2>
          <Link href="/karya" className="button button-line">
            {t(ui.seeWorks)}
          </Link>
        </div>
        <ul className="flex flex-col gap-4 lg:min-h-0 lg:flex-1 lg:flex-row">
          {projects.map((project) => (
            <Box key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </section>
  )
}
