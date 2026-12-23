import type { CSSProperties } from 'react'
import { profile, ui } from '../content'
import { useLang } from '../lib/lang'

const mono = { stage: '#000', accent: '#fff' }

/** 6281234567890 menjadi +62 812-3456-7890. */
const readable = (number: string) => number.replace(/^62(\d{3})(\d{4})(\d+)$/, '+62 $1-$2-$3')

export function Contact({ theme = mono }: { theme?: { stage: string; accent: string } }) {
  const { t } = useLang()
  return (
    <footer id="kontak" className="stage relative" style={{ '--stage': theme.stage, '--accent': theme.accent } as CSSProperties}>
      <div className="mx-auto max-w-[88rem] px-5 pb-8 pt-20 sm:px-10 lg:pt-32">
        <h2 className="poster text-[clamp(3.2rem,10vw,9rem)]">{t(ui.contactTitle)}</h2>
        <p className="mt-6 max-w-md text-lg text-white/85">
          {t(ui.contactText)}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a className="button button-accent" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
            {t(ui.whatsapp)}
            <span className="sr-only"> {t(ui.newTab)}</span>
          </a>
          <p className="select-all text-lg font-semibold">{readable(profile.whatsapp)}</p>
        </div>
        <p className="mt-20 text-sm text-white/70">
          © {new Date().getFullYear()} {profile.name}. {t(ui.concept)}
        </p>
      </div>
    </footer>
  )
}
