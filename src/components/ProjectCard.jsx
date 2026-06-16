import { ArrowUpRight, ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="projectCard">
      <div className="projectTop">
        <span>{project.type}</span>
        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}>
          <ExternalLink size={20} />
        </a>
      </div>

      <h3>{project.name}</h3>
      <p>{project.description}</p>

      <div className="projectTech">
        {project.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <a className="projectLink" href={project.github} target="_blank" rel="noreferrer">
        View Repository <ArrowUpRight size={17} />
      </a>
    </article>
  );
}
