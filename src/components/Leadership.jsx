import { MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { leadership } from '../data/site';

/**
 * Leadership & volunteering section.
 * Edit entries in src/data/site.js (`leadership`).
 */
const Leadership = () => {
  if (leadership.length === 0) return null;

  return (
    <section className="section" id="leadership" aria-labelledby="leadership-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="leadership-heading">Leadership &amp; volunteering</h2>
        </div>
        <ul className="lead-list">
          {leadership.map((item) => (
            <li
              key={`${item.organization}-${item.startDateTime}`}
              className={`lead-card${item.featured ? ' is-feature' : ''}`}
            >
              <div className="lead-top">
                <div className="lead-titles">
                  <div className="teach-top">
                    <h3 className="lead-role">{item.role}</h3>
                    {item.category && <span className="role-badge">{item.category}</span>}
                    {item.current && (
                      <span className="present-badge">
                        <span className="present-dot" aria-hidden="true" />
                        Present
                      </span>
                    )}
                  </div>
                  <p className="lead-org">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.organization}
                      </a>
                    ) : (
                      item.organization
                    )}
                  </p>
                </div>

                <div className="lead-meta">
                  <span className="row-date">
                    <time dateTime={item.startDateTime}>{item.start}</time>
                    {item.end && (
                      <>
                        {' – '}
                        {item.endDateTime ? (
                          <time dateTime={item.endDateTime}>{item.end}</time>
                        ) : (
                          item.end
                        )}
                      </>
                    )}
                  </span>
                </div>
              </div>

              {item.location && (
                <p className="lead-location">
                  <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
              )}

              {item.summary && <p className="lead-summary">{item.summary}</p>}

              {item.stats?.length > 0 && (
                <dl className="stat-row">
                  {item.stats.map((stat) => (
                    <div key={stat.label} className="stat-item">
                      <dt>{stat.label}</dt>
                      <dd>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {item.highlights?.length > 0 && (
                <ul className="lead-highlights">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default Leadership;
