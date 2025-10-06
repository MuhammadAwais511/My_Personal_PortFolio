import React from "react";
import "./Hero.css";

function Hero() {
  const projects = [
    {
      title: "Tic Tac Toe Game",
      desc: "A fun 2-player React-based Tic Tac Toe game with dynamic gameplay.",
      link: "https://github.com/yourusername/tic-tac-toe",
    },
    {
      title: "News App",
      desc: "Stay updated with the latest headlines using this modern news app.",
      link: "https://github.com/yourusername/news-app",
    },
    {
      title: "Currency Converter",
      desc: "Convert between currencies in real-time using exchange rate API.",
      link: "https://github.com/yourusername/currency-converter",
    },
    {
      title: "Rock Paper Scissors Game",
      desc: "Classic rock-paper-scissors game built with HTML, CSS, and JS.",
      link: "https://github.com/yourusername/rock-paper-scissors",
    },
    {
      title: "Text Utils App",
      desc: "A React-based text utility app for transforming and analyzing text.",
      link: "https://github.com/yourusername/text-utils-app",
    },
  ];

  return (
    <section className="hero">
      {/* Hero Section */}
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Hi, I'm <span className="highlight">Muhammad Awais Ali</span>
          </h1>
          <h2>Frontend Web Developer</h2>
          <p>
            I’m a passionate student and developer who loves building modern,
            responsive, and creative web applications using HTML, CSS,
            JavaScript, and React JS.
          </p>

          <div className="hero-buttons">
            <button className="btn primary-btn">View My Work</button>
            <button className="btn secondary-btn">Contact Me</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://i.pinimg.com/736x/95/32/2b/95322b90ad6577dca25f3b2fe734a598.jpg"
            alt="Muhammad Awais Ali"
          />
        </div>
      </div>

      {/* Projects Section */}
      <div className="projects-section">
        <h2 className="projects-title">My Projects</h2>
        <div className="projects-container">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                🔗 View on GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
