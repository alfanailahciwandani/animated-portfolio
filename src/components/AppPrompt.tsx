import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { profile } from '../content'

type View = 'install' | 'steps' | 'notify' | 'done' | 'denied' | null
type InstallEvent = Event & { prompt?: () => Promise<unknown> }

const DELAY = 2500
const primary = 'rounded-full bg-green px-6 py-3 font-semibold text-white transition-colors hover:bg-ink'

function isStandalone() {
  return (
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

function isIos() {
  // iPad mengaku sebagai Mac, jadi dibedakan lewat layar sentuhnya.
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
}

// Tombol kecil seperti yang terlihat di menu browser, supaya langkahnya mudah dicari.
function Key({ icon, children }: { icon: string; children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-ink/10 bg-white/70 px-2 py-1 align-middle font-semibold">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={icon} />
      </svg>
      {children ?? <span className="sr-only">menu</span>}
    </span>
  )
}

function Step({ number, children }: { number: number; children: ReactNode }) {
  return (
    <li className="flex gap-3 text-sm leading-7">
      <span className="font-bold">{number}.</span>
      <span>{children}</span>
    </li>
  )
}

export function AppPrompt() {
  const [view, setView] = useState<View>(null)
  const installEvent = useRef<InstallEvent | null>(null)

  useEffect(() => {
    let timer: number | undefined
    const show = (next: 'install' | 'notify') => {
      if (localStorage.getItem(`tutup-${next}`)) return
      timer = window.setTimeout(() => setView(next), DELAY)
    }

    if (isStandalone()) {
      // Di iPhone, notifikasi web hanya tersedia setelah dipasang ke Layar Utama.
      if ('Notification' in window && 'serviceWorker' in navigator && Notification.permission === 'default') show('notify')
      return () => window.clearTimeout(timer)
    }

    const onInstallable = (event: Event) => {
      event.preventDefault()
      installEvent.current = event
      show('install')
    }
    window.addEventListener('beforeinstallprompt', onInstallable)
    if (isIos()) show('install')
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('beforeinstallprompt', onInstallable)
    }
  }, [])

  function close() {
    if (view === 'install' || view === 'steps') localStorage.setItem('tutup-install', '1')
    if (view === 'notify') localStorage.setItem('tutup-notify', '1')
    setView(null)
  }

  async function install() {
    const event = installEvent.current
    if (!event?.prompt) return setView('steps')
    await event.prompt()
    setView(null)
  }

  async function enable() {
    try {
      // Harus dipanggil langsung dari ketukan, kalau tidak iPhone menolaknya.
      if ((await Notification.requestPermission()) !== 'granted') return setView('denied')
      await navigator.serviceWorker.register('/sw.js')
      const registration = await navigator.serviceWorker.ready
      await registration.showNotification('Notifications enabled', {
        body: `Updates from ${profile.name} will look like this.`,
        icon: '/icon-192.png',
      })
      setView('done')
    } catch {
      setView('denied')
    }
  }

  const sheet = view === 'steps' || view === 'done' || view === 'denied'

  return (
    <AnimatePresence>
      {view && (
        <motion.aside
          key={view}
          lang="en"
          aria-label="Install and notifications"
          className={`water fixed inset-x-3 z-50 mx-auto max-w-md rounded-[2rem] p-5 ${sheet || view === 'notify' ? 'bottom-[max(0.75rem,env(safe-area-inset-bottom))]' : 'top-[max(0.75rem,env(safe-area-inset-top))]'}`}
          initial={{ opacity: 0, scale: 0.85, y: sheet ? 60 : -40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
          <div className="flex items-start gap-4">
            {view !== 'steps' && <img src="/icon-192.png" alt="" className="size-12 rounded-2xl" />}
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-bold leading-tight">
                {view === 'install' && 'Install the app'}
                {view === 'steps' && 'Install the app'}
                {view === 'notify' && 'Get notifications'}
                {view === 'done' && 'Notifications enabled'}
                {view === 'denied' && 'Notifications are off'}
              </p>
              <p className="mt-1 text-sm text-muted">
                {view === 'install' && 'Get quick access from your Home Screen.'}
                {view === 'notify' && 'Turn them on for the latest news and updates.'}
                {view === 'done' && 'Way to go! This device can now show notifications.'}
                {view === 'denied' && 'You can allow them in your device settings.'}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-white/60 hover:bg-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {view === 'steps' && (
            <>
              <div className="mt-4 flex items-center gap-4 rounded-3xl border border-white/70 bg-white/55 p-4">
                <img src="/icon-192.png" alt="" className="size-14 rounded-2xl" />
                <div className="min-w-0">
                  <p className="font-semibold">Alfa Nailah</p>
                  <p className="truncate text-sm text-muted">{window.location.host}</p>
                </div>
              </div>
              <ol className="mt-4 space-y-3">
                <Step number={1}>
                  Press <Key icon="M5 7h14M5 12h14M5 17h9" /> to open the browser menu
                </Step>
                <Step number={2}>
                  Tap <Key icon="M12 15V4M8 8l4-4 4 4M7 11H5v9h14v-9h-2">Share</Key> and then{' '}
                  <Key icon="M6 9l6 6 6-6">View more</Key>
                </Step>
                <Step number={3}>
                  Select <Key icon="M4 4h16v16H4zM12 8v8M8 12h8">Add to Home Screen</Key>
                </Step>
              </ol>
            </>
          )}
          {view === 'install' && (
            <button type="button" onClick={install} className={`${primary} mt-4 w-full`}>
              Install
            </button>
          )}
          {view === 'notify' && (
            <button type="button" onClick={enable} className={`${primary} mt-4 w-full`}>
              Get notifications
            </button>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
