import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experience } from '../data/profile.js';

export default function Experience() {
  return (
    <section id="experience" className="sectionPadding experience">
      <div className="container">
        <span className="sectionTag" data-aos="fade-up">
          Experience
        </span>
        <h2 className="sectionTitle centerTitle" data-aos="fade-up">
          Where I’ve been putting my skills to work.
        </h2>

        <div className="timeline">
          {experience.map((job, index) => (
            <article
              className="timelineItem"
              key={job.role + job.company}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="timelineIcon">
                <Briefcase size={20} />
              </div>
              <div className="timelineContent">
                <div className="timelineHead">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="timelineCompany">{job.company}</p>
                  </div>
                  <div className="timelineMeta">
                    <span>
                      <Calendar size={15} /> {job.period}
                    </span>
                    <span>
                      <MapPin size={15} /> {job.location}
                    </span>
                  </div>
                </div>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
