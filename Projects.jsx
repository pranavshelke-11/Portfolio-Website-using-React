import React, { useState } from "react";
import "./Projects.css";

function Projects() {
  // stores which project is currently selected
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = {
    portfolio: {
      title: "Portfolio Website",
      description:
        "A personal portfolio website built using React, React Router, and modern CSS. It showcases my skills, projects, and contact information.",
      github: "https://github.com/your-username/portfolio",
    },
    weather: {
      title: "Weather App",
      description:
        "A weather application that fetches real-time weather data using an API. Built with React and shows temperature, humidity, and conditions.",
      github: "https://github.com/your-username/weather-app",
    },
    task: {
      title: "Task Manager",
      description:
        "A task management app where users can add, delete, and manage daily tasks. Built using React with state management.",
      github: "https://github.com/your-username/task-manager",
    },
  };

  return (
    <section className="page">
      <h2>Projects</h2>

      {/* Project buttons/cards */}
      <div className="cards">
        <button className="card" onClick={() => setSelectedProject("portfolio")}>
          Portfolio Website
        </button>

        <button className="card" onClick={() => setSelectedProject("weather")}>
          Weather App
        </button>

        <button className="card" onClick={() => setSelectedProject("task")}>
          Task Manager
        </button>
      </div>

      {/* Project details */}
      {selectedProject && (
        <div className="project-details">
          <h3>{projectsData[selectedProject].title}</h3>
          <p>{projectsData[selectedProject].description}</p>
          <a
            href={projectsData[selectedProject].github}
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub
          </a>
        </div>
      )}
    </section>
  );
}

export default Projects;
