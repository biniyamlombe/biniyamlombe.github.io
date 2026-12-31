import { useState } from 'react';
import Reveal from './Reveal';
import { news } from '../data/site';

const INITIAL_COUNT = 4;

/**
 * News timeline with clean progressive disclosure.
 * Add or reorder items in src/data/site.js (`news`), newest first.
 */
const News = () => {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? news : news.slice(0, INITIAL_COUNT);
  const hasMore = news.length > INITIAL_COUNT;

  return (
    <section className="section news" id="news" aria-labelledby="news-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="news-heading">News</h2>
          {hasMore && (
            <button
              type="button"
              className="section-toggle"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? 'Show recent' : `Show all ${news.length}`}
            </button>
          )}
        </div>
        <ul className="news-feed">
          {visibleItems.map((item) => (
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
