import { publicFile, site } from '../data/site';
import ThemeSwitch from './ThemeSwitch';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'News', href: '#news' },
  { label: 'Teaching', href: '#teaching' },
];

/**
 * Sticky glass top navigation bar with brand identity, section jump links,
 * and theme switcher.
 */
const Header = () => {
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
            <a key={item.href} href={item.href}>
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
