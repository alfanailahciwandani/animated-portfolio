import { profile } from '../content'
import { Link } from '../lib/router'

const menu = [
  { label: 'Karya', href: '/karya' },
  { label: 'Proses', href: '/#proses' },
  { label: 'Kontak', href: '#kontak' },
]

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      <nav aria-label="Utama" className="menu mx-auto flex max-w-[88rem] items-center justify-between px-5 py-4 sm:px-10 sm:py-6">
        <Link href="/" className="text-lg font-bold [font-stretch:112%]">
          {profile.shortName}
        </Link>
        <ul className="flex gap-4 font-medium sm:gap-8">
          {menu.map((item) => (
            <li key={item.label}>
              <Link className="underline-offset-8 hover:underline" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
