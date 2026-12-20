import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { profile } from '../content'

const button = 'inline-block rounded-full px-8 py-4 font-semibold transition-colors'

export function Contact({ whatsapp = profile.whatsapp }: { whatsapp?: string }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const pathLength = useTransform(scrollYProgress, [0.1, 0.95], [0.05, 1])

  return (
    <section ref={ref} id="kontak" className="relative mt-16 overflow-hidden bg-ink text-paper">
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full text-lime"
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <motion.path
          d="M-80 420 C 120 620, 340 560, 300 340 C 260 120, 440 20, 560 190 C 700 400, 520 620, 800 560 C 1090 500, 780 90, 990 80 C 1150 70, 1110 330, 1300 300"
          stroke="currentColor"
          strokeWidth="46"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength }}
        />
      </svg>
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-4 text-ink md:grid-cols-[3fr_2fr]">
          <div className="rounded-[2rem] bg-paper p-8 sm:p-12">
            <h2 className="text-4xl font-extrabold sm:text-6xl">Punya ide website?</h2>
            <p className="mt-4 max-w-md text-muted">
              Ceritakan kebutuhanmu. Konsultasi awal gratis, tanpa kewajiban lanjut.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {whatsapp && (
                <a className={`${button} bg-green text-white hover:bg-ink`} href={`https://wa.me/${whatsapp}`}>
                  Chat WhatsApp
                </a>
              )}
              <a
                className={`${button} ${whatsapp ? 'border border-ink/30 hover:bg-ink hover:text-paper' : 'bg-green text-white hover:bg-ink'}`}
                href={`mailto:${profile.email}`}
              >
                Kirim email
              </a>
            </div>
          </div>
          <div className="flex flex-col justify-end rounded-[2rem] bg-white p-8">
            <p className="text-muted">Atau salin alamatnya:</p>
            <p className="mt-2 select-all break-all font-display text-xl font-bold">{profile.email}</p>
          </div>
        </div>
        <footer className="mt-16 inline-block rounded-full bg-ink px-4 py-2 text-sm text-paper/80">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    </section>
  )
}
