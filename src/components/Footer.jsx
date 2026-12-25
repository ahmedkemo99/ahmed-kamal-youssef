import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'certifications', label: 'Certifications' },
];

const SOCIALS = [
  { icon: GitHubIcon, href: 'https://github.com/ahmedkemo99', label: 'GitHub' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ahmed-kamal-182814386/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:a.kemo2362003@gmail.com', label: 'Email' },
];

const CONTACT = [
  { label: 'Email', value: 'a.kemo2362003@gmail.com', href: 'mailto:a.kemo2362003@gmail.com' },
  { label: 'Phone', value: '+20 102 413 0996', href: 'tel:+201024130996' },
  { label: 'Location', value: 'Faisal, Giza, Egypt', href: null },
  { label: 'GitHub', value: 'github.com/ahmedkemo99', href: 'https://github.com/ahmedkemo99' },
];

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">Ahmed Kamal<span>.</span></p>
            <p className="footer-tagline">
              AI Engineer &amp; Full Stack Developer building scalable,
              premium web experiences and innovative embedded systems.
            </p>
            <div className="footer-socials">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <div className="footer-links">
              {NAV_LINKS.map((link) => (
                <button key={link.id} onClick={() => scrollTo(link.id)}>
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <dl className="footer-contact">
              {CONTACT.map(({ label, value, href }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                      >
                        {value}
                      </a>
                    ) : value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ahmed Kamal Youssef</p>
          <button className="footer-top-btn" onClick={scrollToTop}>
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
