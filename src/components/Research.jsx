import Reveal from './Reveal';
import { interestsCopy, site } from '../data/site';

/**
 * Interests section with scannable focus tags from site.knowsAbout.
 */
const Research = () => {
  return (
    <section className="section" id="interests" aria-labelledby="interests-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="interests-heading">Interests</h2>
        </div>
        <p className="prose">{interestsCopy}</p>
        {site.knowsAbout?.length > 0 && (
          <ul className="topic-list" aria-label="Focus areas">
            {site.knowsAbout.map((topic) => (
              <li key={topic} className="topic-pill">
                {topic}
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </section>
  );
};

export default Research;
