import { motion } from 'motion/react'
import { Fragment } from 'react'
import { profile } from '../content'
import { Mockup, type MockupId } from './Mockup'

const words = ['Website', 'yang', 'hidup,', 'cepat,', 'dan', 'mendatangkan', 'klien.']

const stack: { id: MockupId; className: string; rotate: number }[] = [
  { id: 'kasir', className: 'left-0 top-0 w-[72%]', rotate: -7 },
  { id: 'klinik', className: 'right-0 top-[16%] w-[68%]', rotate: 6 },
  { id: 'kopi', className: 'bottom-0 left-[10%] w-[74%]', rotate: -2 },
]

export function Hero() {
  return (
    <header className="mx-auto max-w-6xl px-6">
      <nav aria-label="Utama" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6">
        <a href="#" className="font-display text-lg font-bold">
          {profile.name}
        </a>
        <ul className="flex gap-5 text-sm">
          {['Project', 'Layanan', 'Kontak'].map((label) => (
            <li key={label}>
              <a className="underline-offset-4 hover:underline" href={`#${label.toLowerCase()}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid items-center gap-12 py-12 lg:min-h-[80vh] lg:grid-cols-[6fr_5fr]">
        <div>
          <h1 className="text-[clamp(2.25rem,10vw,4.75rem)] font-extrabold leading-[1.02]">
            {words.map((word, i) => (
              <Fragment key={word}>
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: '0.5em' }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Aku merancang dan membangun landing page, website bisnis, dan aplikasi web.
          </p>
          <a
            href="#kontak"
            className="mt-8 inline-block rounded-full bg-green px-8 py-4 font-semibold text-white transition-colors hover:bg-ink"
          >
            Mulai proyek
          </a>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
          {stack.map((item, i) => (
            <motion.div
              key={item.id}
              className={`absolute ${item.className}`}
              initial={{ opacity: 0, y: 80, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: item.rotate }}
              transition={{ delay: 0.3 + i * 0.18, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Mockup id={item.id} />
            </motion.div>
          ))}
        </div>
      </div>
    </header>
  )
}
