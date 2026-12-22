import type { Project } from '../content'

/** Halaman depan sebuah website, dari atas sampai bawah, di dalam bingkai. */
export function PageWindow({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <div className={`window window-hover rounded-lg ${className}`}>
      <img src={`/karya/${project.id}-halaman.webp`} alt="" width={1120} height={project.pageHeight} loading="lazy" />
    </div>
  )
}
