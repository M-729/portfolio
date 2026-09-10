import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks, profile } from '../data/profile.js';
import mailtoLink from '../utils/mail.js';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <nav className="nav container">
        <a href="#home" className="logo" aria-label="Go to home section">
          <img src={profile.photo} alt={profile.name} />
        </a>

        <button
          className="menuButton"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`navLinks ${isOpen ? 'show' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="navCta" href={mailtoLink(profile.email, 'Hiring Inquiry')}>
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  );
}
