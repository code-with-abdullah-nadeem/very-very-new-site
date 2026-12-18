import { useMemo, useState } from 'react';
import { Phone } from 'lucide-react';
import { SITE } from '../config/site';

type TvPreference = 'none' | 'essentials' | 'sports';
type SecurityPreference = 'none' | 'entryway' | 'perimeter';
type UsageTag = 'wfh' | 'streaming4k' | 'gaming' | 'cameras';

const USAGE_OPTIONS: { id: UsageTag; label: string; sub: string; score: number }[] = [
  { id: 'wfh', label: 'Remote Work & Video Calls', sub: 'Zoom/Teams uploads & cloud sync', score: 2 },
  { id: 'streaming4k', label: 'Multiple 4K Streams', sub: '2+ living room & bedroom TVs', score: 2 },
  { id: 'gaming', label: 'Online Gaming / Downloads', sub: 'Low latency & large updates', score: 3 },
  { id: 'cameras', label: 'Always-On Security Cameras', sub: 'Continuous cloud clip uploads', score: 2 },
];

export function HouseholdPlanner() {
  const [members, setMembers] = useState(3);
  const [usage, setUsage] = useState<UsageTag[]>(['wfh', 'streaming4k']);
  const [tvPref, setTvPref] = useState<TvPreference>('essentials');
  const [securityPref, setSecurityPref] = useState<SecurityPreference>('entryway');

  const toggleUsage = (tag: UsageTag) => {
    setUsage((prev) => (prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]));
  };

  const recommendation = useMemo(() => {
    const usageScore = usage.reduce((sum, tag) => {
      const found = USAGE_OPTIONS.find((opt) => opt.id === tag);
      return sum + (found ? found.score : 0);
    }, 0);

    const totalLoad = members * 1.5 + usageScore;
    const needsHighUpload = usage.includes('wfh') || usage.includes('cameras');

    let speedTier = '300 Mbps Residential Broadband';
    let speedDetail = 'Smooth everyday browsing, HD/4K streaming, and reliable home coverage.';
    let routerSpec = 'Dual-Band Wi-Fi 6 Router (1 unit)';

    if (totalLoad >= 9) {
      speedTier = '1 Gbps – 2 Gbps Symmetrical Fiber (or Multi-Gig Cable)';
      speedDetail =
        'Heavy concurrent uploads, multi-room 4K viewing, gaming patches, and smart-home traffic without slowdowns.';
      routerSpec = 'Tri-Band Wi-Fi 6E / Wi-Fi 7 Mesh System (2–3 nodes)';
    } else if (totalLoad >= 5.5) {
      speedTier = '500 Mbps – 1 Gbps Fiber or High-Split Cable';
      speedDetail = needsHighUpload
        ? 'Extra upload headroom for simultaneous video calls, cloud backups, and camera feeds.'
        : 'Comfortable margin for family streaming, downloads, and dozens of smart devices.';
      routerSpec = 'Wi-Fi 6E Router + Optional Mesh Node for upstairs/yard';
    }

    const tvMap: Record<TvPreference, { title: string; sub: string }> = {
      none: {
        title: 'Internet-Only Configuration',
        sub: 'No cable box fees; pair with your own smart TV apps if desired.',
      },
      essentials: {
        title: 'Core Live Cable + Local Affiliates (75–125+ Channels)',
        sub: 'Local broadcasts, news, family channels, and cloud DVR included.',
      },
      sports: {
        title: 'Full Sports, Regional Networks & Cinema (160–220+ Channels)',
        sub: 'Verified regional sports networks (RSNs), 4K sports feeds, and multi-room DVR.',
      },
    };

    const securityMap: Record<SecurityPreference, { title: string; sub: string }> = {
      none: {
        title: 'No Security Kit Selected',
        sub: 'Can be added independently later without re-wiring your broadband.',
      },
      entryway: {
        title: 'Entryway Essentials + 24/7 Cellular Monitoring',
        sub: 'Smart video doorbell, 2–3 door/window contacts, keypad hub, and LTE backup.',
      },
      perimeter: {
        title: 'Full Perimeter Camera & Sensor Protection',
        sub: 'Video doorbell, outdoor floodlight/yard cameras, glass-break & motion sensors, 24/7 dispatch.',
      },
    };

    const activeServiceCount = 1 + (tvPref !== 'none' ? 1 : 0) + (securityPref !== 'none' ? 1 : 0);

    return {
      speedTier,
      speedDetail,
      routerSpec,
      tv: tvMap[tvPref],
      security: securityMap[securityPref],
      bundleNote:
        activeServiceCount > 1
          ? `Multi-service blueprint (${activeServiceCount} systems) — ask about bundle credits and coordinated installation windows.`
          : 'Single-service blueprint — straightforward standalone setup with zero forced add-ons.',
    };
  }, [members, usage, tvPref, securityPref]);

  return (
    <section id="planner" className="section section-paper">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Sizing Tool</span>
          <h2 className="section-title">Build Your Household Connectivity Blueprint</h2>
          <p className="section-subtitle">
            Avoid overpaying for unused speed tiers or under-sizing your upload capacity. Adjust
            your household profile below to see a practical recommendation before you call.
          </p>
        </div>

        <div className="planner-layout">
          <div className="planner-controls">
            {/* Step 1: People / Devices */}
            <div>
              <div className="control-group-title">
                <label htmlFor="household-members-range">People living &amp; streaming at home</label>
                <span className="control-value-pill">
                  {members === 6 ? '6+ People' : `${members} ${members === 1 ? 'Person' : 'People'}`}
                </span>
              </div>
              <input
                id="household-members-range"
                type="range"
                min={1}
                max={6}
                step={1}
                value={members}
                className="range-slider"
                onChange={(e) => setMembers(Number(e.target.value))}
              />
              <div className="range-labels">
                <span>1 (Solo / Studio)</span>
                <span>3 (Family Home)</span>
                <span>6+ (Heavy Multi-Room)</span>
              </div>
            </div>

            {/* Step 2: Daily Usage */}
            <div>
              <div className="control-group-title">
                <span className="label">Primary daily internet activity</span>
                <span style={{ fontSize: '0.78rem', color: '#69736d' }}>Select all that apply</span>
              </div>
              <div className="option-grid">
                {USAGE_OPTIONS.map((opt) => {
                  const active = usage.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`option-btn ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => toggleUsage(opt.id)}
                    >
                      <strong>{opt.label}</strong>
                      <small>{opt.sub}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Cable TV */}
            <div>
              <div className="control-group-title">
                <span className="label">Cable &amp; Live TV viewing</span>
              </div>
              <div className="option-grid option-grid-3">
                {[
                  { id: 'none' as const, label: 'Internet Only', sub: 'No cable lineup' },
                  { id: 'essentials' as const, label: 'Local & News', sub: 'Core live TV + DVR' },
                  { id: 'sports' as const, label: 'Live Sports & 4K', sub: 'RSNs + full lineup' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`option-btn ${tvPref === opt.id ? 'is-active' : ''}`}
                    aria-pressed={tvPref === opt.id}
                    onClick={() => setTvPref(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <small>{opt.sub}</small>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Home Security */}
            <div>
              <div className="control-group-title">
                <span className="label">Home security coverage</span>
              </div>
              <div className="option-grid option-grid-3">
                {[
                  { id: 'none' as const, label: 'Not Needed', sub: 'Skip security kit' },
                  { id: 'entryway' as const, label: 'Entryway Kit', sub: 'Doorbell + doors' },
                  { id: 'perimeter' as const, label: 'Full Perimeter', sub: 'Cameras + 24/7 dispatch' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`option-btn ${securityPref === opt.id ? 'is-active' : ''}`}
                    aria-pressed={securityPref === opt.id}
                    onClick={() => setSecurityPref(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <small>{opt.sub}</small>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="planner-summary" aria-live="polite">
            <span className="summary-kicker">Recommended Home Setup</span>
            <h3>Your Tailored Infrastructure Spec</h3>

            <div className="blueprint-rows">
              <div className="blueprint-row">
                <span className="blueprint-row-label">Recommended Broadband Tier</span>
                <span className="blueprint-row-value">{recommendation.speedTier}</span>
                <span className="blueprint-row-sub">{recommendation.speedDetail}</span>
              </div>

              <div className="blueprint-row">
                <span className="blueprint-row-label">Wi-Fi Hardware Profile</span>
                <span className="blueprint-row-value">{recommendation.routerSpec}</span>
              </div>

              <div className="blueprint-row">
                <span className="blueprint-row-label">Television Lineup</span>
                <span className="blueprint-row-value">{recommendation.tv.title}</span>
                <span className="blueprint-row-sub">{recommendation.tv.sub}</span>
              </div>

              <div className="blueprint-row">
                <span className="blueprint-row-label">Home Security Footprint</span>
                <span className="blueprint-row-value">{recommendation.security.title}</span>
                <span className="blueprint-row-sub">{recommendation.security.sub}</span>
              </div>
            </div>

            <a className="btn btn-copper btn-block btn-lg mono" href={SITE.phoneHref}>
              <Phone size={17} aria-hidden="true" />
              <span>Price This Setup: {SITE.phoneShort}</span>
            </a>

            <p className="planner-note">{recommendation.bundleNote}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
