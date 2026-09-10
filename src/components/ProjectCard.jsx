import { ArrowUpRight, ExternalLink, Globe } from 'lucide-react';

export default function ProjectCard({ project }) {
  const primaryLink = project.live || project.github;

  return (
    <article className="projectCard">
      <a
        className="projectImageLink"
        href={primaryLink}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.name}`}
      >
        <img className="projectImage" src={project.image} alt={`${project.name} preview`} loading="lazy" />
      </a>

      <div className="projectBody">
        <div className="projectTop">
          <span>{project.type}</span>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}>
              <ExternalLink size={20} />
            </a>
          )}
        </div>

        <h3>{project.name}</h3>
        <p>{project.description}</p>

        <div className="projectTech">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="projectLinks">
          {project.live && (
            <a className="projectLink liveLink" href={project.live} target="_blank" rel="noreferrer">
              <Globe size={17} /> Live Demo
            </a>
          )}
          {project.github && (
            <a className="projectLink" href={project.github} target="_blank" rel="noreferrer">
              View Repository <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
