import { CheckCircle2 } from 'lucide-react';
import { skillGroups } from '../data/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="sectionPadding skills">
      <div className="container">
        <span className="sectionTag" data-aos="fade-up">
          Skills
        </span>
        <h2 className="sectionTitle centerTitle" data-aos="fade-up">
          Technical and professional strengths.
        </h2>
        <div className="skillGrid">
          {skillGroups.map((group, index) => (
            <article
              className="skillCard"
              key={group.title}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
            >
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <CheckCircle2 size={17} /> {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
