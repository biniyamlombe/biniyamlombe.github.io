import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { projects } from '../data/site';

/**
 * Selected work featured bento grid: first project spans full width as the
 * featured card; subsequent projects sit in a balanced 2-column grid.
 */
const Projects = () => {
  if (projects.length === 0) return null;

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="work-heading">Selected work</h2>
        </div>
        <ul className="work-bento">
          {projects.map((project, index) => {
            const TitleTag = project.href ? 'a' : 'span';
            const featured = index === 0 && projects.length > 1;
            return (
              <li
                key={project.title}
                className={`work-card${featured ? ' is-featured' : ''}`}
              >
                <div className="work-card-meta">
                  {project.domain && (
                    <span className="work-domain">{project.domain}</span>
                  )}
                  {project.links?.length > 0 && (
                    <div className="work-links">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          className="work-link"
                          aria-label={`${link.label}, ${project.title}`}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {link.label}
                          <ArrowUpRight size={13} strokeWidth={1.85} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <h3 className="work-title-wrap">
                  <TitleTag
                    className="work-title"
                    {...(project.href
                      ? { href: project.href, target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <span>{project.title}</span>
                    {project.href && (
                      <ArrowUpRight
                        className="work-arrow"
                        size={16}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    )}
                  </TitleTag>
                </h3>

                <p className="work-blurb">{project.blurb}</p>

                {project.stack?.length > 0 && (
                  <div className="work-footer">
                    <ul className="tag-list" aria-label="Technologies">
                      {project.stack.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
};

export default Projects;
