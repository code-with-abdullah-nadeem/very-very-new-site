import { ArrowLeft, Phone } from 'lucide-react';
import { SITE } from '../config/site';
import { PageRoute } from './Header';

interface LegalPageProps {
  route: Exclude<PageRoute, '/'>;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function LegalPage({ route, onNavigate }: LegalPageProps) {
  return (
    <section className="legal-page">
      <div className="container">
        <div className="legal-shell">
          <button
            type="button"
            className="legal-back"
            onClick={() => onNavigate('/')}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to {SITE.brandName} Home</span>
          </button>

          {route === '/privacy' && (
            <>
              <h1>Privacy Policy</h1>
              <p className="legal-updated">Effective Date: January 2026 &bull; {SITE.domain}</p>

              <p>
                {SITE.brandName} ({SITE.domain}) respects your privacy and handles personal
                information with practical care. This policy explains what information we collect
                when you visit our site, use our ZIP preview tool, request a callback, or call our
                toll-free desk at <strong className="mono">{SITE.phoneDisplay}</strong>.
              </p>

              <h2>1. Information You Provide</h2>
              <ul>
                <li>
                  Contact details you submit when requesting a callback or emailing us, such as your
                  name, phone number, email address, and service interest.
                </li>
                <li>
                  Location details (such as a 5-digit ZIP code or street address shared during a
                  phone consultation) used strictly to check residential broadband, cable TV, and home
                  security serviceability.
                </li>
              </ul>

              <h2>2. How We Use Information</h2>
              <ul>
                <li>To verify available residential internet, cable TV, and security options at your address.</li>
                <li>To answer your questions and, only when you explicitly request it, assist with submitting a service order.</li>
                <li>To maintain site reliability, prevent abuse, and meet applicable legal obligations.</li>
              </ul>

              <h2>3. Information Sharing &amp; Do Not Sell</h2>
              <p>
                We do not sell your personal contact list to unrelated data brokers. If you ask our
                specialist to initiate an order with a participating residential internet, cable TV,
                or home security provider, only the details required to qualify your address and
                schedule installation are shared with that selected service provider.
              </p>

              <h2>4. Your Privacy Choices</h2>
              <p>
                You may request access to, correction of, or deletion of contact information you
                previously shared with {SITE.brandName} by emailing{' '}
                <a href={`mailto:${SITE.email}`} style={{ color: '#0a5c36', fontWeight: 600 }}>
                  {SITE.email}
                </a>{' '}
                or calling <strong className="mono">{SITE.phoneDisplay}</strong>.
              </p>
            </>
          )}

          {route === '/terms' && (
            <>
              <h1>Terms &amp; Conditions</h1>
              <p className="legal-updated">Effective Date: January 2026 &bull; {SITE.domain}</p>

              <p>
                By accessing or using <strong>{SITE.domain}</strong>, you agree to these Terms &amp;
                Conditions. Please review them before using our site or calling our consultation
                line.
              </p>

              <h2>1. Scope of Service</h2>
              <p>
                {SITE.brandName} provides informational resources, household sizing tools, and
                telephone-based consultation to help U.S. residential consumers evaluate and order
                home internet, cable television, and home security services. We do not directly
                own or operate physical fiber, coaxial, cellular, or alarm monitoring networks.
              </p>

              <h2>2. Accuracy of Regional Estimates</h2>
              <p>
                Interactive tools on {SITE.domain}—including the ZIP area preview and Household
                Connectivity Blueprint—provide general guidance. Actual download/upload speeds,
                broadcast channel lineups, monitoring availability, taxes, equipment charges, and
                promotional eligibility vary by exact street address and are governed by the
                applicable service provider&apos;s customer agreement.
              </p>

              <h2>3. Acceptable Use</h2>
              <p>
                You agree to use {SITE.domain} solely for lawful personal or household research and
                not to scrape, disrupt, impersonate, or interfere with site functionality.
              </p>

              <h2>4. Contact Information</h2>
              <p>
                Questions about these terms may be sent to{' '}
                <a href={`mailto:${SITE.email}`} style={{ color: '#0a5c36', fontWeight: 600 }}>
                  {SITE.email}
                </a>{' '}
                or directed to our desk at <strong className="mono">{SITE.phoneDisplay}</strong>.
              </p>
            </>
          )}

          {route === '/disclaimer' && (
            <>
              <h1>Independent Service &amp; Reseller Disclosure</h1>
              <p className="legal-updated">Effective Date: January 2026 &bull; {SITE.domain}</p>

              <p>
                Transparency matters when ordering essential home utilities. Please read this
                disclosure regarding the independent role of <strong>{SITE.brandName}</strong> (
                {SITE.domain}).
              </p>

              <h2>1. Independent Operation</h2>
              <p>
                {SITE.brandName} operates as an independent residential connectivity and home
                security consultation and order-assistance desk. Calling{' '}
                <strong className="mono">{SITE.phoneDisplay}</strong> connects you with our
                consultation team—not directly to an individual ISP&apos;s billing or technical
                repair department.
              </p>

              <h2>2. Street-Level Availability &amp; Pricing</h2>
              <ul>
                <li>
                  Broadband speeds represent typical residential tiers and are not guaranteed on
                  every street or over Wi-Fi connections. Wired Ethernet tests generally reflect
                  maximum provisioned line capacity.
                </li>
                <li>
                  Regional sports networks, local broadcast stations, and HD/4K receiver
                  compatibility vary by local franchise area.
                </li>
                <li>
                  Home security installation fees, equipment financing, local alarm permit
                  requirements, and monthly monitoring rates depend on the chosen security plan.
                </li>
              </ul>

              <h2>3. Trademarks</h2>
              <p>
                Any third-party product names, network technologies, or standards referenced for
                educational comparison remain the property of their respective owners.
              </p>
            </>
          )}

          {route === '/refund-policy' && (
            <>
              <h1>Cancellation &amp; Refund Guidance</h1>
              <p className="legal-updated">Effective Date: January 2026 &bull; {SITE.domain}</p>

              <p>
                Consultation calls and street-level availability checks with{' '}
                <strong>{SITE.brandName}</strong> ({SITE.domain}) are completely free of charge.
                We do not charge a separate consultation fee to compare options or review your home
                setup.
              </p>

              <h2>1. Service Billing &amp; Provider Terms</h2>
              <p>
                When you choose to activate an internet, cable TV, or home security service, your
                recurring monthly billing, installation charges, equipment deposits, and any
                applicable refund or satisfaction-guarantee window are administered directly by the
                service provider you selected.
              </p>

              <h2>2. Before Installation or Activation</h2>
              <p>
                If your moving plans change before your technician arrives or before equipment is
                activated, contact the selected provider promptly—or call our desk at{' '}
                <strong className="mono">{SITE.phoneDisplay}</strong> so we can guide you on the
                correct cancellation channel and equipment return instructions.
              </p>

              <h2>3. Returning Rental Equipment</h2>
              <p>
                Always retain your tracking receipt when returning leased gateways, cable boxes, or
                security panels to avoid unreturned-equipment fees from your service provider.
              </p>
            </>
          )}

          <div
            style={{
              marginTop: '2.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid #ddd8ce',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <span style={{ fontSize: '0.9rem', color: '#4c5550' }}>
              Need help right away? Speak with our residential desk.
            </span>
            <a className="btn btn-obsidian btn-sm mono" href={SITE.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
