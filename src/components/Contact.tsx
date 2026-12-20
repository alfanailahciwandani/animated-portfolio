import { profile } from '../content'

const button = 'inline-block rounded-full px-8 py-4 font-semibold transition-colors'

export function Contact({ whatsapp = profile.whatsapp }: { whatsapp?: string }) {
  return (
    <section id="kontak" className="mt-16 bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-extrabold sm:text-6xl">Punya ide website?</h2>
        <p className="mt-4 max-w-xl text-paper/80">
          Ceritakan kebutuhanmu. Konsultasi awal gratis, tanpa kewajiban lanjut.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          {whatsapp && (
            <a className={`${button} bg-lime text-ink hover:bg-white`} href={`https://wa.me/${whatsapp}`}>
              Chat WhatsApp
            </a>
          )}
          <a
            className={`${button} ${whatsapp ? 'border border-paper/40 hover:bg-paper hover:text-ink' : 'bg-lime text-ink hover:bg-white'}`}
            href={`mailto:${profile.email}`}
          >
            Kirim email
          </a>
        </div>
        <p className="mt-6 text-paper/80">
          Atau salin alamatnya: <span className="select-all break-all font-semibold text-paper">{profile.email}</span>
        </p>
        <footer className="mt-20 text-sm text-paper/70">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    </section>
  )
}
