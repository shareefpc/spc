import Contact from './components/Contact'
import Hero from './components/Hero'
import Navigation from './components/Navigation'
import Projects from './components/Projects'
import { About, Footer, Services, Stack } from './components/Sections'

export default function App() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="content-width" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <div className="content-width"><Footer /></div>
    </>
  )
}
