import React from 'react';
import ProjectCard from './Components/ProjectCard';
import './App.css';

function App() {
  const projects = [
    {
      title: "3D Research and Development Solutions",
      description: "A fully deployed, dynamic, and responsive NGO website with CMS integration.",
      image: "/Screenshot3.png",
      liveLink: "https://3dsolutions.com.np/"
    },
    {
      title: "Rain Cafe Website",
      description: "A responsive static site that highlights the cafe’s menu, ambiance, and unique style with clean, interactive design elements.",
      image: "/Screenshot1.png",
      liveLink: "https://bean4life.netlify.app/"
    },
    {
      title: "Weather App",
      description: "Real-time weather app with API integration, providing current conditions and forecasts in a responsive interface.",
      image: "/Screenshot2.png",
      liveLink: "https://weatherly4app.netlify.app/"
    },
  ];

  return (
    <div className="App">
      <section className="intro-section">
        <div className="intro-text">
          <h1>
  Designing impactful <br />
  products, journeys <br />
  <span className="highlight">and experiences.</span>
</h1>
          <p>
            I'm <b>Renu Chand</b>, a Front-End Developer specializing in 
            React, UI/UX design, and responsive web development.
          </p>
          <div className="cta">
            <input type="email" placeholder="Enter your email" />
            <button>Connect With Me</button>
          </div>
        </div>

        <div className="intro-image">
          <img src="/Ms.renu.jpg" alt="Renu Chand" />
        </div>
      </section>

<section className="specialization-section">
  <h2>Tech Stacks</h2>
  <div className="skills-icons">
    <div className="skill">
      <i className="fab fa-react"></i>
      <p>React</p>
    </div>
    <div className="skill">
      <i className="fab fa-js-square"></i>
      <p>JavaScript</p>
    </div>
    <div className="skill">
      <i className="fab fa-css3-alt"></i>
      <p>Tailwind CSS</p>
    </div>
    <div className="skill">
      <i className="fab fa-python"></i>
      <p>Python</p>
    </div>
    <div className="skill">
      <i className="fab fa-html5"></i>
      <p>HTML</p>
    </div>
  </div>
</section>

      <section className="projects-section">
        {projects.map((proj, index) => (
          <ProjectCard key={index} {...proj} />
        ))}
      </section>

      
      <div className="social-media">
        <a href="https://www.linkedin.com/in/renu-chand-245681281/" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://github.com/renu4code" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-github"></i>
        </a>
      </div>

    </div>
  );
}

export default App;
