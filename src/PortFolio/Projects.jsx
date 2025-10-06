import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "Tic Tac Toe Game",
    description: "Interactive multiplayer game with modern UI and smooth animations",
    link: "https://github.com/MuhammadAwais511/Tic-Tac-Toe-Game",
    icon: "🎮",
    tech: ["React", "CSS3", "JavaScript"],
    liveDemo: "#",
    category: "games"
  },
  {
    id: 2,
    title: "News App",
    description: "Real-time news application with category filtering and search functionality",
    link: "https://github.com/MuhammadAwais511/News_App",
    icon: "📰",
    tech: ["React", "API", "Bootstrap"],
    liveDemo: "#",
    category: "web-apps"
  },
  {
    id: 3,
    title: "Currency Converter",
    description: "Real-time currency conversion with up-to-date exchange rates",
    link: "https://github.com/MuhammadAwais511/Currency-Converter-App",
    icon: "💱",
    tech: ["JavaScript", "API", "CSS3"],
    liveDemo: "#",
    category: "tools"
  },
  {
    id: 4,
    title: "Rock Paper Scissors",
    description: "Classic game with modern design and score tracking features",
    link: "https://github.com/MuhammadAwais511/Rock-Paper-Scissors-Game",
    icon: "✂️",
    tech: ["JavaScript", "HTML5", "CSS3"],
    liveDemo: "#",
    category: "games"
  },
  {
    id: 5,
    title: "Text Utils App",
    description: "Text manipulation tool with multiple utilities and dark mode",
    link: "https://github.com/MuhammadAwais511/My-TextUtils-App",
    icon: "📝",
    tech: ["React", "Bootstrap", "JavaScript"],
    liveDemo: "#",
    category: "tools"
  },
];

const Projects = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");

  // Handle GitHub links - SIMPLE & WORKING
  const handleGitHubClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Handle project details
  const handleProjectDetails = (project) => {
    navigate("/project-details", { state: { project } });
  };

  // Handle live demo
  const handleLiveDemo = (project) => {
    if (project.liveDemo && project.liveDemo !== "#") {
      window.open(project.liveDemo, "_blank", "noopener,noreferrer");
    } else {
      alert(`🚀 Live demo for "${project.title}" is coming soon!\n\nCheck GitHub repository for now.`);
    }
  };

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>

      {/* Project Categories */}
      <div className="project-categories">
        <button
          className={`category-btn ${activeCategory === "all" ? "active" : ""}`}
          onClick={() => setActiveCategory("all")}
        >
          All Projects
        </button>
        <button
          className={`category-btn ${activeCategory === "web-apps" ? "active" : ""}`}
          onClick={() => setActiveCategory("web-apps")}
        >
          Web Apps
        </button>
        <button
          className={`category-btn ${activeCategory === "games" ? "active" : ""}`}
          onClick={() => setActiveCategory("games")}
        >
          Games
        </button>
        <button
          className={`category-btn ${activeCategory === "tools" ? "active" : ""}`}
          onClick={() => setActiveCategory("tools")}
        >
          Tools
        </button>
      </div>

      <div className="projects-container">
        {filteredProjects.map((project) => (
          <div className="project-card" key={project.id}>
            <span className="project-icon">{project.icon}</span>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span className="tech-tag" key={i}>
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-links">
              {/* ✅ GitHub Link - WORKING SOLUTION */}
              <button
                onClick={() => handleGitHubClick(project.link)}
                className="project-link github-link"
              >
                <span className="link-icon">📂</span>
                GitHub
              </button>

              {/* Live Demo */}
              <button
                onClick={() => handleLiveDemo(project)}
                className="project-link live-link"
              >
                <span className="link-icon">🌐</span>
                Live Demo
              </button>

              {/* Details */}
              <button
                onClick={() => handleProjectDetails(project)}
                className="project-link details-link"
              >
                <span className="link-icon">📖</span>
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="view-more">
        <button
          className="view-more-btn"
          onClick={() => navigate("/contact")}
        >
          💬 Want More Projects? Let's Talk!
        </button>
      </div>
    </section>
  );
};

export default Projects;