import Reveal from './Reveal';
import { service } from '../data/site';

/**
 * Service list. Add reviewing and other service in src/data/site.js (`service`).
 * Keep newest first. An empty array renders nothing.
 */
const Service = () => {
  if (service.length === 0) return null;

  return (
    <section className="section" id="service" aria-labelledby="service-heading">
      <Reveal>
        <div className="section-head">
          <h2 id="service-heading">Service</h2>
        </div>
        <ul className="service-list">
          {service.map((item) => (
            <li key={`${item.venue}-${item.dateTime}-${item.role}`} className="service-item">
              <time className="service-date" dateTime={item.dateTime}>
                {item.date}
              </time>
              <p className="service-body">
                {item.href ? (
                  <a
                    className="service-venue"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.venue}
                  </a>
                ) : (
                  <span className="service-venue">{item.venue}</span>
                )}
                {` — ${item.role}.`}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default Service;
