const DOSSIERS = [
  {
    code: 'LINE TYPE A',
    name: 'Fiber Optic (FTTH)',
    speed: '300 Mbps – 2+ Gbps',
    featured: true,
    metrics: [
      { label: 'Download Ceiling', value: 'Up to 2+ Gbps', pct: 96 },
      { label: 'Upload Symmetry', value: '1:1 Symmetrical', pct: 98 },
      { label: 'Latency Consistency', value: '5 – 12 ms', pct: 95 },
    ],
    fit: 'Remote professionals, always-on smart security cameras, 4K families, and zero-lag gaming.',
  },
  {
    code: 'LINE TYPE B',
    name: 'Cable Broadband (DOCSIS)',
    speed: '200 Mbps – 1.2 Gbps',
    featured: false,
    metrics: [
      { label: 'Download Ceiling', value: 'Up to 1.2 Gbps', pct: 82 },
      { label: 'Upload Symmetry', value: '20 – 200 Mbps', pct: 54 },
      { label: 'Latency Consistency', value: '14 – 28 ms', pct: 76 },
    ],
    fit: 'Widely wired suburban neighborhoods pairing fast downloads with traditional live Cable TV.',
  },
  {
    code: 'LINE TYPE C',
    name: 'Fixed 5G Home Wireless',
    speed: '100 – 400 Mbps',
    featured: false,
    metrics: [
      { label: 'Download Ceiling', value: '100 – 400 Mbps', pct: 52 },
      { label: 'Upload Symmetry', value: '15 – 50 Mbps', pct: 40 },
      { label: 'Latency Consistency', value: '22 – 45 ms', pct: 60 },
    ],
    fit: 'Renters, quick plug-and-play setups, or addresses outside wired fiber and coax corridors.',
  },
];

export function ComparisonSection() {
  return (
    <section id="compare" className="section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-tag">Infrastructure Dossiers</span>
            <h2 className="section-title">How Fiber, Cable &amp; 5G Perform Under Real Load</h2>
          </div>
          <p className="section-desc">
            Headline download numbers hide upload bottlenecks and evening jitter. Compare how each
            residential line type actually behaves before choosing a tier.
          </p>
        </div>

        <div className="dossier-grid">
          {DOSSIERS.map((item) => (
            <article
              key={item.name}
              className={`dossier-card ${item.featured ? 'is-featured' : ''}`}
            >
              <div>
                <div className="dossier-top">
                  <span className="dossier-tag">{item.code}</span>
                  {item.featured && (
                    <span className="mono" style={{ fontSize: '0.7rem', fontWeight: 600, color: '#0a5c36' }}>
                      HIGHEST SYMMETRY
                    </span>
                  )}
                </div>
                <h3>{item.name}</h3>
                <p className="dossier-speed">{item.speed}</p>

                <div className="meter-stack">
                  {item.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="meter-row-head">
                        <span>{m.label}</span>
                        <span>{m.value}</span>
                      </div>
                      <div className="meter-track" aria-hidden="true">
                        <div className="meter-fill" style={{ width: `${m.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dossier-fit">
                <strong>Best Household Fit</strong>
                {item.fit}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
