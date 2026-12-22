import { profile, ui, type Lang } from '../content'
import { useLang } from '../lib/lang'
import { Link } from '../lib/router'

const menu = [
  { label: ui.works, href: '/karya' },
  { label: ui.process, href: '/#proses' },
  { label: ui.contact, href: '#kontak' },
]

const langs: { id: Lang; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'id', name: 'Bahasa Indonesia' },
]

export function Header() {
  const { lang, setLang, t } = useLang()
  return (
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      <nav aria-label={t(ui.mainMenu)} className="menu mx-auto flex max-w-[88rem] flex-wrap items-center justify-between px-5 py-4 sm:px-10 sm:py-6">
        <Link href="/" className="text-lg font-bold [font-stretch:112%]">
          {profile.shortName}
        </Link>
        <div className="flex items-center gap-4 sm:gap-8">
        <ul className="order-last flex gap-4 font-medium max-sm:hidden sm:order-none sm:gap-8">
          {menu.map((item) => (
            <li key={item.href}>
              <Link className="underline-offset-8 hover:underline" href={item.href}>
                {t(item.label)}
              </Link>
            </li>
          ))}
        </ul>
          <div role="group" aria-label={t(ui.language)} className="flex font-semibold">
            {langs.map((item) => (
              <button
                key={item.id}
                type="button"
                lang={item.id}
                aria-label={item.name}
                aria-pressed={lang === item.id}
                onClick={() => setLang(item.id)}
                className="grid h-11 min-w-11 place-items-center rounded-full px-3 text-white/70 hover:text-white aria-pressed:bg-white aria-pressed:text-ink"
              >
                {item.id.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <ul className="flex w-full gap-6 font-medium sm:hidden">
          {menu.map((item) => (
            <li key={item.href}>
              <Link className="underline-offset-8 hover:underline" href={item.href}>
                {t(item.label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
