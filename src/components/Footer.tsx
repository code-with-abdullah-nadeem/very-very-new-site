import { Phone } from 'lucide-react';
import { SITE } from '../config/site';
import { BrandMark, PageRoute } from './Header';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a
              href="/"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}
              onClick={(e) => go(e, '/')}
              aria-label={`${SITE.brandName} home`}
            >
              <BrandMark />
              <span className="brand-text">
                <span className="brand-name">{SITE.brandName}</span>
                <span className="brand-domain">{SITE.domain}</span>
              </span>
            </a>

            <p className="footer-summary">
              Independent residential consultation desk helping U.S. households verify street-level
              fiber and cable internet, live TV channel packages, and 24/7 monitored home security.
            </p>

            <a className="btn btn-citron btn-sm mono" href={SITE.phoneHref}>
              <Phone size={14} aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="/#internet" onClick={(e) => go(e, '/', '#internet')}>
                  Home Internet &amp; Fiber
                </a>
              </li>
              <li>
                <a href="/#tv" onClick={(e) => go(e, '/', '#tv')}>
                  Cable &amp; Live TV
                </a>
              </li>
              <li>
                <a href="/#security" onClick={(e) => go(e, '/', '#security')}>
                  Smart Home Security
                </a>
              </li>
              <li>
                <a href="/#planner" onClick={(e) => go(e, '/', '#planner')}>
                  Home Stack Builder
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Desk &amp; Specs</h4>
            <ul>
              <li>
                <a href="/#compare" onClick={(e) => go(e, '/', '#compare')}>
                  Infrastructure Dossiers
                </a>
              </li>
              <li>
                <a href="/#process" onClick={(e) => go(e, '/', '#process')}>
                  Verification Protocol
                </a>
              </li>
              <li>
                <a href="/#contact" onClick={(e) => go(e, '/', '#contact')}>
                  Contact Desk
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal &amp; Compliance</h4>
            <ul>
              <li>
                <a href="/privacy" onClick={(e) => go(e, '/privacy')}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => go(e, '/terms')}>
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="/disclaimer" onClick={(e) => go(e, '/disclaimer')}>
                  Independent Disclosure
                </a>
              </li>
              <li>
                <a href="/refund-policy" onClick={(e) => go(e, '/refund-policy')}>
                  Cancellation &amp; Refunds
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-disclosure">
          <strong>Independent Service Disclosure:</strong> {SITE.brandName} ({SITE.domain}) operates
          independently as a residential connectivity and home security consultation and
          order-assistance service. We are not a direct telecommunications network operator or
          utility carrier. Exact internet speeds, fiber or cable line availability, live TV channel
          lineups, security monitoring eligibility, hardware fees, and monthly pricing depend on
          your street address and the selected service provider&apos;s current terms. All third-party
          trademarks and service marks remain the property of their respective owners.
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {SITE.year} {SITE.brandName} ({SITE.domain}). All rights reserved.
          </span>
          <span className="mono">
            Toll-Free: {SITE.phoneDisplay} &bull; {SITE.email}
          </span>
        </div>
      </div>
    </footer>
  );
}
