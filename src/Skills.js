import React from "react";

function Skills() {
  const skills = ["ReactJS", "JavaScript", "HTML", "CSS", "GitHub"];
  return (
    <section className="skills-section">
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, index) => <li key={index}>{skill}</li>)}
      </ul>
      <div>
        <p>ReactJS-Buliding components-based user interfaces</p>
        <p>JavaScript-Writing interactive and dynamic web logic</p>
        <p>HTML-Structuring web pages properly</p>
        <p>CSS-Styling layouts and responsive dsigns</p>
        <p>Git & GitHub-Version and project hosting</p>
      </div>
    </section>
  );
}

export default Skills;