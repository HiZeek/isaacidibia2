import { Nav } from "./components/Nav"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Values } from "./components/Values"
import { Experience } from "./components/Experience"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

function App() {
  return (
    <div className="relative min-h-screen bg-glow">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none fixed inset-0 animate-glow-pulse bg-glow" />

      <div className="relative">
        <Nav />
        <main>
          <Hero />
          <About />
          <Values />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
