import React from 'react';

const ProjectCard = ({ title, description, image, liveLink }) => {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-image" />
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={liveLink} target="_blank" rel="noopener noreferrer">View Live</a>
    </div>
  );
};

export default ProjectCard;
