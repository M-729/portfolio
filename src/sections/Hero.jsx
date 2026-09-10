import { ArrowRight, Download, ExternalLink, Mail } from 'lucide-react';
import LinkedinIcon from '../components/LinkedinIcon.jsx';
import { profile } from '../data/profile.js';

export default function Hero() {
  return (
    <section id="home" className="hero sectionPadding">
      <div className="container heroGrid">
        <div className="heroText" data-aos="fade-right">
          <span className="eyebrow">Computer Science Graduate • Lebanon</span>
          <h1>
            Hi, I’m <span>{profile.name}</span>
          </h1>
          <h2>{profile.role}</h2>
          <p>{profile.summary}</p>

          <div className="heroActions">
            <a className="primaryBtn" href={profile.resumeUrl} download>
              Download Resume <Download size={18} />
            </a>
            <a className="secondaryBtn" href="#projects">
              View Projects <ArrowRight size={18} />
            </a>
            <a className="secondaryBtn" href={profile.github} target="_blank" rel="noreferrer">
              <ExternalLink size={18} /> GitHub
            </a>
            <a className="secondaryBtn" href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon size={18} /> LinkedIn
            </a>
          </div>
        </div>

        <div
          className="heroCard"
          aria-label="Professional profile summary card"
          data-aos="fade-left"
          data-aos-delay="150"
        >
          <div className="heroCardTop">
            <img className="avatarCircle" src={profile.photo} alt={profile.name} />
            <span className="statusBadge">
              <span className="statusDot" /> Open to Work
            </span>
          </div>
          <div>
            <p className="cardLabel">Available for</p>
            <h3>Full-Stack & Backend Roles</h3>
          </div>
          <div className="heroStats">
            <div>
              <strong>6+</strong>
              <span>Projects Built</span>
            </div>
            <div>
              <strong>7+</strong>
              <span>Tech Domains</span>
            </div>
          </div>
          <a className="downloadBtn" href="#contact">
            <Mail size={17} /> Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
