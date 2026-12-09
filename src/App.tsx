import { Navbar } from './components/layout/Navbar/Navbar'
import { Section } from './components/layout/Section/Section'
import { About } from './components/sections/About/About'
import { Experience } from './components/sections/Experience/Experience'
import { Hero } from './components/sections/Hero/Hero'
import { Skills } from './components/sections/Skills/Skills'
import { Works } from './components/sections/Works/Works'
import { Panel } from './components/ui/Panel/Panel'
import { SectionTitle } from './components/ui/SectionTitle/SectionTitle'
import { NAV_LINKS } from './data/navigation'

// Sections that don't have their real component yet
const DONE_SECTIONS = ['#works', '#about', '#skills', '#experience']
const PENDING_SECTIONS = NAV_LINKS.filter((link) => !DONE_SECTIONS.includes(link.href))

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

        {/* Temporary placeholders, replaced one by one in the next steps */}
        {PENDING_SECTIONS.map((link) => {
          const id = link.href.slice(1)
          const index = NAV_LINKS.indexOf(link) + 1
          return (
            <Section key={id} id={id} labelledBy={`${id}-title`}>
              <SectionTitle
                index={String(index).padStart(2, '0')}
                eyebrow={link.label}
                title={link.label}
                id={`${id}-title`}
              />
              <Panel label="Placeholder">
                <p>Content for this section comes in a later step.</p>
              </Panel>
            </Section>
          )
        })}
      </main>
    </>
  )
}

export default App
