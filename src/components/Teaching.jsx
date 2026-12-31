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

const Teaching = () => {
  if (teaching.length === 0) return null;

  return (
    <section className="section" id="teaching" aria-labelledby="teaching-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="teaching-heading">Teaching</h2>
        </div>
        <ul className="teach-list">
          {teaching.map((course) => {
            const names = courseNames(course);
            return (
              <li
                key={`${course.code}-${course.term}`}
                className={`teach-item${names.length > 1 ? ' has-stack' : ''}`}
              >
                <span className="teach-when">
                  <time dateTime={course.dateTime}>{course.term}</time>
                  {course.until && (
                    <>
                      {' – '}
                      <time dateTime={course.untilDateTime}>{course.until}</time>
                    </>
                  )}
                </span>

                <div className="teach-main">
                  <div className="teach-top">
                    {course.href ? (
                      <a
                        className="teach-code"
                        href={course.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {course.code}
                      </a>
                    ) : (
                      <span className="teach-code">{course.code}</span>
                    )}
                    {course.role && <span className="role-badge">{course.role}</span>}
                  </div>

                  {names.length > 1 ? (
                    <ul className="teach-titles">
                      {names.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="teach-title">{names[0]}</p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
};

export default Teaching;
