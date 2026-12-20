import { motion } from 'motion/react'
import { Fragment } from 'react'
import { profile } from '../content'

const words = ['Website', 'yang', 'hidup,', 'cepat,', 'dan', 'mendatangkan', 'klien.']

const blobs = [
  { className: 'left-[-10%] top-[5%] bg-amber', duration: 11 },
  { className: 'right-[-10%] bottom-[0%] bg-mint', duration: 14 },
]

export function Hero() {
  return (
    <header className="relative flex min-h-screen items-center overflow-hidden px-6">
      {blobs.map((blob) => (
        <motion.div
          key={blob.className}
          aria-hidden="true"
          className={`absolute size-80 rounded-full opacity-25 blur-3xl ${blob.className}`}
          animate={{ x: [0, 60, -30, 0], y: [0, -50, 40, 0] }}
          transition={{ duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div className="relative mx-auto w-full max-w-5xl">
        <p className="mb-4 font-medium text-mint">{profile.name} · Web Developer Freelance</p>
        <h1 className="text-4xl font-extrabold leading-tight sm:text-7xl">
          {words.map((word, i) => (
            <Fragment key={word}>
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 120 }}
              >
                {word}
              </motion.span>{' '}
            </Fragment>
          ))}
        </h1>
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <motion.a
            href="#kontak"
            className="inline-block rounded-full bg-amber px-8 py-4 font-semibold text-ink"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            Mulai proyek
          </motion.a>
        </motion.div>
      </div>
    </header>
  )
}
