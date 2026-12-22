import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Process } from '../components/Process'
import { ProjectBoxes } from '../components/ProjectBoxes'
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
        <ProjectBoxes />
        <Process />
      </main>
      <Contact />
    </>
  )
}
