import { useState, type CSSProperties } from 'react'
import { profile, ui } from '../content'
import { useLang } from '../lib/lang'

const mono = { stage: '#000', accent: '#fff' }

export function Contact({ whatsapp = profile.whatsapp, theme = mono }: { whatsapp?: string; theme?: { stage: string; accent: string } }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Alamatnya tetap terlihat dan bisa disalin sendiri.
    }
  }

  return (
    <footer id="kontak" className="stage relative" style={{ '--stage': theme.stage, '--accent': theme.accent } as CSSProperties}>
      <div className="mx-auto max-w-[88rem] px-5 pb-8 pt-20 sm:px-10 lg:pt-32">
        <h2 className="poster text-[clamp(3.2rem,10vw,9rem)]">{t(ui.contactTitle)}</h2>
        <p className="mt-6 max-w-md text-lg text-white/85">
          {t(ui.contactText)}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {whatsapp && (
            <a className="button button-accent" href={`https://wa.me/${whatsapp}`}>
              {t(ui.whatsapp)}
            </a>
          )}
          <a className={`button ${whatsapp ? 'button-line' : 'button-accent'}`} href={`mailto:${profile.email}`}>
            {t(ui.email)}
          </a>
          <button type="button" className="button button-line" onClick={copy}>
            <span aria-live="polite">{t(copied ? ui.copied : ui.copy)}</span>
          </button>
        </div>
        <p className="mt-6 select-all break-all text-white/85">{profile.email}</p>
        <p className="mt-20 text-sm text-white/70">
          © {new Date().getFullYear()} {profile.name}. {t(ui.concept)}
        </p>
      </div>
    </footer>
  )
}
