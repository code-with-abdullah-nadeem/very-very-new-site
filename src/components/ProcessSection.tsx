import { PROCESS_STEPS } from '../config/site';

export function ProcessSection() {
  return (
    <section id="process" className="section section-sand">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">How Our Desk Works</span>
          <h2 className="section-title">Three Straightforward Steps From Street Check to Active Service</h2>
          <p className="section-subtitle">
            We keep ordering practical and transparent—confirming physical availability first so you
            never waste time on offers that do not serve your address.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <article key={step.number} className="process-card">
              <div>
                <div className="process-num" aria-hidden="true">
                  {step.number}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <div className="process-detail">{step.detail}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
