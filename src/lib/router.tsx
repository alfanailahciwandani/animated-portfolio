import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

export const usePath = () => useSyncExternalStore(subscribe, () => window.location.pathname.replace(/(.)\/+$/, '$1'))

export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  const samePage = url.pathname === window.location.pathname
  const update = () => {
    window.history.pushState(null, '', url)
    flushSync(notify)
    const target = url.hash ? document.getElementById(url.hash.slice(1)) : null
    if (target) target.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
    // Pembaca layar dan keyboard ikut pindah ke halaman baru.
    if (!samePage) document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
  }
  const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!samePage && !calm && document.startViewTransition) document.startViewTransition(update)
  else update()
}

export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  function handle(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handle} {...rest} />
}

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
