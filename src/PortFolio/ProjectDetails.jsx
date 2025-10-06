import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './ProjectDetails.css';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get project from navigation state or find by ID
  const project = location.state?.project || projects.find(p => p.id === parseInt(projectId));

  if (!project) {
    return (
      <div className="project-details">
        <div className="error-state">
          <h2>Project Not Found</h2>
          <p>Sorry, we couldn't find the project details.</p>
          <button onClick={() => navigate('/projects')} className="back-btn">
            ← Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="project-details">
      <button onClick={() => navigate('/projects')} className="back-btn">
        ← Back to Projects
      </button>
      
      <div className="project-header">
        <span className="project-icon-large">{project.icon}</span>
        <h1>{project.title}</h1>
        <p className="project-description-large">{project.description}</p>
      </div>

      <div className="project-content">
        {/* Tech Stack */}
        <div className="tech-stack">
          <h3>Tech Stack</h3>
          <div className="tech-tags">
            {project.tech.map((tech, index) => (
              <span key={index} className="tech-tag-large">{tech}</span>
            ))}
          </div>
        </div>

        {/* Project Details */}
        {project.details && (
          <div className="project-features">
            <h3>Project Details</h3>
            <div className="details-grid">
              <div className="detail-item">
                <h4>🚀 Features</h4>
                <ul>
                  {project.details.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-item">
                <h4>🛠️ Technologies</h4>
                <ul>
                  {project.details.technologies.map((tech, index) => (
                    <li key={index}>{tech}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-item">
                <h4>⏱️ Duration</h4>
                <p>{project.details.duration}</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="project-actions">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn primary"
          >
            📂 View on GitHub
          </a>
          <button
            onClick={() => project.liveDemo !== '#' ? 
              window.open(project.liveDemo, '_blank', 'noopener,noreferrer') : 
              alert('Live demo coming soon! 🚀')
            }
            className="action-btn secondary"
          >
            🌐 Live Demo
          </button>
        </div>
      </div>
    </div>
  );
};

// Sample projects data (same as in Projects.jsx)
const projects = [
  // ... same projects array as in Projects.jsx
];

export default ProjectDetails;