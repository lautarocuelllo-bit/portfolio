import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Clients } from './components/Clients'
import { Contact, Footer } from './components/Contact'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Products } from './components/Products'
import { Stack } from './components/Stack'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Products />
        <Clients />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
