import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE } from '../config/site';

export type PageRoute = '/' | '/privacy' | '/terms' | '/disclaimer' | '/refund-policy';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
        <path
          d="M14 35C14 25.059 22.059 17 32 17C41.941 17 50 25.059 50 35"
          stroke="#F4F4F1"
          strokeWidth="5"
          strokeLinecap="square"
        />
        <path
          d="M23 38C23 33.029 27.029 29 32 29C36.971 29 41 33.029 41 38"
          stroke="#D4F358"
          strokeWidth="5"
          strokeLinecap="square"
        />
        <rect x="28" y="42" width="8" height="8" fill="#D4F358" />
      </svg>
    </span>
  );
}

const NAV_ITEMS = [
  { label: 'Services', hash: '#services' },
  { label: 'Stack Builder', hash: '#planner' },
  { label: 'Tech Dossiers', hash: '#compare' },
  { label: 'Process', hash: '#process' },
  { label: 'FAQ', hash: '#faq' },
  { label: 'Contact', hash: '#contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate('/', hash);
  };

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-grid">
          <div className="brand-cell">
            <a
              href="/"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}
              aria-label={`${SITE.brandName} home`}
              onClick={(e) => handleNavClick(e)}
            >
              <BrandMark />
              <span className="brand-text">
                <span className="brand-name">{SITE.brandName}</span>
                <span className="brand-domain">{SITE.domain}</span>
              </span>
            </a>
          </div>

          <nav className="nav-cell" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                className="nav-link"
                aria-current={currentRoute === '/' ? undefined : undefined}
                onClick={(e) => handleNavClick(e, item.hash)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="call-cell">
            <span className="live-indicator">
              <span className="live-dot" aria-hidden="true" />
              <span>US Desk Open</span>
            </span>

            <a className="btn btn-citron btn-sm mono header-call-btn" href={SITE.phoneHref}>
              <Phone size={14} aria-hidden="true" />
              <span>{SITE.phoneShort}</span>
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-drawer" className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-drawer-links">
          {NAV_ITEMS.map((item) => (
            <a key={item.hash} href={`/${item.hash}`} onClick={(e) => handleNavClick(e, item.hash)}>
              {item.label}
            </a>
          ))}
        </div>
        <a className="btn btn-citron btn-block mono" href={SITE.phoneHref}>
          <Phone size={15} aria-hidden="true" />
          <span>Call {SITE.phoneDisplay}</span>
        </a>
      </div>
    </header>
  );
}
