import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      date: 'March 2025 - Currently',
      title: 'CME Group - QA Analyst',
      link: 'https://www.cmegroup.com/',
      description: 'Full-time Job as a QA Analyst at CME Group as part of Kopius Tech, working with Postman, Selenium and JavaScript in CME Group Website making manual & automated tests'
    },
    {
      id: 2,
      date: 'March 2025 - Currently',
      title: 'Kopius Tech - QA Analyst',
      link: 'https://kopiustech.com/',
      description: 'Full-time Job as a QA Analyst in an IT consultant, working with Postman, Selenium and JavaScript in CME Group Website making manual & automated tests'
    },
    {
      id: 3,
      date: 'November 2024 - February 2025',
      title: 'Sialar Seguridad S.A. - IT Support',
      link: 'https://www.sialarseguridad.com.ar/',
      description: 'Full-time job at Sialar Seguridad working as IT Support helping co-workers to fix and troubleshoot issues with PCs, phones, and other devices. Sometimes I maintained an internal use mobile app connected to a MySQL Database with Django.'
    },
    {
      id: 4,
      date: 'December 2022 - March 2024',
      title: "McDonald's - Food Service",
      link: '#',
      description: "Part-time work at McDonald's as a trainer. Focused mainly on the kitchen during the opening and closing of the restaurant, while also teaching new workers."
    }
  ];

  return (
    <section id="section-work-experience" className="section-work-experience">
      <div className="fake-big-2">Experience</div>
      <div className="work-experience">
        {experiences.map((exp) => (
          <article key={exp.id} className="post-work" style={{ borderTop: '2px solid #f75049' }}>
            <div className="post-content">
              <time className="post-date" style={{ color: '#fcee09' }}>
                {exp.date}
              </time>
              <div className="work-post-title">
                <h5>
                  <a href={exp.link} target="_blank" rel="noopener noreferrer">
                    {exp.title}
                  </a>
                </h5>
              </div>
              <div className="work-post-content">
                {exp.description}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;