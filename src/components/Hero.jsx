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
 * Signature Hero card with ambient backdrop, framed portrait,
 * live status pill, prominent CTAs, and social links.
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
        <div className="hero-surface">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{site.availability}</span>
              </div>

              <h1 id="hero-heading" className="hero-name">
                {site.name}
              </h1>

              <p className="hero-sub">
                <span className="hero-role-highlight">ML Researcher &amp; Engineer</span>
                <span className="sep" aria-hidden="true">·</span>
                <span>{site.role}</span>
                <span className="sep" aria-hidden="true">·</span>
                <a
                  className="location-link"
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
                  {site.location}
                </a>
              </p>

              <div className="hero-prose">
                <p>
                  I am a Machine Learning Researcher at{' '}
                  <a href={site.schoolHref} target="_blank" rel="noopener noreferrer">
                    {site.school}
                  </a>
                  , where I recently completed my {site.degree}. I work on machine
                  learning that is capable and trustworthy: building models and
                  evaluation pipelines across language, vision, and geospatial domains
                  while protecting the people whose data trains them.
                </p>
                <p>
                  I am open to software engineering and machine learning roles. The
                  fastest way to reach me is by <a href={`mailto:${site.email}`}>email</a>.
                </p>
              </div>

              <div className="hero-actions">
                {cvContact && (
                  <a
                    className="btn btn-primary"
                    href={cvContact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText size={15} strokeWidth={1.85} aria-hidden="true" />
                    <span>Resume / CV</span>
                  </a>
                )}

                <button
                  type="button"
                  className={`btn btn-secondary${copied ? ' is-copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} strokeWidth={1.85} aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                {coffeeContact && (
                  <a
                    className="btn btn-secondary"
                    href={coffeeContact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Coffee size={15} strokeWidth={1.85} aria-hidden="true" />
                    <span>Coffee chat</span>
                  </a>
                )}
              </div>
            </div>

            <div className="hero-media">
              <div className="portrait-frame">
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
                  <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item.name}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </Reveal>
    </section>
  );
};

export default Hero;
