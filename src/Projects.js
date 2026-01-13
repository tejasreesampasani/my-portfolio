import React from "react";

function Projects() {
  const projects = [
    {title:"Portfolio Website", description:"A personal protofolio Website developed to showcase my skills,projects,and contact details", link:"#"},
    {title:"Weather App", description:"Fetches live weather data using API", link:"#"}
  ];
  return (
    <section className="projects-section">
      <h2>Projects</h2>
      {projects.map((p, i) => (
        <div key={i} className="project-card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <a href={p.link}>View Project</a>
        </div>
      ))}
    </section>
  );
}

export default Projects;