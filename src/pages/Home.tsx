import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Needs } from '../components/Needs'
import { Process } from '../components/Process'
import { profile } from '../content'
import { useTitle } from '../lib/router'

export function Home() {
  useTitle(`${profile.shortName}, pembuat website`)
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
