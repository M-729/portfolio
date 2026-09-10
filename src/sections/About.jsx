import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { aboutStats, profile } from '../data/profile.js';

export default function About() {
  return (
    <section id="about" className="sectionPadding about">
      <div className="container twoColumns">
        <div data-aos="fade-right">
          <img className="avatarPhoto" src={profile.photo} alt={profile.name} />
          <span className="sectionTag">About Me</span>
          <h2 className="sectionTitle">Building useful digital products with clean design and code.</h2>

          <div className="aboutStats">
            {aboutStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="aboutContent" data-aos="fade-left" data-aos-delay="150">
          <p>
            I’m {profile.name}, a Computer Science graduate and full-stack web developer. I completed training in
            Mobile App Development and AI Prompt Engineering, and I’m currently gaining hands-on experience as a
            Full-Stack Web Developer Intern at Digital Hub through a UNRWA-supported program.
          </p>
          <p>
            My journey covers frontend development, backend fundamentals with Node.js, Express, Django, and
            FastAPI, database design across SQL and NoSQL systems, and UI/UX design with Figma. I aim to keep
            building reliable, well-structured applications while learning from every project.
          </p>

          <div className="aboutCards">
            <div>
              <GraduationCap size={22} />
              <span>{profile.education}</span>
            </div>
            <div>
              <MapPin size={22} />
              <span>{profile.location}</span>
            </div>
            <div>
              <Sparkles size={22} />
              <span>Focused on full-stack web development, API design, and UI/UX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
