import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Coffee,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Twitter,
} from 'lucide-react';
import Reveal from './Reveal';
import { publicFile, site } from '../data/site';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  scholar: GraduationCap,
  twitter: Twitter,
};

/**
 * Clean, unboxed editorial-engineering Hero.
 */
const Hero = () => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const cvContact = site.contacts.find((c) => c.icon === 'cv');
  const coffeeContact = site.contacts.find((c) => c.icon === 'coffee');
  const socialContacts = site.contacts.filter((c) =>
    Object.prototype.hasOwnProperty.call(SOCIAL_ICONS, c.icon),
  );

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section className="hero" id="about" aria-labelledby="hero-heading">
      <Reveal immediate>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="status-line hero-stagger" style={{ '--stagger': 0 }}>
              <span className="status-dot" aria-hidden="true" />
              <span>{site.availability}</span>
            </p>

            <h1 id="hero-heading" className="hero-name hero-stagger" style={{ '--stagger': 1 }}>
              {site.name}
            </h1>

            <p className="hero-sub hero-stagger" style={{ '--stagger': 2 }}>
              <span>IFC, World Bank Group</span>
              <span className="sep" aria-hidden="true">/</span>
              <span>ML Researcher, Yale</span>
              <span className="sep" aria-hidden="true">/</span>
              <a
                className="location-link"
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
                {site.location}
              </a>
            </p>

            <div className="hero-prose hero-stagger" style={{ '--stagger': 3 }}>
              <p>
                I am joining the{' '}
                <a href="https://www.ifc.org/" target="_blank" rel="noopener noreferrer">
                  International Finance Corporation (IFC)
                </a>
                , World Bank Group, as an intern in CIT Architecture &amp; Technology in
                January 2027, while continuing my work as a Machine Learning Researcher at{' '}
                <a href={site.schoolHref} target="_blank" rel="noopener noreferrer">
                  {site.school}
                </a>
                , where I recently completed my {site.degree}.
              </p>
              <p>
                I work on machine learning that is capable and trustworthy: building
                models and evaluation pipelines across language, vision, and geospatial
                domains while protecting the people whose data trains them. The fastest
                way to reach me is by <a href={`mailto:${site.email}`}>email</a>.
              </p>
            </div>

            <div className="hero-actions hero-stagger" style={{ '--stagger': 4 }}>
              {cvContact && (
                <a
                  className="btn btn-primary"
                  href={cvContact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Resume / CV</span>
                </a>
              )}

              <button
                type="button"
                className={`btn btn-secondary${copied ? ' is-copied' : ''}`}
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                <span key={copied ? 'copied' : 'copy'} className="btn-state">
                  {copied ? (
                    <>
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </span>
              </button>

              {coffeeContact && (
                <a
                  className="btn btn-secondary"
                  href={coffeeContact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Coffee size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Coffee chat</span>
                </a>
              )}
            </div>
          </div>

          <div className="hero-media hero-stagger" style={{ '--stagger': 2 }}>
            <picture className="hero-avatar">
              <source srcSet={publicFile('headshot.webp')} type="image/webp" />
              <img
                src={publicFile('headshot.jpg')}
                alt={`${site.name}, ${site.role}`}
                width="640"
                height="640"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
        </div>

        <nav className="social-row" aria-label="Profiles">
          {socialContacts.map((item) => {
            const Icon = SOCIAL_ICONS[item.icon];
            return (
              <a
                key={item.name}
                className="social-link"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>
      </Reveal>
    </section>
  );
};

export default Hero;
