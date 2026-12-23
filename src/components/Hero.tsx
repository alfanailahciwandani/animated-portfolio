import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { profile, projects, ui } from '../content'
import { useLang } from '../lib/lang'
import { Link, navigate } from '../lib/router'
import { createSheets, type Sheets } from '../lib/sheets'

const TURN = 5500

export function Hero() {
  const { t } = useLang()
  const canvas = useRef<HTMLCanvasElement>(null)
  const sheets = useRef<Sheets | null>(null)
  // Saat kursor di atas lembaran, rak diam supaya lembarannya tidak lari dari kursor.
  const still = useRef(false)
  const calm = useReducedMotion() === true
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [flat, setFlat] = useState(false)

  useEffect(() => {
    const items = projects.map((p) => ({ image: `/karya/${p.id}-lembar.webp`, stage: '#000000' }))
    const made = createSheets(canvas.current!, items, calm)
    sheets.current = made
    setFlat(!made)
    return () => made?.destroy()
  }, [calm])

  useEffect(() => sheets.current?.setActive(active, !still.current), [active, calm])
  useEffect(() => sheets.current?.setColored(held ? active : -1), [held, active, calm])
  useEffect(() => sheets.current?.setPlaying(playing), [playing, calm])

  useEffect(() => {
    if (calm || held || !playing) return
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % projects.length), TURN)
    return () => window.clearTimeout(timer)
  }, [active, calm, held, playing])

  function hit(event: PointerEvent | React.MouseEvent) {
    const box = canvas.current!.getBoundingClientRect()
    return sheets.current?.pick((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height) ?? -1
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    const index = hit(event)
    canvas.current!.style.cursor = index < 0 ? '' : 'pointer'
    setHeld(index >= 0)
    still.current = index >= 0
    if (index >= 0) setActive(index)
  }

  return (
    <section
      className="stage relative isolate flex min-h-[46rem] flex-col overflow-hidden h-svh lg:min-h-[40rem]"
      style={{ '--stage': '#000', '--accent': '#fff' } as CSSProperties}
    >
      {flat ? (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[45%] flex gap-4 overflow-hidden px-5 lg:left-1/2 lg:top-0">
          {projects.map((p) => (
            <img key={p.id} src={`/karya/${p.id}-lembar.webp`} alt="" className="w-1/3 shrink-0 self-start grayscale" />
          ))}
        </div>
      ) : (
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="sheets absolute inset-x-0 bottom-0 top-[25rem] -z-10 h-[calc(100%-25rem)] w-full lg:top-0 lg:h-full"
          onPointerMove={move}
          onPointerLeave={() => {
            still.current = false
            setHeld(false)
          }}
          onClick={(event) => {
            const index = hit(event)
            if (index >= 0) navigate(`/karya/${projects[index].id}`)
          }}
        />
      )}

      <div className="pointer-events-none mx-auto flex w-full max-w-[88rem] flex-1 flex-col px-5 pb-6 pt-32 sm:px-10 sm:pt-28 sm:pb-10 lg:justify-end lg:pt-28">
        <div className="lg:max-w-[34rem]">
          <h1 className="poster text-[clamp(2.7rem,min(11.5vw,10svh),5.6rem)] lg:text-[min(4.6vw,5.25rem,12svh)]">
            <span className="block">{profile.name}</span> <span className="block">{t(ui.role)}</span>
          </h1>
          <p className="mt-4 max-w-[26rem] text-lg leading-snug text-white/85 lg:mt-6 lg:max-w-[min(26rem,29vw)] xl:text-xl">
            {t(ui.intro)}
          </p>
          <div className="pointer-events-auto mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link href="/karya" className="button button-accent">
              {t(ui.seeWorks)}
            </Link>
            <Link href="#kontak" className="button button-line">
              {t(ui.contactMe)}
            </Link>
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 lg:mt-14">
          <ul className="pointer-events-auto text-2xl leading-none sm:text-3xl" onPointerLeave={() => setHeld(false)}>
            {projects.map((p, i) => (
              <li key={p.id}>
                <Link
                  href={`/karya/${p.id}`}
                  data-active={i === active}
                  className="index-link inline-block py-1.5"
                  onPointerEnter={() => {
                    setHeld(true)
                    setActive(i)
                  }}
                  onFocus={() => {
                    setHeld(true)
                    setActive(i)
                  }}
                  onBlur={() => setHeld(false)}
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          {!calm && !flat && (
            <button
              type="button"
              aria-label={t(playing ? ui.pause : ui.play)}
              onClick={() => setPlaying(!playing)}
              className="pointer-events-auto grid size-12 shrink-0 place-items-center rounded-full bg-[var(--stage)] text-white hover:bg-white hover:text-ink"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor">
                <path d={playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5l11 7-11 7z'} />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
