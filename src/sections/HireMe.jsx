import { ArrowRight, Check } from 'lucide-react';
import { hireReasons } from '../data/profile.js';

export default function HireMe() {
  return (
    <section className="sectionPadding hireMe">
      <div className="container hireBox">
        <div data-aos="fade-right">
          <span className="sectionTag">Why Hire Me</span>
          <h2>Simple code, strong learning mindset, and attention to user experience.</h2>
          <a className="primaryBtn" href="#contact">
            Let’s Talk <ArrowRight size={18} />
          </a>
        </div>
        <ul data-aos="fade-left" data-aos-delay="150">
          {hireReasons.map((reason) => (
            <li key={reason}>
              <Check size={18} /> {reason}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
