import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { projects } from '../data/site';

/**
 * Selected work cards. Add projects in src/data/site.js (`projects`).
 * An empty array renders nothing.
 */
const Projects = () => {
  if (projects.length === 0) return null;

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="work-heading">Selected work</h2>
        </div>
        <ul className="work-grid">
          {projects.map((project) => {
            const TitleTag = project.href ? 'a' : 'span';
            return (
              <li key={project.title} className="work-card">
                <div className="work-card-top">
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
                </div>

                <p className="work-blurb">{project.blurb}</p>

                <div className="work-footer">
                  {project.stack?.length > 0 && (
                    <ul className="tag-list" aria-label="Technologies">
                      {project.stack.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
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
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
};

export default Projects;
