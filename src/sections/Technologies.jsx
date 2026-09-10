import { technologies } from '../data/profile.js';

export default function Technologies() {
  return (
    <section className="sectionPadding techSection">
      <div className="container">
        <span className="sectionTag" data-aos="fade-up">
          Technologies & Tools
        </span>
        <h2 className="sectionTitle centerTitle" data-aos="fade-up">
          Tools I use and continue to improve.
        </h2>
        <div className="techGrid">
          {technologies.map((tech, index) => (
            <span
              className="techBadge"
              key={tech}
              data-aos="zoom-in"
              data-aos-delay={(index % 8) * 60}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
