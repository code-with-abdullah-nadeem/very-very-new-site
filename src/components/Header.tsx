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
      <svg width="26" height="26" viewBox="0 0 64 64" fill="none">
        <path
          d="M14 32C14 22.059 22.059 14 32 14C41.941 14 50 22.059 50 32"
          stroke="#F6F4EF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M22 36C22 30.477 26.477 26 32 26C37.523 26 42 30.477 42 36"
          stroke="#E0754F"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="45" r="5" fill="#F6F4EF" />
      </svg>
    </span>
  );
}

const NAV_ITEMS = [
  { label: 'Internet', hash: '#internet' },
  { label: 'Cable TV', hash: '#tv' },
  { label: 'Home Security', hash: '#security' },
  { label: 'Household Planner', hash: '#planner' },
  { label: 'How It Works', hash: '#process' },
  { label: 'FAQ', hash: '#faq' },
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
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="utility-note">
            <span className="utility-dot" aria-hidden="true" />
            <span>
              Independent U.S. residential connectivity &amp; security desk —{' '}
              <strong style={{ color: '#F7F5F0' }}>{SITE.domain}</strong>
            </span>
          </div>
          <div className="utility-right">
            <span className="utility-hours">{SITE.hours}</span>
            <a className="utility-phone mono" href={SITE.phoneHref}>
              <Phone size={13} aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a
            href="/"
            className="brand-lockup"
            aria-label={`${SITE.brandName} home`}
            onClick={(e) => handleNavClick(e)}
          >
            <BrandMark />
            <span className="brand-copy">
              <span className="brand-title">{SITE.brandName}</span>
              <span className="brand-domain">{SITE.domain}</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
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

          <div className="header-actions">
            <a className="btn btn-copper btn-sm mono header-call-desktop" href={SITE.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              <span>{SITE.phoneShort}</span>
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div id="mobile-navigation" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}>
          <div className="mobile-nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                onClick={(e) => handleNavClick(e, item.hash)}
              >
                {item.label}
              </a>
            ))}
            <a href="/#contact" onClick={(e) => handleNavClick(e, '#contact')}>
              Contact Desk
            </a>
          </div>
          <a className="btn btn-copper btn-block mono" href={SITE.phoneHref}>
            <Phone size={16} aria-hidden="true" />
            <span>Call {SITE.phoneDisplay}</span>
          </a>
        </div>
      </header>
    </>
  );
}
