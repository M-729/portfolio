import { ExternalLink, Mail, Phone } from 'lucide-react';
import { profile } from '../data/profile.js';
import gmailLink from '../utils/mail.js';

export default function Contact() {
  return (
    <section id="contact" className="sectionPadding contact">
      <div className="container contactGrid">
        <div>
          <span className="sectionTag">Contact</span>
          <h2 className="sectionTitle">Have a project or opportunity?</h2>
          <p>
            I’m open to frontend, full stack, and UI/UX opportunities where I can learn, contribute, and build professional web experiences.
          </p>

          <div className="contactLinks">
            <a href={gmailLink(profile.email, 'Hello Mohamad')} target="_blank" rel="noreferrer noopener">
              <Mail size={20} /> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <Phone size={20} /> {profile.phone}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <ExternalLink size={20} /> GitHub Profile
            </a>
          </div>
        </div>

        <form className="contactForm" onSubmit={(event) => event.preventDefault()}>
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="your@email.com" />
          </label>
          <label>
            Message
            <textarea rows="5" placeholder="Tell me about your project"></textarea>
          </label>
          <button type="submit">Send Message</button>
          <small>This is a frontend-only form for portfolio display.</small>
        </form>
      </div>
    </section>
  );
}
