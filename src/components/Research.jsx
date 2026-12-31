import Reveal from './Reveal';
import { interestsCopy, site } from '../data/site';

/**
 * Interests 2-column split with scannable focus chips.
 */
const Research = () => {
  return (
    <section className="section" id="interests" aria-labelledby="interests-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="interests-heading">Interests</h2>
        </div>
        <div className="interests-split">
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
        </div>
      </Reveal>
    </section>
  );
};

export default Research;
