import { useEffect, useRef, useState } from 'react';
import { publicFile, site } from '../data/site';
import ThemeSwitch from './ThemeSwitch';

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'open-source', label: 'Open source', href: '#open-source' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'leadership', label: 'Leadership', href: '#leadership' },
  { id: 'news', label: 'News', href: '#news' },
  { id: 'teaching', label: 'Teaching', href: '#teaching' },
];

/**
 * Quiet sticky top navigation bar with scroll-spy active section link,
 * auto-centering mobile jump strip, ⌘K trigger, and reading-progress hairline.
 */
const Header = ({ onOpenCommand }) => {
  const [activeId, setActiveId] = useState('');
  const progressRef = useRef(null);
  const mobileNavRef = useRef(null);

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

  useEffect(() => {
    const nav = mobileNavRef.current;
    if (!activeId || !nav) return;
    const activeLink = nav.querySelector(`a[href="#${activeId}"]`);
    if (!activeLink) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const targetLeft =
      activeLink.offsetLeft - nav.clientWidth / 2 + activeLink.clientWidth / 2;
    nav.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [activeId]);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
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
              width="28"
              height="28"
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

        <div className="header-controls">
          {onOpenCommand && (
            <button
              type="button"
              className="cmd-trigger"
              onClick={onOpenCommand}
              aria-label="Open quick navigation menu (Command K)"
              title="Quick navigation (⌘K)"
            >
              <kbd>⌘K</kbd>
            </button>
          )}
          <ThemeSwitch />
        </div>
      </div>

      <nav
        className="mobile-nav"
        ref={mobileNavRef}
        aria-label="Mobile section navigation"
      >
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

      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
};

export default Header;
