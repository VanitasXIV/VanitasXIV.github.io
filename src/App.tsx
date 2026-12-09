import { Navbar } from './components/layout/Navbar/Navbar'
import { Panel } from './components/ui/Panel/Panel'
import { SectionTitle } from './components/ui/SectionTitle/SectionTitle'
import { NAV_LINKS } from './data/navigation'

// Temporary placeholder sections so the navbar has something to scroll through.
// Each one gets replaced by its real component in the next steps.
function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
          <p style={{ fontFamily: 'var(--font-display)', color: 'var(--color-cyan)' }}>Hero (3D) coming soon</p>
        </section>

        {NAV_LINKS.map((link, index) => {
          const id = link.href.slice(1)
          return (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              style={{ minHeight: '80vh', maxWidth: 1200, margin: '0 auto', padding: '4rem 1.5rem' }}
            >
              <SectionTitle
                index={String(index + 1).padStart(2, '0')}
                eyebrow={link.label}
                title={link.label}
                id={`${id}-title`}
              />
              <Panel label="Placeholder">
                <p>Content for this section comes in a later step.</p>
              </Panel>
            </section>
          )
        })}
      </main>
    </>
  )
}

export default App
