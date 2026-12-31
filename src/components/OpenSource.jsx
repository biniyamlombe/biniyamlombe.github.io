import { ArrowUpRight, GitMerge, GitPullRequest } from 'lucide-react';
import Reveal from './Reveal';
import { openSource } from '../data/site';

/**
 * Open Source contributions section with linked merged PRs.
 * Edit entries in src/data/site.js (`openSource`).
 */
const OpenSource = () => {
  if (openSource.length === 0) return null;

  return (
    <section className="section" id="open-source" aria-labelledby="open-source-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="open-source-heading">Open source</h2>
        </div>
        <ul className="lead-list">
          {openSource.map((item) => (
            <li key={item.organization} className="lead-card">
              <div className="lead-top">
                <div className="lead-titles">
                  <div className="teach-top">
                    <span className="icon-chip" aria-hidden="true">
                      <GitPullRequest size={14} strokeWidth={1.85} />
                    </span>
                    <h3 className="lead-role">{item.role}</h3>
                  </div>
                  <p className="lead-org">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.organization}
                      </a>
                    ) : (
                      item.organization
                    )}
                  </p>
                </div>

                {item.links?.length > 0 && (
                  <div className="work-links">
                    {item.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="work-link-pill"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight size={13} strokeWidth={1.9} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {item.summary && <p className="lead-summary">{item.summary}</p>}

              {item.prs?.length > 0 && (
                <ul className="pr-list" aria-label={`Merged pull requests in ${item.organization}`}>
                  {item.prs.map((pr) => (
                    <li key={pr.number} className="pr-item">
                      <a
                        href={pr.href}
                        className="pr-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitMerge className="pr-icon" size={14} strokeWidth={1.9} aria-hidden="true" />
                        <span className="pr-num">{pr.number}</span>
                        <span className="pr-title">{pr.title}</span>
                        <ArrowUpRight className="pr-arrow" size={13} strokeWidth={1.85} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {item.stack?.length > 0 && (
                <div className="work-footer">
                  <ul className="tag-list" aria-label="Technologies">
                    {item.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default OpenSource;
