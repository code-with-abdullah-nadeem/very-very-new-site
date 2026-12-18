import { CheckCircle2, Phone } from 'lucide-react';
import { SERVICES, SITE } from '../config/site';

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Three Residential Systems</span>
          <h2 className="section-title">
            Connectivity, Television &amp; Protection — Evaluated Without Guesswork
          </h2>
          <p className="section-subtitle">
            Each part of your home infrastructure affects the others. A security camera array needs
            clean upload bandwidth; a multi-TV household needs clear wiring and receiver choices.
            Explore what matters in each category before you lock in a plan.
          </p>
        </div>

        <div className="services-stack">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              id={service.id}
              className={`service-editorial ${idx % 2 === 1 ? 'is-reversed' : ''}`}
            >
              <div className="service-media">
                <div className="service-frame">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </div>
                <p className="service-caption">{service.imageCaption}</p>
              </div>

              <div className="service-content">
                <span className="section-eyebrow">{service.eyebrow}</span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>

                <div className="spec-grid">
                  {service.specs.map((spec) => (
                    <div key={spec.label} className="spec-box">
                      <span className="spec-label">{spec.label}</span>
                      <span className="spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <ul className="check-list">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={18} className="check-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a className="btn btn-pine" href={SITE.phoneHref}>
                  <Phone size={16} aria-hidden="true" />
                  <span>
                    {service.ctaLabel} — <span className="mono">{SITE.phoneShort}</span>
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
