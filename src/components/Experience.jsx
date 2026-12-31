import { MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { experience } from '../data/site';

/**
 * Vertical timeline for Experience with all role details visible.
 */
const Experience = () => {
  if (experience.length === 0) return null;

  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="experience-heading">Experience</h2>
        </div>

        <ol className="timeline">
          {experience.map((item) => {
            const hasDetails = Boolean(item.summary || item.highlights?.length);
            return (
              <li
                key={`${item.organization}-${item.startDateTime}`}
                className={`tl-item${item.current ? ' is-current' : ''}`}
              >
                <span className="tl-dot" aria-hidden="true" />

                <div className="tl-card">
                  <div className="tl-header">
                    <div className="tl-main">
                      <div className="tl-title-row">
                        <h3 className="tl-role">{item.role}</h3>
                        {item.type && <span className="role-badge">{item.type}</span>}
                        {item.current && (
                          <span className="present-badge">
                            <span className="present-dot" aria-hidden="true" />
                            Present
                          </span>
                        )}
                      </div>

                      <div className="tl-sub-row">
                        <span className="tl-org">
                          {item.href ? (
                            <a href={item.href} target="_blank" rel="noopener noreferrer">
                              {item.organization}
                            </a>
                          ) : (
                            item.organization
                          )}
                        </span>
                        {item.location && (
                          <>
                            <span className="sep" aria-hidden="true">·</span>
                            <span className="tl-loc">
                              <MapPin size={12} strokeWidth={1.75} aria-hidden="true" />
                              {item.location}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="tl-right">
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

                  {hasDetails && (
                    <div className="tl-details">
                      {item.summary && <p className="lead-summary">{item.summary}</p>}
                      {item.highlights?.length > 0 && (
                        <ul className="lead-highlights">
                          {item.highlights.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
};

export default Experience;
