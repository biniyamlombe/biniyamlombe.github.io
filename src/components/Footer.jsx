import { site } from '../data/site';
import VisitCounter from './VisitCounter';

/**
 * Minimal top-bordered footer with copyright and shared visit counter.
 */
const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="copyright">
          {site.name}
          <span className="copyright-mark"> © </span>
          {new Date().getFullYear()}
        </p>
        <div className="footer-meta">
          <VisitCounter />
          <a className="footer-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
