function App() {
  return (
    <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', gap: '1rem' }}>
      <img src="/images/letterLogo.png" alt="Logo" width={96} />
      <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--secondary-color)' }}>
        Portfolio v2 - React + TypeScript
      </h1>
      <p style={{ color: 'var(--yellow)' }}>Base lista. Proximo paso: layout.</p>
    </main>
  )
}

export default App
