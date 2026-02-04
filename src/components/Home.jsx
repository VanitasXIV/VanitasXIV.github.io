import React from 'react';

const Home = () => {
  // Función para envolver cada letra en un span
  const animateText = (text) => {
    return text.split('').map((char, index) => (
      <span 
        key={index} 
        className="glitch-letter"
        style={{ '--delay': `${index * 0.05}s` }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section id="section-home" className="section-home">
      <div className="text-zone">
        <h1>
          <span className="hello-animation">
            {animateText('Hello,')}
          </span>
          <br />
          <span className="im-animation">
            {animateText("I'm")}
          </span>{' '}
          <img src="/images/letterLogo.png" alt="Ivan" />
          <span className="name-animation">
            {animateText('van,')}
          </span>
          <br />
          <span className="title-animation">
            {animateText('software architect')}
          </span>
        </h1>
        <p className="nickname">a.k.a. Vanitas</p>
        <p className="pink-text">
          University Student / Software Architecture Bachelor's Degree in progress
        </p>
        <br />

        <a href="mailto:ivangonzalogomez@gmail.com" className="contact-button">
          <div>
            <span className="bg"></span>
            <span className="base"></span>
            <span className="text">Contact me!</span>
          </div>
        </a>
      </div>

      <div className="scroll-down scroll-down--right">
        <span>scroll down</span>
        <i className="fas fa-arrow-down"></i>
      </div>

      <div className="scroll-down scroll-down--left">
        <span>scroll down</span>
        <i className="fas fa-arrow-down"></i>
      </div>
    </section>
  );
};

export default Home;