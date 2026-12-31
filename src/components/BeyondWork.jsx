import { MapPin, Radio } from 'lucide-react';
import Reveal from './Reveal';
import { beyondWork } from '../data/site';

/**
 * Beyond work section for hobbies and creative pursuits.
 * Edit entries in src/data/site.js (`beyondWork`).
 */
const BeyondWork = () => {
  if (beyondWork.length === 0) return null;

  return (
    <section className="section" id="beyond-work" aria-labelledby="beyond-work-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="beyond-work-heading">Beyond work</h2>
        </div>
        <ul className="lead-list">
          {beyondWork.map((item) => (
            <li key={`${item.title}-${item.startDateTime}`} className="lead-card">
              <div className="lead-top">
                <div className="lead-titles">
                  <div className="teach-top">
                    <Radio size={15} strokeWidth={1.8} aria-hidden="true" />
                    <h3 className="lead-role">{item.title}</h3>
                  </div>
                  <p className="lead-org">{item.place}</p>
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

export default BeyondWork;
