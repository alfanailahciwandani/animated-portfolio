import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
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
      await registration.showNotification('Notifikasi aktif', {
        body: `Kabar dari ${profile.name} akan muncul seperti ini.`,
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
          aria-label="Pasang aplikasi dan notifikasi"
          className={`water fixed inset-x-3 z-50 mx-auto max-w-md rounded-[2rem] p-5 ${sheet || view === 'notify' ? 'bottom-[max(0.75rem,env(safe-area-inset-bottom))]' : 'top-[max(0.75rem,env(safe-area-inset-top))]'}`}
          initial={{ opacity: 0, scale: 0.85, y: sheet ? 60 : -40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
          <div className="flex items-start gap-4">
            <img src="/icon-192.png" alt="" className="size-12 rounded-2xl" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-bold leading-tight">
                {view === 'install' && 'Pasang di HP-mu'}
                {view === 'steps' && 'Cara memasang'}
                {view === 'notify' && 'Mau dapat kabar terbaru?'}
                {view === 'done' && 'Notifikasi aktif'}
                {view === 'denied' && 'Notifikasi belum aktif'}
              </p>
              <p className="mt-1 text-sm text-muted">
                {view === 'install' && 'Buka lebih cepat langsung dari Layar Utama.'}
                {view === 'steps' && 'Buka halaman ini di Safari atau Chrome, lalu:'}
                {view === 'notify' && 'Aktifkan notifikasi untuk info dan pembaruan.'}
                {view === 'done' && 'Perangkat ini sudah bisa menampilkan notifikasi.'}
                {view === 'denied' && 'Kamu bisa mengizinkannya lewat Pengaturan perangkat.'}
              </p>
            </div>
            <button
              type="button"
              aria-label="Tutup"
              onClick={close}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-white/60 hover:bg-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {view === 'steps' && (
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
              <li>Ketuk tombol Bagikan. Kalau tidak terlihat, buka menu browser dulu.</li>
              <li>
                Pilih <strong>Tambahkan ke Layar Utama</strong> (Add to Home Screen).
              </li>
              <li>Ketuk Tambah, lalu buka dari ikonnya.</li>
            </ol>
          )}
          {view === 'install' && (
            <button type="button" onClick={install} className={`${primary} mt-4 w-full`}>
              Pasang
            </button>
          )}
          {view === 'notify' && (
            <button type="button" onClick={enable} className={`${primary} mt-4 w-full`}>
              Aktifkan notifikasi
            </button>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
