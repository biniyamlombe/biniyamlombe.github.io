import { ArrowUp } from 'lucide-react';
import { site } from '../data/site';
import VisitCounter from './VisitCounter';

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
          <span className="footer-rule" aria-hidden="true" />
          <a className="back-to-top" href="#top">
            <span>Top</span>
            <ArrowUp size={13} strokeWidth={1.85} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
