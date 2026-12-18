import { FormEvent, useState } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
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
    <section id="contact" className="section">
      <div className="container">
        <div className="dispatch-box">
          <div className="dispatch-left">
            <div>
              <span className="section-tag" style={{ color: '#d4f358' }}>
                Direct Consultation Desk
              </span>
              <h2>Ready to Verify Your Street Address?</h2>
              <p>
                Speak with a specialist at {SITE.brandName} to check real fiber, cable TV, and
                monitored home security options reaching your home today.
              </p>

              <a className="btn btn-citron btn-lg mono" href={SITE.phoneHref}>
                <Phone size={17} aria-hidden="true" />
                <span>Call {SITE.phoneDisplay}</span>
              </a>
            </div>

            <div className="dispatch-meta-list">
              <div className="dispatch-meta-row">
                <span>Toll-Free Line</span>
                <a href={SITE.phoneHref} className="mono">
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div className="dispatch-meta-row">
                <span>Email Desk</span>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
              <div className="dispatch-meta-row">
                <span>Operating Hours</span>
                <strong>{SITE.hours}</strong>
              </div>
              <div className="dispatch-meta-row">
                <span>Web Domain</span>
                <strong className="mono">{SITE.domain}</strong>
              </div>
            </div>
          </div>

          <div className="dispatch-right">
            {submitted ? (
              <div className="form-success" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
                  <CheckCircle2 size={20} color="#0a5c36" aria-hidden="true" />
                  <h4 style={{ margin: 0 }}>Callback Note Saved</h4>
                </div>
                <p>
                  Thank you, <strong>{name}</strong>. For immediate street-level verification on{' '}
                  <strong>{interest}</strong>
                  {zip ? ` (ZIP ${zip})` : ''}, you can reach our toll-free desk directly at{' '}
                  <strong className="mono">{SITE.phoneDisplay}</strong>.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                  <a className="btn btn-obsidian btn-sm mono" href={SITE.phoneHref}>
                    <Phone size={14} aria-hidden="true" />
                    <span>Call {SITE.phoneShort}</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost-light btn-sm"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setZip('');
                    }}
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3>Request a Street-Check Callback</h3>
                <p>
                  Prefer a return call? Leave your ZIP and service focus, or dial{' '}
                  <a href={SITE.phoneHref} className="mono" style={{ color: '#0a5c36', fontWeight: 600 }}>
                    {SITE.phoneShort}
                  </a>{' '}
                  now.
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
                      <label htmlFor="cb-zip">5-Digit ZIP</label>
                      <input
                        id="cb-zip"
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        placeholder="75024"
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

                  <button type="submit" className="btn btn-emerald btn-block btn-lg">
                    Request Callback
                  </button>

                  <p className="form-consent">
                    Submitting requests a follow-up from {SITE.brandName} ({SITE.domain}) regarding
                    residential connectivity or security options with zero obligation to purchase.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
