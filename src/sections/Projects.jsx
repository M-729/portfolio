import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/profile.js';

export default function Projects() {
  return (
    <section id="projects" className="sectionPadding projects">
      <div className="container">
        <span className="sectionTag">Selected Work</span>
        <h2 className="sectionTitle centerTitle">Projects that show my development journey.</h2>
        <div className="projectsGrid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
