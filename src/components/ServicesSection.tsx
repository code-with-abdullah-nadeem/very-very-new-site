import { useState } from 'react';
import { ArrowUpRight, Check, Phone, ShieldCheck, Tv, Wifi } from 'lucide-react';
import { ServiceId, SERVICES, SITE } from '../config/site';

const TAB_META: Record<ServiceId, { code: string; shortTitle: string; icon: typeof Wifi; blurb: string }> = {
  internet: {
    code: 'SYSTEM 01',
    shortTitle: 'Home Internet',
    icon: Wifi,
    blurb: 'Fiber-to-the-home, DOCSIS cable, fixed 5G & Wi-Fi 6E/7 mesh guidance.',
  },
  tv: {
    code: 'SYSTEM 02',
    shortTitle: 'Cable & Live TV',
    icon: Tv,
    blurb: 'Local affiliates, regional sports networks, cloud DVR & multi-room boxes.',
  },
  security: {
    code: 'SYSTEM 03',
    shortTitle: 'Home Security',
    icon: ShieldCheck,
    blurb: 'Video doorbells, door/window contacts, outdoor cameras & 24/7 LTE dispatch.',
  },
};

export function ServicesSection() {
  const [activeId, setActiveId] = useState<ServiceId>('internet');
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-tag">Residential Systems Studio</span>
            <h2 className="section-title">Inspect Every Home Utility Before You Commit</h2>
          </div>
          <p className="section-desc">
            Switch between Internet, Cable TV, and Home Security below to examine real hardware
            specs, bandwidth behavior, and what to verify before placing an order.
          </p>
        </div>

        {/* Architectural 3-Column Tab Selector */}
        <div className="studio-tabs" role="tablist" aria-label="Home service categories">
          {SERVICES.map((service) => {
            const meta = TAB_META[service.id];
            const Icon = meta.icon;
            const isActive = service.id === activeId;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`studio-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveId(service.id)}
              >
                <div>
                  <span className="studio-tab-num">{meta.code}</span>
                  <span className="studio-tab-title">{meta.shortTitle}</span>
                </div>
                <Icon size={20} aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Active Bento Spotlight Stage */}
        <article className="studio-stage" aria-live="polite">
          <div className="studio-visual">
            <img src={activeService.image} alt={activeService.imageAlt} />
            <div className="studio-visual-caption">
              <span>{activeService.imageCaption}</span>
              <span className="mono" style={{ color: '#d4f358', flexShrink: 0 }}>
                {TAB_META[activeService.id].code}
              </span>
            </div>
          </div>

          <div className="studio-panel">
            <div>
              <span className="section-tag">{activeService.eyebrow}</span>
              <h3>{activeService.title}</h3>
              <p>{activeService.summary}</p>

              <div className="studio-spec-strip">
                {activeService.specs.map((spec) => (
                  <div key={spec.label} className="studio-spec-cell">
                    <small>{spec.label}</small>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>

              <ul className="studio-list">
                {activeService.highlights.map((item) => (
                  <li key={item}>
                    <Check size={17} color="#0a5c36" style={{ marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <a className="btn btn-obsidian" href={SITE.phoneHref}>
                <Phone size={15} aria-hidden="true" />
                <span>
                  {activeService.ctaLabel} — <span className="mono">{SITE.phoneShort}</span>
                </span>
              </a>
              <a className="btn btn-ghost-light" href="#planner">
                <span>Size Your Setup</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* All-Three Quick Overview Strip */}
        <div className="studio-overview-strip">
          {SERVICES.map((service) => {
            const meta = TAB_META[service.id];
            const isCurrent = service.id === activeId;
            return (
              <button
                key={service.id}
                type="button"
                id={service.id}
                className={`mini-service-card ${isCurrent ? 'is-current' : ''}`}
                onClick={() => setActiveId(service.id)}
              >
                <span className="mono" style={{ fontSize: '0.7rem', color: '#0a5c36', fontWeight: 600 }}>
                  {meta.code} {isCurrent ? '• ACTIVE VIEW' : ''}
                </span>
                <h4>{meta.shortTitle}</h4>
                <p>{meta.blurb}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
