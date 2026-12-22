import { MotionConfig } from 'motion/react'
import { AppPrompt } from './components/AppPrompt'
import { Header } from './components/Header'
import { projects } from './content'
import { LangProvider } from './lib/lang'
import { usePath } from './lib/router'
import { Home } from './pages/Home'
import { Missing } from './pages/Missing'
import { Work } from './pages/Work'
import { Works } from './pages/Works'

function Page({ path }: { path: string }) {
  if (path === '/') return <Home />
  if (path === '/karya') return <Works />
  const project = projects.find((p) => path === `/karya/${p.id}`)
  return project ? <Work project={project} /> : <Missing />
}

export default function App() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <Header />
        <Page path={usePath()} />
        <AppPrompt />
      </MotionConfig>
    </LangProvider>
  )
}
