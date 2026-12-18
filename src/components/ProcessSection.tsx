import { PROCESS_STEPS } from '../config/site';

const ETAS = ['~2 MIN CHECK', 'CLEAR LINE-BY-LINE REVIEW', '2–7 DAY ACTIVATION'];

export function ProcessSection() {
  return (
    <section id="process" className="section section-dark">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-tag">Verification Protocol</span>
            <h2 className="section-title">Three Practical Steps From Address Check to Live Service</h2>
          </div>
          <p className="section-desc">
            We confirm exact physical street availability first—eliminating wasted calls, phantom
            promos, and mismatched router or cable box orders.
          </p>
        </div>

        <div className="rail-grid">
          {PROCESS_STEPS.map((step, idx) => (
            <article key={step.number} className="rail-step">
              <div>
                <div className="rail-top">
                  <span className="rail-num">{step.number}</span>
                  <span className="rail-eta">{ETAS[idx] ?? 'STEP'}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <div className="rail-foot">{step.detail}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
