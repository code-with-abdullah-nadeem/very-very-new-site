import { Clock, Globe, Mail, Phone } from 'lucide-react';
import { SITE } from '../config/site';

export function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-plain-shell">
          <div className="contact-plain-top">
            <div>
              <span className="section-tag" style={{ color: '#d4f358' }}>
                Direct Consultation Desk
              </span>
              <h2>Speak Directly With Our Team</h2>
              <p>
                No forms, no waiting for callbacks. Call our toll-free line to check street-level
                internet speeds, live cable TV packages, or home security options at your address.
              </p>
            </div>
            <div>
              <a className="btn btn-citron btn-lg mono" href={SITE.phoneHref}>
                <Phone size={18} aria-hidden="true" />
                <span>Call {SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="contact-plain-grid">
            <div className="contact-plain-cell">
              <span className="contact-plain-label">
                <Phone size={14} aria-hidden="true" />
                <span>Toll-Free Line</span>
              </span>
              <a href={SITE.phoneHref} className="contact-plain-value mono">
                {SITE.phoneDisplay}
              </a>
            </div>

            <div className="contact-plain-cell">
              <span className="contact-plain-label">
                <Mail size={14} aria-hidden="true" />
                <span>Email Support</span>
              </span>
              <a href={`mailto:${SITE.email}`} className="contact-plain-value">
                {SITE.email}
              </a>
            </div>

            <div className="contact-plain-cell">
              <span className="contact-plain-label">
                <Clock size={14} aria-hidden="true" />
                <span>Desk Hours</span>
              </span>
              <span className="contact-plain-value">{SITE.hours}</span>
            </div>

            <div className="contact-plain-cell">
              <span className="contact-plain-label">
                <Globe size={14} aria-hidden="true" />
                <span>Operating Entity</span>
              </span>
              <span className="contact-plain-value">{SITE.legalName}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
