import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { education } from '../data/site';

/**
 * Education bento grid. Add or reorder degrees in src/data/site.js (`education`).
 * Keep newest first. An empty array renders nothing.
 */
const Education = () => {
  if (education.length === 0) return null;

  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="education-heading">Education</h2>
        </div>
        <ul className="ed-grid">
          {education.map((item) => (
            <li key={`${item.school}-${item.dateTime}`} className="ed-card">
              <time className="row-date" dateTime={item.dateTime}>
                {item.date}
              </time>
              <div className="ed-school-wrap">
                {item.href ? (
                  <a
                    className="ed-school"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{item.school}</span>
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="ed-school">{item.school}</span>
                )}
              </div>
              <p className="ed-degree">{item.degree}</p>
              {item.detail && <p className="ed-honor">{item.detail}</p>}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default Education;
