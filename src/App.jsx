import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Experience from './components/Experience';
import Contact from './components/Contact';
import CyberpunkCursor from './components/MouseCircles';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="App">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Sidebar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      <Home />
      <Portfolio />
      <About />
      <Experience />
      <Contact />
      <CyberpunkCursor />
    </div>
  );
}

export default App;