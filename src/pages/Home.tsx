import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Needs } from '../components/Needs'
import { Process } from '../components/Process'
import { profile, ui } from '../content'
import { useLang } from '../lib/lang'
import { useTitle } from '../lib/router'

export function Home() {
  const { t } = useLang()
  useTitle(`${profile.shortName}, ${t(ui.role)}`)
  return (
    <>
      <main tabIndex={-1}>
        <Hero />
        <Needs />
        <Process />
      </main>
      <Contact />
    </>
  )
}
