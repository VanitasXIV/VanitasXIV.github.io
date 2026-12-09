import { Navbar } from './components/layout/Navbar/Navbar'
import { About } from './components/sections/About/About'
import { Contact } from './components/sections/Contact/Contact'
import { Experience } from './components/sections/Experience/Experience'
import { Hero } from './components/sections/Hero/Hero'
import { Skills } from './components/sections/Skills/Skills'
import { Works } from './components/sections/Works/Works'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Works />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  )
}

export default App
