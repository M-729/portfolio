import { ExternalLink, Mail } from 'lucide-react';
import LinkedinIcon from './LinkedinIcon.jsx';
import WhatsappIcon from './WhatsappIcon.jsx';
import { profile } from '../data/profile.js';
import mailtoLink from '../utils/mail.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerContent">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="footerLinks">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <ExternalLink size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <LinkedinIcon size={18} />
          </a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <WhatsappIcon size={18} />
          </a>
          <a href={mailtoLink(profile.email, 'Hello Mohamad')} aria-label="Email Mohamad">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
