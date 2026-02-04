import React, { useEffect } from 'react';

const About = () => {
  const skills = [
    'HTML', 'CSS', 'JavaScript', 'JIRA', 'TypeScript', 
    'TDD', 'C++', 'Node.JS', 'Git', 'MySQL', 
    'REST', 'JSON', 'React', 'Agile Scrum'
  ];

  useEffect(() => {
    // Inicializar TagCanvas cuando el componente se monte
    const initTagCanvas = () => {
      if (window.jQuery && window.jQuery.fn.tagcanvas) {
        try {
          window.jQuery('#myCanvas').tagcanvas({
            textColour: '#08fdd8',
            outlineColour: 'transparent',
            reverse: true,
            depth: 0.8,
            maxSpeed: 0.05,
            weight: true,
          }, 'tags');
        } catch (e) {
          console.log('TagCanvas error:', e);
        }
      }
    };

    // Esperar a que jQuery y TagCanvas estén disponibles
    const timer = setTimeout(initTagCanvas, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="section-about">
      <div className="text-zone-3">
        <div id="header">
          <h2>This is my story!</h2>
        </div>
        <p>
          I've been passionate about technology since I was able to use my first
          PC back when I was 2 years old. What pushed me to studying Software
          Development and programming was videogames. I started with C++ when I
          was in high school and since then I haven't stopped pursuing my dreams
          and learning new <a href="#myCanvasContainer" className="tech">technologies</a>
        </p>
        <p>
          Currently I'm working full-time at Kopius as a QA Analyst with CME
          Group. I'm also at my third year of Bachelor's Degree in Software
          Architecture at National University of San Martin (UNSAM), Argentina.
        </p>
      </div>
      
      <div className="skills-charts">
        <div id="myCanvasContainer">
          <canvas width="500" height="500" id="myCanvas">
            <ul id="tags">
              {skills.map((skill, index) => (
                <li key={index}>
                  <a href="javascript:void(0);">{skill}</a>
                </li>
              ))}
            </ul>
          </canvas>
        </div>
      </div>
    </section>
  );
};

export default About;