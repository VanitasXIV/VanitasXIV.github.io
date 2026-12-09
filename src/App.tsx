import { Button } from './components/ui/Button/Button'
import { Panel } from './components/ui/Panel/Panel'
import { SectionTitle } from './components/ui/SectionTitle/SectionTitle'

// Temporary showcase of the UI building blocks.
// It gets replaced by the real sections in the next steps.
function App() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 1.5rem', display: 'grid', gap: '3rem' }}>
      <section aria-labelledby="ui-kit-title">
        <SectionTitle index="00" eyebrow="System check" title="UI Kit" id="ui-kit-title" />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Button href="mailto:ivangonzalogomez@gmail.com">Contact me</Button>
          <Button variant="secondary" href="https://github.com/VanitasXIV" target="_blank" rel="noreferrer">
            See more
          </Button>
          <Button variant="secondary" onClick={() => alert('Button works')}>
            Native button
          </Button>
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
        <Panel label="Job_01">
          <h3>CME Group - QA Analyst</h3>
          <p>Manual and automated testing with Postman, Selenium and JavaScript.</p>
        </Panel>
        <Panel label="Skill_tree" accent="cyan">
          <p>React · TypeScript · Node.js · Git · SQL</p>
        </Panel>
        <Panel label="Status" accent="yellow">
          <p>Software Architecture student at UNSAM.</p>
        </Panel>
      </div>
    </main>
  )
}

export default App
