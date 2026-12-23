import type { CSSProperties } from 'react'
import { ui } from '../content'
import { useLang } from '../lib/lang'
import { Link, useTitle } from '../lib/router'

export function Missing() {
  const { t } = useLang()
  useTitle(t(ui.missingTitle))
  return (
    <main
      tabIndex={-1}
      className="stage grid min-h-svh content-center px-5 sm:px-10"
      style={{ '--stage': '#000', '--accent': '#fff' } as CSSProperties}
    >
      <h1 className="poster text-6xl lg:text-8xl">{t(ui.missingTitle)}</h1>
      <p className="mt-4 text-lg text-white/85">{t(ui.missingText)}</p>
      <Link href="/karya" className="button button-accent mt-8 justify-self-start">
        {t(ui.seeWorks)}
      </Link>
    </main>
  )
}
