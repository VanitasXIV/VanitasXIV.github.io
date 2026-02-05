import React, { useState, useRef } from 'react';

const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleSound = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header>
      <div id="sound">
        <audio ref={audioRef} loop>
          <source src="/NeoTokyo.mp3" type="audio/mpeg" />
        </audio>
        <i className="fa-solid fa-music"></i>
        <span className="sound-label">Sound</span>
        <div className="on-off">
          <span className="arrow-left" onClick={toggleSound}>◄</span>
          <span id="off" style={{ display: isPlaying ? 'none' : 'block' }}>OFF</span>
          <span id="on" style={{ display: isPlaying ? 'block' : 'none' }}>ON</span>
          <span className="arrow-right" onClick={toggleSound}>►</span>
        </div>
      </div>
      
      <div className="btns-container">
        <i 
          className="fa-solid fa-bars" 
          onClick={toggleMenu}
          style={{ display: isMenuOpen ? 'none' : 'block' }}
        ></i>
        <i 
          className="fa-solid fa-times" 
          onClick={toggleMenu}
          style={{ display: isMenuOpen ? 'block' : 'none' }}
        ></i>
      </div>
    </header>
  );
};

export default Header;