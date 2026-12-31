import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { experience } from '../data/site';

/**
 * Clean vertical timeline for Experience.
 * The newest/current role starts expanded; earlier roles expand on click
 * so the section stays scannable without losing any detail.
 */
const Experience = () => {
  const [openSet, setOpenSet] = useState(() => new Set([0]));

  if (experience.length === 0) return null;

  const allOpen = openSet.size === experience.length;

  const toggleIndex = (idx) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenSet(new Set([0]));
    } else {
      setOpenSet(new Set(experience.map((_, i) => i)));
    }
  };

  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="experience-heading">Experience</h2>
          {experience.length > 1 && (
            <button type="button" className="section-toggle" onClick={toggleAll}>
              {allOpen ? 'Collapse past roles' : 'Expand all'}
            </button>
          )}
        </div>

        <ol className="timeline">
          {experience.map((item, idx) => {
            const isOpen = openSet.has(idx);
            const hasDetails = Boolean(item.summary || item.highlights?.length);
            return (
              <li
                key={`${item.organization}-${item.startDateTime}`}
                className={`tl-item${item.current ? ' is-current' : ''}${isOpen ? ' is-open' : ''}`}
              >
                <span className="tl-dot" aria-hidden="true" />

                <div className="tl-content">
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
                            <span className="sep" aria-hidden="true">/</span>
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

                      {hasDetails && (
                        <button
                          type="button"
                          className="tl-expand-btn"
                          onClick={() => toggleIndex(idx)}
                          aria-expanded={isOpen}
                          aria-label={`${isOpen ? 'Hide' : 'Show'} details for ${item.role} at ${item.organization}`}
                        >
                          <ChevronDown size={15} strokeWidth={1.85} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {hasDetails && isOpen && (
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
