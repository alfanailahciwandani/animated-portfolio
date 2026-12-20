import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Fragment, useRef } from 'react'
import { profile, projects } from '../content'
import { Icon, type IconName } from './Icon'
import { Phone } from './Phone'

const words = ['Website', 'yang', 'hidup,', 'cepat,', 'dan', 'mendatangkan', 'klien.']

// Di HP ikon berada di atas judul dan di bawah tombol, di layar lebar mengelilingi judul.
const floating: { name: IconName; position: string; tone: string }[] = [
  { name: 'browser', position: 'left-[6%] top-[3%] sm:left-[12%] sm:top-[14%]', tone: 'bg-lime text-ink' },
  { name: 'cart', position: 'left-[30%] top-[9%] sm:left-[6%] sm:top-[44%]', tone: 'bg-white text-green' },
  { name: 'calendar', position: 'left-[56%] top-[2%] sm:left-[17%] sm:top-[66%]', tone: 'bg-green text-white' },
  { name: 'chat', position: 'left-[80%] top-[8%] sm:left-[82%] sm:top-[12%]', tone: 'bg-ink text-lime' },
  { name: 'chart', position: 'left-[5%] top-[61%] sm:left-[89%] sm:top-[42%]', tone: 'bg-lime text-ink' },
  { name: 'code', position: 'left-[82%] top-[61%] sm:left-[79%] sm:top-[65%]', tone: 'bg-white text-green' },
]

function Floating({ item, index, progress }: { item: (typeof floating)[number]; index: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const start = 0.08 + index * 0.04
  // Seluruh lapisan mengecil ke arah layar HP, jadi ikonnya seperti tersedot masuk.
  const scale = useTransform(progress, [start, start + 0.4], [1, 0.12])
  const opacity = useTransform(progress, [start + 0.28, start + 0.4], [1, 0])
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={reduce ? undefined : { scale, opacity, transformOrigin: '50% 62%' }}
    >
      <motion.div
        className={`absolute grid size-12 place-items-center rounded-2xl shadow-[0_12px_24px_-12px_rgba(16,35,28,0.45)] sm:size-16 ${item.position} ${item.tone}`}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{
          delay: 0.4 + index * 0.08,
          y: { duration: 4 + (index % 3), repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <Icon name={item.name} className="size-6 sm:size-8" />
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35], [1, 0])
  const textY = useTransform(scrollYProgress, [0.1, 0.35], ['0vh', '-8vh'])
  const textVisibility = useTransform(textOpacity, (value) => (value === 0 ? 'hidden' : 'visible'))
  const phoneY = useTransform(scrollYProgress, [0, 0.6], ['0vh', '-56vh'])

  return (
    <header>
      <nav aria-label="Utama" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-5">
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

      <div ref={ref} className={reduce ? '' : 'h-[200vh]'}>
        <div className={reduce ? 'relative min-h-[60rem] overflow-hidden' : 'sticky top-0 h-svh min-h-[34rem] overflow-hidden'}>
          {floating.map((item, i) => (
            <Floating key={item.name} item={item} index={i} progress={scrollYProgress} />
          ))}

          <motion.div
            className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-[14svh] text-center"
            style={reduce ? undefined : { opacity: textOpacity, y: textY, visibility: textVisibility }}
          >
            <h1 className="text-[clamp(2.25rem,min(9vw,9svh),4.75rem)] font-extrabold leading-[1.02]">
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
            <a
              href="#kontak"
              className="mt-7 inline-block rounded-full bg-green px-8 py-4 font-semibold text-white transition-colors hover:bg-ink"
            >
              Mulai proyek
            </a>
          </motion.div>

          <motion.div
            className="absolute inset-x-0 top-[70%] flex justify-center"
            style={reduce ? undefined : { y: phoneY }}
          >
            <Phone className="h-[34rem] max-h-[76svh] w-64 sm:w-72">
              <p className="font-display text-2xl font-bold leading-tight">Contoh desain</p>
              {projects.map((project) => (
                <div key={project.id} className="rounded-2xl bg-paper p-4">
                  <p className="font-display font-bold">{project.title}</p>
                  <p className="text-xs text-muted">{project.tag}</p>
                </div>
              ))}
              <div className="rounded-2xl bg-lime p-4 text-sm font-semibold">Konsultasi awal gratis</div>
            </Phone>
          </motion.div>
        </div>
      </div>
    </header>
  )
}
