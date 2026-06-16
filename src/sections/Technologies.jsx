import { technologies } from '../data/profile.js';

export default function Technologies() {
  return (
    <section className="sectionPadding techSection">
      <div className="container">
        <span className="sectionTag">Technologies & Tools</span>
        <h2 className="sectionTitle centerTitle">Tools I use and continue to improve.</h2>
        <div className="techGrid">
          {technologies.map((tech) => (
            <span className="techBadge" key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
