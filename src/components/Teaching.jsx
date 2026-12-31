import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { teaching } from '../data/site';

/**
 * Teaching list. Add or reorder courses in src/data/site.js (`teaching`).
 * Keep newest terms first in that array.
 */
function courseNames(course) {
  if (Array.isArray(course.titles) && course.titles.length > 0) return course.titles;
  return course.title ? [course.title] : [];
}

function roleClass(role) {
  if (role === 'Head TA' || role === 'Lecturer') return 'role-badge is-lead';
  return 'role-badge';
}

const Teaching = () => {
  if (teaching.length === 0) return null;

  return (
    <section className="section" id="teaching" aria-labelledby="teaching-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="teaching-heading">Teaching</h2>
        </div>
        <ul className="teach-card-list">
          {teaching.map((course) => {
            const names = courseNames(course);
            return (
              <li key={`${course.code}-${course.term}`} className="teach-row">
                <div className="teach-row-top">
                  <div className="teach-identity">
                    {course.href ? (
                      <a
                        className="teach-code"
                        href={course.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{course.code}</span>
                        <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="teach-code">{course.code}</span>
                    )}
                    {course.role && (
                      <span className={roleClass(course.role)}>{course.role}</span>
                    )}
                  </div>

                  <span className="row-date">
                    <time dateTime={course.dateTime}>{course.term}</time>
                    {course.until && (
                      <>
                        {' – '}
                        <time dateTime={course.untilDateTime}>{course.until}</time>
                      </>
                    )}
                  </span>
                </div>

                {names.length > 1 ? (
                  <ul className="teach-chips" aria-label={`Courses at ${course.code}`}>
                    {names.map((name) => (
                      <li key={name} className="teach-chip">
                        {name}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="teach-title">{names[0]}</p>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
};

export default Teaching;
