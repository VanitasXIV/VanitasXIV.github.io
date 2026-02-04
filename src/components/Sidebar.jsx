import React from 'react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <aside className={`aside ${isOpen ? 'show-nav' : ''}`}>
      <div className="aside-wrapper">
        <div className="logo-section">
          <a className="logo" rel="home" href="#">
            <img src="/images/letterLogo.png" alt="logo" />
            <span>Ivan</span>
          </a>
          <span>Software Dev</span>
        </div>

        <nav className="nav-links">
          <a href="#section-work" onClick={() => setIsOpen(false)}>Works</a>
          <a href="#section-about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#myCanvasContainer" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#section-work-experience" onClick={() => setIsOpen(false)}>Experience</a>
          <a href="#contact-me" onClick={() => setIsOpen(false)}>Contact</a>
        </nav>

        <ul className="social-icons">
          <li>
            <a href="https://www.linkedin.com/in/ivangonzalogomez/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </li>
          <li>
            <a href="https://github.com/VanitasXIV" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github"></i>
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;