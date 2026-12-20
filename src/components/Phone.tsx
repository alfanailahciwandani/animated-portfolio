import type { ReactNode } from 'react'

export function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-[2.5rem] bg-ink p-2 shadow-[0_32px_64px_-24px_rgba(16,35,28,0.55)] ${className}`}
    >
      <div className="relative h-full overflow-hidden rounded-[2rem] bg-white">
        <span className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <div className="flex h-full flex-col gap-3 p-4 pt-11">{children}</div>
      </div>
    </div>
  )
}
