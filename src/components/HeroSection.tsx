import { ArrowDownRight, Phone } from 'lucide-react';
import { SITE } from '../config/site';

export function HeroSection() {
  return (
    <section className="hero-poster" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-main-grid">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-tag">{SITE.domain}</span>
              <span>Independent Residential Utility Desk</span>
            </div>

            <h1 id="hero-heading" className="hero-headline">
              One Direct Line for <span>Internet, Cable TV</span> &amp; Home Security.
            </h1>

            <p className="hero-subcopy">
              Skip carrier runaround and generic neighborhood estimates. Call our residential desk
              to check real fiber and cable internet lines, live TV channel packages, and 24/7
              monitored home security available at your street address.
            </p>

            <div className="hero-actions-row">
              <a className="btn btn-citron btn-lg mono" href={SITE.phoneHref}>
                <Phone size={17} aria-hidden="true" />
                <span>Call {SITE.phoneDisplay}</span>
              </a>
              <a className="btn btn-ghost-dark btn-lg" href="#services">
                <span>Explore Services</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
            </div>

            <p className="hero-micro-note">
              Free street-level availability review &bull; Standalone or bundled options &bull;{' '}
              {SITE.hours}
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
