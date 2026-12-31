import Reveal from './Reveal';
import { honors } from '../data/site';

/**
 * Compact Honors & awards list.
 * Edit entries in src/data/site.js (`honors`).
 */
const Honors = () => {
  if (honors.length === 0) return null;

  return (
    <section className="section" id="honors" aria-labelledby="honors-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="honors-heading">Honors &amp; certifications</h2>
        </div>
        <ul className="service-list">
          {honors.map((item) => (
            <li key={`${item.title}-${item.date}`} className="service-item">
              {item.dateTime ? (
                <time className="service-date" dateTime={item.dateTime}>
                  {item.date}
                </time>
              ) : (
                <span className="service-date">{item.date}</span>
              )}
              <p className="service-body">
                {item.href ? (
                  <a
                    className="service-venue"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.title}
                  </a>
                ) : (
                  <span className="service-venue">{item.title}</span>
                )}
                {item.issuer ? `, ${item.issuer}` : ''}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default Honors;
