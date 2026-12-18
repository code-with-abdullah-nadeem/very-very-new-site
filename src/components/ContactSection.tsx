import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, Phone } from 'lucide-react';
import { SITE } from '../config/site';

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [interest, setInterest] = useState('Internet + Cable TV Bundle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section-pine">
      <div className="container contact-grid">
        <div>
          <span className="section-eyebrow">Direct Consultation Desk</span>
          <h2 className="section-title">Speak With a Residential Specialist Today</h2>
          <p className="section-subtitle">
            Whether you are moving into a new home, upgrading away from slow uploads, or adding 24/7
            monitored entry security, call our toll-free line for a straightforward street-level
            check.
          </p>

          <div style={{ marginTop: '1.75rem' }}>
            <a className="btn btn-copper btn-lg mono" href={SITE.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              <span>Call Now: {SITE.phoneDisplay}</span>
            </a>
          </div>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Phone size={19} />
              </div>
              <div>
                <h3>Toll-Free Consultation Line</h3>
                <a href={SITE.phoneHref} className="mono">
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Mail size={19} />
              </div>
              <div>
                <h3>Email Inquiries</h3>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Clock size={19} />
              </div>
              <div>
                <h3>Desk Operating Hours</h3>
                <p>{SITE.hours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="callback-form-card">
          {submitted ? (
            <div className="form-success" role="status">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <CheckCircle2 size={22} color="#1a4b39" aria-hidden="true" />
                <h4 style={{ margin: 0 }}>Callback Note Recorded</h4>
              </div>
              <p>
                Thank you, <strong>{name}</strong>. For the fastest street-level availability check
                for <strong>{interest}</strong>
                {zip ? ` in ZIP ${zip}` : ''}, you can also reach our desk immediately at{' '}
                <strong className="mono">{SITE.phoneDisplay}</strong>.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a className="btn btn-copper mono" href={SITE.phoneHref}>
                  <Phone size={16} aria-hidden="true" />
                  <span>Call {SITE.phoneShort}</span>
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setZip('');
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3>Request a Street-Check Callback</h3>
              <p>
                Leave your details and preferred service below, or call{' '}
                <a href={SITE.phoneHref} className="mono" style={{ color: '#c2532b', fontWeight: 600 }}>
                  {SITE.phoneShort}
                </a>{' '}
                directly for immediate assistance.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="cb-name">Full Name</label>
                    <input
                      id="cb-name"
                      type="text"
                      required
                      placeholder="Jordan Ellis"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="cb-phone">Phone Number</label>
                    <input
                      id="cb-phone"
                      type="tel"
                      required
                      placeholder="(555) 234-5678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="cb-zip">5-Digit ZIP Code</label>
                    <input
                      id="cb-zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      placeholder="e.g. 60614"
                      className="mono"
                      value={zip}
                      onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="cb-interest">Service Focus</label>
                    <select
                      id="cb-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                    >
                      <option>Home Internet Only</option>
                      <option>Cable &amp; Live TV Only</option>
                      <option>Smart Home Security</option>
                      <option>Internet + Cable TV Bundle</option>
                      <option>Full Home (Internet + TV + Security)</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn btn-pine btn-block btn-lg">
                  Request Availability Callback
                </button>

                <p className="form-consent">
                  By submitting this form, you request a follow-up from {SITE.brandName} ({SITE.domain})
                  regarding residential internet, TV, or home security options. Submitting does not
                  obligate you to purchase any service.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
