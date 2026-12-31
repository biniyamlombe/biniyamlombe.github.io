import { useEffect, useState } from 'react';
import { publicFile, site } from '../data/site';
import ThemeSwitch from './ThemeSwitch';

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'leadership', label: 'Leadership', href: '#leadership' },
  { id: 'news', label: 'News', href: '#news' },
  { id: 'teaching', label: 'Teaching', href: '#teaching' },
];

/**
 * Sticky glass top navigation bar with brand identity, scroll-spy active
 * section links, and segmented theme switcher.
 */
const Header = () => {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0 || typeof IntersectionObserver !== 'function') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={`${site.name}, back to top`}>
          <picture className="brand-avatar">
            <source srcSet={publicFile('headshot.webp')} type="image/webp" />
            <img
              src={publicFile('headshot.jpg')}
              alt=""
              width="32"
              height="32"
              decoding="async"
            />
          </picture>
          <span className="brand-name">{site.name}</span>
        </a>

        <nav className="header-nav" aria-label="Section navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeId === item.id ? 'is-active' : undefined}
              aria-current={activeId === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ThemeSwitch />
      </div>
    </header>
  );
};

export default Header;
