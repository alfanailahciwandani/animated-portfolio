import type { ReactNode } from 'react'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <h2 className="mb-10 text-4xl font-extrabold sm:text-5xl">{title}</h2>
      {children}
    </section>
  )
}
