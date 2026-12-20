import { motion } from 'motion/react'
import { profile } from '../content'
import { Section } from './Section'

export function Contact() {
  return (
    <Section id="kontak" title="Punya ide website?">
      <p className="mb-8 max-w-xl text-muted">
        Ceritakan kebutuhanmu. Konsultasi awal gratis, tanpa kewajiban lanjut.
      </p>
      <motion.a
        href={`mailto:${profile.email}`}
        className="inline-block rounded-full bg-mint px-8 py-4 font-semibold text-ink"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
      >
        Kirim email
      </motion.a>
      <footer className="mt-24 text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </Section>
  )
}
