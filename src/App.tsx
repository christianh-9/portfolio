import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Resume } from './components/Resume'

function App() {
  return (

    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Resume />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
