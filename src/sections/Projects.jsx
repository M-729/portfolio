import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/profile.js';

export default function Projects() {
  return (
    <section id="projects" className="sectionPadding projects">
      <div className="container">
        <span className="sectionTag" data-aos="fade-up">
          My Work
        </span>
        <h2 className="sectionTitle centerTitle" data-aos="fade-up">
          Projects that show my development journey.
        </h2>
        <div className="projectsGrid">
          {projects.map((project, index) => (
            <div key={project.name} data-aos="fade-up" data-aos-delay={(index % 3) * 100}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
