import { useMemo, useState } from 'react';
import { Phone } from 'lucide-react';
import { SITE } from '../config/site';

type TvPreference = 'none' | 'essentials' | 'sports';
type SecurityPreference = 'none' | 'entryway' | 'perimeter';
type UsageTag = 'wfh' | 'streaming4k' | 'gaming' | 'cameras';

const USAGE_OPTIONS: { id: UsageTag; label: string; sub: string; score: number }[] = [
  { id: 'wfh', label: 'Remote Work & Video Calls', sub: 'Zoom/Teams uploads & cloud sync', score: 2 },
  { id: 'streaming4k', label: 'Multiple 4K Streams', sub: '2+ living room & bedroom TVs', score: 2 },
  { id: 'gaming', label: 'Online Gaming / Patches', sub: 'Low latency & large downloads', score: 3 },
  { id: 'cameras', label: '24/7 Cloud Security Cams', sub: 'Continuous upstream recording', score: 2 },
];

export function HouseholdPlanner() {
  const [members, setMembers] = useState(3);
  const [usage, setUsage] = useState<UsageTag[]>(['wfh', 'streaming4k']);
  const [tvPref, setTvPref] = useState<TvPreference>('essentials');
  const [securityPref, setSecurityPref] = useState<SecurityPreference>('entryway');

  const toggleUsage = (tag: UsageTag) => {
    setUsage((prev) => (prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]));
  };

  const spec = useMemo(() => {
    const usageScore = usage.reduce((sum, tag) => {
      const found = USAGE_OPTIONS.find((opt) => opt.id === tag);
      return sum + (found ? found.score : 0);
    }, 0);

    const totalLoad = members * 1.5 + usageScore;
    const needsUpload = usage.includes('wfh') || usage.includes('cameras');

    let speedTier = '300 Mbps Fiber or Cable';
    let speedNote = 'Balanced everyday browsing, HD/4K streaming, and steady home Wi-Fi.';
    let wifiSpec = 'Dual-Band Wi-Fi 6 Gateway';
    let wifiNote = 'Single central unit covers apartments and single-story homes cleanly.';

    if (totalLoad >= 9) {
      speedTier = '1 Gbps – 2 Gbps Symmetrical Fiber';
      speedNote = 'Built for concurrent video calls, multi-room 4K TVs, large patches, and cloud cameras.';
      wifiSpec = 'Tri-Band Wi-Fi 6E / 7 Mesh (2–3 Nodes)';
      wifiNote = 'Dedicated backhaul eliminates dead zones across multiple floors and yards.';
    } else if (totalLoad >= 5.5) {
      speedTier = '500 Mbps – 1 Gbps Broadband';
      speedNote = needsUpload
        ? 'Extra upstream capacity so video calls and cameras never choke evening streaming.'
        : 'Comfortable speed headroom for families with 15–30+ active devices.';
      wifiSpec = 'Wi-Fi 6E Router + Optional Mesh Node';
      wifiNote = 'Covers multi-room layouts cleanly with strong upstairs throughput.';
    }

    const tvSpecs: Record<TvPreference, { title: string; note: string }> = {
      none: {
        title: 'Internet-Only Setup',
        note: 'Zero monthly cable receiver fees; stream directly on your own TVs.',
      },
      essentials: {
        title: 'Core Live Cable (75–125+ Ch.)',
        note: 'Local affiliates, national news, family programming, and cloud DVR.',
      },
      sports: {
        title: 'Full Sports & 4K (160–220+ Ch.)',
        note: 'Verified regional sports networks (RSNs), 4K feeds, and whole-home DVR.',
      },
    };

    const securitySpecs: Record<SecurityPreference, { title: string; note: string }> = {
      none: {
        title: 'No Security Hardware',
        note: 'Can be added standalone later without modifying your broadband line.',
      },
      entryway: {
        title: 'Entryway Essentials + 24/7 LTE',
        note: 'Video doorbell, 2–3 door/window contacts, keypad hub, and cellular backup.',
      },
      perimeter: {
        title: 'Full Perimeter + Outdoor Cams',
        note: 'Doorbell, yard floodlight cams, glass-break & motion sensors, UL dispatch.',
      },
    };

    const activeCount = 1 + (tvPref !== 'none' ? 1 : 0) + (securityPref !== 'none' ? 1 : 0);

    return {
      speedTier,
      speedNote,
      wifiSpec,
      wifiNote,
      tv: tvSpecs[tvPref],
      security: securitySpecs[securityPref],
      summaryBadge:
        activeCount > 1
          ? `${activeCount}-SERVICE HOME STACK`
          : 'STANDALONE BROADBAND SPEC',
    };
  }, [members, usage, tvPref, securityPref]);

  return (
    <section id="planner" className="section section-white">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-tag">Interactive Stack Builder</span>
            <h2 className="section-title">Dial In Your Exact Home Spec Before Calling</h2>
          </div>
          <p className="section-desc">
            Configure your household profile in four quick inputs. Your recommended speed tier,
            Wi-Fi hardware class, TV lineup, and security kit update live in the blueprint dock
            below.
          </p>
        </div>

        {/* 2x2 Swiss Control Deck */}
        <div className="deck-grid">
          <div className="deck-cell">
            <div className="deck-head">
              <label htmlFor="members-slider">01 / Household Size</label>
              <span className="deck-badge">
                {members === 6 ? '6+ PEOPLE' : `${members} ${members === 1 ? 'PERSON' : 'PEOPLE'}`}
              </span>
            </div>
            <input
              id="members-slider"
              type="range"
              min={1}
              max={6}
              step={1}
              value={members}
              className="deck-slider"
              onChange={(e) => setMembers(Number(e.target.value))}
            />
            <div className="deck-scale">
              <span>1 SOLO</span>
              <span>3 FAMILY</span>
              <span>6+ HEAVY LOAD</span>
            </div>
          </div>

          <div className="deck-cell">
            <div className="deck-head">
              <span className="deck-title">02 / Daily Bandwidth Demand</span>
              <span className="mono" style={{ fontSize: '0.72rem', color: '#687078' }}>
                MULTI-SELECT
              </span>
            </div>
            <div className="deck-chips">
              {USAGE_OPTIONS.map((opt) => {
                const active = usage.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`deck-chip ${active ? 'is-active' : ''}`}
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

          <div className="deck-cell">
            <div className="deck-head">
              <span className="deck-title">03 / Cable &amp; Live TV Tier</span>
            </div>
            <div className="deck-chips deck-chips-3">
              {[
                { id: 'none' as const, label: 'None', sub: 'Internet only' },
                { id: 'essentials' as const, label: 'Core Live', sub: 'Locals + DVR' },
                { id: 'sports' as const, label: 'Sports & 4K', sub: 'RSNs + full' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`deck-chip ${tvPref === opt.id ? 'is-active' : ''}`}
                  aria-pressed={tvPref === opt.id}
                  onClick={() => setTvPref(opt.id)}
                >
                  <strong>{opt.label}</strong>
                  <small>{opt.sub}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="deck-cell">
            <div className="deck-head">
              <span className="deck-title">04 / Home Security Footprint</span>
            </div>
            <div className="deck-chips deck-chips-3">
              {[
                { id: 'none' as const, label: 'Skip', sub: 'No alarm kit' },
                { id: 'entryway' as const, label: 'Entryway', sub: 'Doorbell + doors' },
                { id: 'perimeter' as const, label: 'Perimeter', sub: 'Cams + 24/7 LTE' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`deck-chip ${securityPref === opt.id ? 'is-active' : ''}`}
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

        {/* Full-Width Obsidian Blueprint Output Dock */}
        <div className="blueprint-dock" aria-live="polite">
          <div className="blueprint-dock-top">
            <div>
              <span className="mono" style={{ fontSize: '0.72rem', color: '#d4f358' }}>
                LIVE OUTPUT // {spec.summaryBadge}
              </span>
              <h3>Recommended Home Infrastructure Blueprint</h3>
            </div>
            <a className="btn btn-citron mono" href={SITE.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              <span>Verify This Spec: {SITE.phoneDisplay}</span>
            </a>
          </div>

          <div className="blueprint-cols">
            <div className="blueprint-col">
              <small>01 / Broadband Line</small>
              <strong>{spec.speedTier}</strong>
              <p>{spec.speedNote}</p>
            </div>
            <div className="blueprint-col">
              <small>02 / Wi-Fi Hardware</small>
              <strong>{spec.wifiSpec}</strong>
              <p>{spec.wifiNote}</p>
            </div>
            <div className="blueprint-col">
              <small>03 / Television</small>
              <strong>{spec.tv.title}</strong>
              <p>{spec.tv.note}</p>
            </div>
            <div className="blueprint-col">
              <small>04 / Security Kit</small>
              <strong>{spec.security.title}</strong>
              <p>{spec.security.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
