import { FormEvent, useState } from 'react';
import { ArrowUpRight, MapPin, Phone, ShieldCheck, Tv, Wifi } from 'lucide-react';
import { lookupZipRegion, ServiceId, SITE } from '../config/site';

const SERVICE_PILLS: { id: ServiceId; label: string; icon: typeof Wifi }[] = [
  { id: 'internet', label: 'Internet', icon: Wifi },
  { id: 'tv', label: 'Cable TV', icon: Tv },
  { id: 'security', label: 'Home Security', icon: ShieldCheck },
];

export function HeroSection() {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['internet', 'tv', 'security']);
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = zipInput.replace(/\D/g, '').slice(0, 5);
    if (cleaned.length !== 5) {
      setZipError('Enter a valid 5-digit U.S. ZIP code to preview regional availability.');
      setCheckedZip(null);
      return;
    }
    setZipError('');
    setCheckedZip(cleaned);
  };

  const regionData = checkedZip ? lookupZipRegion(checkedZip) : null;

  return (
    <section className="hero-poster" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-main-grid">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-tag">getinternetonline.us</span>
              <span>Independent Residential Utility Desk</span>
            </div>

            <h1 id="hero-heading" className="hero-headline">
              One Direct Line for <span>Internet, Cable TV</span> &amp; Home Security.
            </h1>

            <p className="hero-subcopy">
              Stop guessing which fiber lines, live TV channel packages, or 24/7 security kits
              actually serve your street. Preview your ZIP below or call our residential desk to
              verify exact street-level options in minutes.
            </p>

            {/* Horizontal Command Bar */}
            <div className="zip-command">
              <div className="zip-command-top">
                <span className="zip-command-label">ZIP Coverage Command</span>
                <div className="zip-pill-group" role="group" aria-label="Filter services">
                  {SERVICE_PILLS.map(({ id, label, icon: Icon }) => {
                    const active = selectedServices.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        className={`zip-pill ${active ? 'is-active' : ''}`}
                        aria-pressed={active}
                        onClick={() => toggleService(id)}
                      >
                        <Icon size={13} aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <form className="zip-bar-form" onSubmit={handleSubmit} noValidate>
                <div className="zip-field-wrap">
                  <MapPin size={16} className="zip-field-icon" aria-hidden="true" />
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={5}
                    aria-label="Enter 5-digit ZIP code"
                    placeholder="Enter 5-digit ZIP (e.g. 75024)"
                    className="zip-field"
                    value={zipInput}
                    onChange={(e) => {
                      setZipInput(e.target.value.replace(/\D/g, '').slice(0, 5));
                      if (zipError) setZipError('');
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-citron">
                  <span>Check Area</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>

                <a className="btn btn-ghost-dark mono" href={SITE.phoneHref}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{SITE.phoneShort}</span>
                </a>
              </form>

              {zipError && (
                <p className="zip-err" role="alert">
                  {zipError}
                </p>
              )}

              {regionData && checkedZip && (
                <div className="zip-drawer-result" aria-live="polite">
                  <div>
                    <div className="zip-drawer-meta">
                      <span className="zip-code-badge">ZIP {checkedZip}</span>
                      <span className="mono" style={{ fontSize: '0.74rem', color: '#a6afb7' }}>
                        {regionData.statesHint}
                      </span>
                    </div>
                    <h3>{regionData.regionName}</h3>
                    <p>{regionData.infrastructureNote}</p>
                  </div>
                  <a className="btn btn-citron btn-sm mono" href={SITE.phoneHref}>
                    <Phone size={14} aria-hidden="true" />
                    <span>Verify Street: {SITE.phoneShort}</span>
                  </a>
                </div>
              )}
            </div>

            <p className="hero-micro-note">
              Exact fiber drop, regional sports lineups, and monthly promotional rates are verified
              at your exact street address by calling{' '}
              <a href={SITE.phoneHref} className="mono" style={{ color: '#d4f358' }}>
                {SITE.phoneDisplay}
              </a>
              .
            </p>
          </div>

          {/* Curated 3-Vertical Bento Photo Collage */}
          <div className="hero-collage" aria-label="Home connectivity, television, and security visuals">
            <div className="collage-card collage-card-wide">
              <img
                src="/images/service-internet.jpg"
                alt="Modern home office with oak shelving and minimalist Wi-Fi mesh router"
              />
              <span className="collage-tag">01 / Fiber &amp; Multi-Gig Broadband</span>
            </div>
            <div className="collage-card">
              <img
                src="/images/service-tv.jpg"
                alt="Contemporary living room with wall-mounted 4K television"
              />
              <span className="collage-tag">02 / 4K Live Cable TV</span>
            </div>
            <div className="collage-card">
              <img
                src="/images/service-security.jpg"
                alt="Modern front entryway with matte-charcoal smart video doorbell"
              />
              <span className="collage-tag">03 / 24/7 Home Security</span>
            </div>
          </div>
        </div>
      </div>

      {/* Swiss 4-Column Architectural Spec Ticker */}
      <div className="hero-ticker">
        <div className="container">
          <div className="hero-ticker-grid">
            <div className="ticker-cell">
              <span className="ticker-label">Home Broadband</span>
              <span className="ticker-value mono">300 Mbps – 2 Gbps</span>
            </div>
            <div className="ticker-cell">
              <span className="ticker-label">Live TV &amp; Sports</span>
              <span className="ticker-value mono">75 – 220+ Channels</span>
            </div>
            <div className="ticker-cell">
              <span className="ticker-label">Smart Protection</span>
              <span className="ticker-value">24/7 LTE Monitored</span>
            </div>
            <div className="ticker-cell">
              <span className="ticker-label">Toll-Free Desk</span>
              <a href={SITE.phoneHref} className="ticker-value mono" style={{ color: '#d4f358' }}>
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
