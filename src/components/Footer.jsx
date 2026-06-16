import { ExternalLink, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';
import gmailLink from '../utils/mail.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerContent">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="footerLinks">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <ExternalLink size={18} />
          </a>
          <a href={gmailLink(profile.email, 'Hello Mohamad')} target="_blank" rel="noreferrer noopener" aria-label="Email Mohamad">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
