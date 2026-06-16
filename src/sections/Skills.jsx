import { CheckCircle2 } from 'lucide-react';
import { skillGroups } from '../data/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="sectionPadding skills">
      <div className="container">
        <span className="sectionTag">Skills</span>
        <h2 className="sectionTitle centerTitle">Technical and professional strengths.</h2>
        <div className="skillGrid">
          {skillGroups.map((group) => (
            <article className="skillCard" key={group.title}>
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
