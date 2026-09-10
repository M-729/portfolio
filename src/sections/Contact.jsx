import { useState } from 'react';
import { ExternalLink, Loader2, Mail, Phone, Send } from 'lucide-react';
import LinkedinIcon from '../components/LinkedinIcon.jsx';
import WhatsappIcon from '../components/WhatsappIcon.jsx';
import { profile } from '../data/profile.js';
import mailtoLink from '../utils/mail.js';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', profile.web3formsKey);
    formData.append('subject', `New portfolio message from ${formData.get('name')}`);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="sectionPadding contact">
      <div className="container contactGrid">
        <div data-aos="fade-right">
          <span className="sectionTag">Contact</span>
          <h2 className="sectionTitle">Have a project or opportunity?</h2>
          <p>
           I’m a Full-Stack Web Developer focused on building modern, reliable web applications. If you have a project or opportunity in mind, let’s connect and build something great together.

          </p>

          <div className="contactLinks">
            <a href={mailtoLink(profile.email, 'Hello Mohamad')}>
              <Mail size={20} /> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <Phone size={20} /> {profile.phone}
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              <WhatsappIcon size={20} /> WhatsApp
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <ExternalLink size={20} /> GitHub Profile
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon size={20} /> LinkedIn Profile
            </a>
          </div>
        </div>

        <form className="contactForm" onSubmit={handleSubmit} data-aos="fade-left" data-aos-delay="150">
          <input type="checkbox" name="botcheck" className="botcheck" tabIndex="-1" autoComplete="off" />

          <label>
            Name
            <input type="text" name="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="your@email.com" required />
          </label>
          <label>
            Message
            <textarea rows="5" name="message" placeholder="Tell me about your project" required></textarea>
          </label>

          <button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? (
              <>
                <Loader2 size={18} className="spin" /> Sending...
              </>
            ) : (
              <>
                <Send size={18} /> Send Message
              </>
            )}
          </button>

          {status === 'success' && <small className="formSuccess">Message sent — thanks! I’ll get back to you soon.</small>}
          {status === 'error' && <small className="formError">Something went wrong. Please try emailing me directly.</small>}
        </form>
      </div>
    </section>
  );
}
