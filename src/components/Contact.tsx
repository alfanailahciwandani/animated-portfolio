import { useState, type CSSProperties } from 'react'
import { profile, projects } from '../content'

export function Contact({ whatsapp = profile.whatsapp, theme = projects[0] }: { whatsapp?: string; theme?: { stage: string; accent: string } }) {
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
        <h2 className="poster text-[clamp(3.2rem,10vw,9rem)]">Ceritakan websitemu</h2>
        <p className="mt-6 max-w-md text-lg text-white/85">
          Kirim gambaran usahamu dan contoh website yang kamu suka. Konsultasi awal gratis, tanpa kewajiban lanjut.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {whatsapp && (
            <a className="button button-accent" href={`https://wa.me/${whatsapp}`}>
              Chat WhatsApp
            </a>
          )}
          <a className={`button ${whatsapp ? 'button-line' : 'button-accent'}`} href={`mailto:${profile.email}`}>
            Kirim email
          </a>
          <button type="button" className="button button-line" onClick={copy}>
            <span aria-live="polite">{copied ? 'Alamat tersalin' : 'Salin alamat email'}</span>
          </button>
        </div>
        <p className="mt-6 select-all break-all text-white/85">{profile.email}</p>
        <p className="mt-20 text-sm text-white/70">
          © {new Date().getFullYear()} {profile.name}. Website di halaman karya adalah proyek konsep dengan perusahaan dan data fiktif.
        </p>
      </div>
    </footer>
  )
}
