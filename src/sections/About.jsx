import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../data/profile.js';

export default function About() {
  return (
    <section id="about" className="sectionPadding about">
      <div className="container twoColumns">
        <div>
          <span className="sectionTag">About Me</span>
          <h2 className="sectionTitle">Building useful digital products with clean design and code.</h2>
        </div>
        <div className="aboutContent">
          <p>
            I’m {profile.name}, a full stack developer and UI/UX designer. I recently graduated in Computer Science from Lebanese International University (LIU), and I’m focused on improving my skills through real web projects.
          </p>
          <p>
            My learning journey started with programming fundamentals, then moved into frontend development, React, backend basics, databases, and modern user interface design. I aim to become a developer who can understand the user, structure the code well, and deliver reliable web applications.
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
              <span>Focused on React, full stack development, and UI/UX design</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
