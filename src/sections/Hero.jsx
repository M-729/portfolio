import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile.js';

export default function Hero() {
  return (
    <section id="home" className="hero sectionPadding">
      <div className="container heroGrid">
        <div className="heroText">
          <span className="eyebrow">Fresh CS Graduate • Lebanon</span>
          <h1>
            Hi, I’m <span>{profile.name}</span>
          </h1>
          <h2>{profile.role}</h2>
          <p>{profile.summary}</p>

          <div className="heroActions">
            <a className="primaryBtn" href="#projects">
              View Projects <ArrowRight size={18} />
            </a>
            <a className="secondaryBtn" href={profile.github} target="_blank" rel="noreferrer">
              <ExternalLink size={18} /> GitHub
            </a>
          </div>
        </div>

        <div className="heroCard" aria-label="Professional profile summary card">
          <div className="avatarCircle">MA</div>
          <div>
            <p className="cardLabel">Available for</p>
            <h3>Frontend & Full Stack Roles</h3>
          </div>
          <div className="heroStats">
            <div>
              <strong>2+</strong>
              <span>Web Projects</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>Technologies</span>
            </div>
          </div>
          <a className="downloadBtn" href="#contact">
            <Download size={17} /> Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
