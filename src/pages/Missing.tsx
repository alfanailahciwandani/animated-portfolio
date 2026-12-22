import type { CSSProperties } from 'react'
import { projects } from '../content'
import { Link, useTitle } from '../lib/router'

export function Missing() {
  useTitle('Halaman tidak ditemukan')
  return (
    <main
      tabIndex={-1}
      className="stage grid min-h-svh content-center px-5 sm:px-10"
      style={{ '--stage': projects[2].stage, '--accent': projects[2].accent } as CSSProperties}
    >
      <h1 className="poster text-6xl lg:text-8xl">Halaman ini tidak ada</h1>
      <p className="mt-4 text-lg text-white/85">Alamatnya mungkin salah ketik. Semua karya bisa dibuka dari daftar.</p>
      <Link href="/karya" className="button button-accent mt-8 justify-self-start">
        Lihat karya
      </Link>
    </main>
  )
}
