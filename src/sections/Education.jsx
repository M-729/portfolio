import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/profile.js';

export default function Education() {
  return (
    <section id="education" className="sectionPadding education">
      <div className="container">
        <span className="sectionTag" data-aos="fade-up">
          Education
        </span>
        <h2 className="sectionTitle centerTitle" data-aos="fade-up">
          Learning that shaped how I build.
        </h2>

        <div className="educationGrid">
          {education.map((item, index) => (
            <article
              className="educationCard"
              key={item.degree}
              data-aos="fade-up"
              data-aos-delay={(index % 2) * 100}
            >
              <div className="educationIcon">
                <GraduationCap size={20} />
              </div>
              <h3>{item.degree}</h3>
              <p className="educationSchool">{item.school}</p>
              {(item.period || item.location) && (
                <div className="timelineMeta">
                  {item.period && (
                    <span>
                      <Calendar size={15} /> {item.period}
                    </span>
                  )}
                  {item.location && (
                    <span>
                      <MapPin size={15} /> {item.location}
                    </span>
                  )}
                </div>
              )}
              <p className="educationDescription">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
