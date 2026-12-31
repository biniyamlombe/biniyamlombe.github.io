import Reveal from './Reveal';
import { news } from '../data/site';

/**
 * News timeline. Add or reorder items in src/data/site.js (`news`).
 * Keep newest entries first in that array.
 */
const News = () => {
  return (
    <section className="section news" id="news" aria-labelledby="news-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="news-heading">News</h2>
        </div>
        <ul className="news-feed">
          {news.map((item) => (
            <li key={item.date + item.parts[0].text} className="news-item">
              <time className="news-date" dateTime={item.dateTime}>
                {item.date}
              </time>
              <div className="news-body">
                <p>
                  {item.parts.map((part) =>
                    part.href ? (
                      <a
                        key={part.text}
                        href={part.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {part.text}
                      </a>
                    ) : (
                      <span key={part.text}>{part.text}</span>
                    ),
                  )}
                </p>
                {item.notes?.length > 0 && (
                  <ul className="news-notes">
                    {item.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default News;
