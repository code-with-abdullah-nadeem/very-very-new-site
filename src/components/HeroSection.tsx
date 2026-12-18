import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Tv,
  Wifi,
} from 'lucide-react';
import { lookupZipRegion, ServiceId, SITE } from '../config/site';

const SERVICE_OPTIONS: { id: ServiceId; label: string; icon: typeof Wifi }[] = [
  { id: 'internet', label: 'Internet', icon: Wifi },
  { id: 'tv', label: 'Cable TV', icon: Tv },
  { id: 'security', label: 'Security', icon: ShieldCheck },
];

export function HeroSection() {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['internet', 'tv']);
  const [zipInput, setZipInput] = useState('');
  const [zipError, setZipError] = useState('');
  const [checkedZip, setCheckedZip] = useState<string | null>(null);

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleZipSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = zipInput.replace(/\D/g, '').slice(0, 5);
    if (cleaned.length !== 5) {
      setZipError('Please enter a valid 5-digit U.S. ZIP code.');
      setCheckedZip(null);
      return;
    }
    setZipError('');
    setCheckedZip(cleaned);
  };

  const regionData = checkedZip ? lookupZipRegion(checkedZip) : null;

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow-pill">
            <span>Street-Verified Residential Utility Desk</span>
          </span>

          <h1 id="hero-heading" className="hero-title">
            Home Internet, Live Cable TV &amp; Smart Security — <em>Matched to Your Street.</em>
          </h1>

          <p className="hero-lead">
            Skip carrier runaround and generic neighborhood estimates. At{' '}
            <strong>{SITE.domain}</strong>, we walk through actual fiber and cable lines reaching
            your address, regional TV channel lineups, and right-sized home security monitoring in
            one clear phone call.
          </p>

          <div className="hero-ctas">
            <a className="btn btn-copper btn-lg mono" href={SITE.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              <span>Call {SITE.phoneDisplay}</span>
            </a>
            <a className="btn btn-outline btn-lg" href="#planner">
              <span>Size Your Household Plan</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-pillars">
            <div className="pillar-item">
              <strong>Address-First Checks</strong>
              <span>Fiber, coax &amp; 5G verified by street drop</span>
            </div>
            <div className="pillar-item">
              <strong>Standalone or Bundled</strong>
              <span>Order one service or align all three</span>
            </div>
            <div className="pillar-item">
              <strong>Clear Pricing Terms</strong>
              <span>Equipment, DVR &amp; contract terms explained upfront</span>
            </div>
          </div>
        </div>

        <aside className="zip-desk" aria-label="ZIP code infrastructure preview">
          <div className="zip-desk-header">
            <div>
              <h2>Check Your Area First</h2>
              <p>Select what your home needs and enter your 5-digit ZIP code.</p>
            </div>
            <span className="desk-badge">US Coverage</span>
          </div>

          <span className="service-toggle-label">1. Services you want to review</span>
          <div className="service-toggles" role="group" aria-label="Select services to check">
            {SERVICE_OPTIONS.map(({ id, label, icon: Icon }) => {
              const isSelected = selectedServices.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  className={`service-chip ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => toggleService(id)}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleZipSubmit} noValidate>
            <label htmlFor="zip-lookup-input" className="service-toggle-label">
              2. Your 5-digit ZIP code
            </label>
            <div className="zip-input-row">
              <div className="zip-input-wrap">
                <MapPin size={17} className="zip-input-icon" aria-hidden="true" />
                <input
                  id="zip-lookup-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder="e.g. 75024"
                  className="zip-input"
                  value={zipInput}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 5);
                    setZipInput(digits);
                    if (zipError) setZipError('');
                  }}
                />
              </div>
              <button type="submit" className="btn btn-pine">
                Preview
              </button>
            </div>
            {zipError && (
              <p className="zip-error" role="alert">
                {zipError}
              </p>
            )}
          </form>

          {regionData && checkedZip ? (
            <div className="zip-result" aria-live="polite">
              <div className="zip-result-top">
                <span className="zip-result-code">ZIP {checkedZip}</span>
                <span style={{ fontSize: '0.76rem', color: '#4c5550', fontWeight: 600 }}>
                  {regionData.statesHint}
                </span>
              </div>
              <h3>{regionData.regionName}</h3>
              <p>{regionData.infrastructureNote}</p>

              <ul className="zip-result-list">
                {selectedServices.includes('internet') && (
                  <li>
                    <CheckCircle2 size={15} color="#1a4b39" aria-hidden="true" />
                    <span>{regionData.typicalTiers[0]}</span>
                  </li>
                )}
                {selectedServices.includes('tv') && (
                  <li>
                    <CheckCircle2 size={15} color="#1a4b39" aria-hidden="true" />
                    <span>{regionData.typicalTiers[1]}</span>
                  </li>
                )}
                {selectedServices.includes('security') && (
                  <li>
                    <CheckCircle2 size={15} color="#1a4b39" aria-hidden="true" />
                    <span>{regionData.typicalTiers[2]}</span>
                  </li>
                )}
              </ul>

              <a className="btn btn-copper btn-block mono" href={SITE.phoneHref}>
                <Phone size={16} aria-hidden="true" />
                <span>Verify Street Line: {SITE.phoneShort}</span>
              </a>
            </div>
          ) : (
            <div
              style={{
                marginTop: '1.1rem',
                padding: '1.05rem 1.15rem',
                borderRadius: '12px',
                background: '#f6f4ef',
                border: '1px dashed #c8c1b4',
              }}
            >
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.86rem', color: '#4c5550' }}>
                Prefer to skip forms and check your exact street address immediately? Speak directly
                with a residential specialist.
              </p>
              <a className="btn btn-outline btn-sm btn-block mono" href={SITE.phoneHref}>
                <Phone size={15} aria-hidden="true" />
                <span>Direct Line: {SITE.phoneDisplay}</span>
              </a>
            </div>
          )}

          <p className="zip-footnote">
            ZIP lookup shows regional infrastructure profiles. Exact line speed, regional TV
            channel lineups, and monthly promotional rates are confirmed by street address.
          </p>
        </aside>
      </div>
    </section>
  );
}
