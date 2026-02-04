import React from "react";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      image: "/images/project1.png",
      link: "https://github.com/VanitasXIV/SteamTextEditor",
      alt: "Steam Text Editor",
    },
    {
      id: 2,
      image: "/images/project2.png",
      link: "https://github.com/VanitasXIV/Kopi",
      alt: "Kopi AI Chatbot",
    },
    {
      id: 3,
      image: "/images/project3.png",
      link: "https://github.com/VanitasXIV/SnakeGame",
      alt: "Assembly Snake Game",
    },
    {
        id: 4,
        image: "/images/project4.png",
        link: "https://www.nexusmods.com/kingdomhearts3/mods/2160",
        alt: "KH3 Visual Enhancement Mod"
    },
  ];

  return (
    <>
      <section id="section-work">
        <div id="header">
          <h2>My Portfolio</h2>
        </div>
        <div className="text-zone-2">
          <div>
            <p>
              A gallery of my recent projects chosen by me. Some were made at
              the university while others were made in different courses,
              certificates or during my free time.
              <br />
              Interested to see more? Visit{" "}
              <a href="https://github.com/VanitasXIV" className="myWork">
                my GitHub
              </a>{" "}
              page.
            </p>
          </div>
          <a href="https://github.com/VanitasXIV" className="contact-button">
            <div>
              <span className="bg"></span>
              <span className="base"></span>
              <span className="text">See more!</span>
            </div>
          </a>
        </div>
        <div className="fake-big-2">Work</div>
      </section>

      <div id="home-brainstormwall" className="fake-brainstormwall">
        <ul>
          {projects.map((project) => (
            <li key={project.id}>
              <div className="brainstorm-wall_item lazyload">
                <img src={project.image} alt={project.alt} />
                <div className="hover-content"></div>
                <a
                  href={project.link}
                  className="colorbox"
                  target="_blank"
                  rel="noopener noreferrer"
                ></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Portfolio;
