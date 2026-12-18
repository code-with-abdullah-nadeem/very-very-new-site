import { useCallback, useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { ComparisonSection } from './components/ComparisonSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header, PageRoute } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HouseholdPlanner } from './components/HouseholdPlanner';
import { LegalPage } from './components/LegalPage';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { SITE } from './config/site';

const VALID_ROUTES: PageRoute[] = ['/', '/privacy', '/terms', '/disclaimer', '/refund-policy'];

function parseRoute(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(normalized as PageRoute) ? (normalized as PageRoute) : '/';
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${nextRoute === '/' ? '' : nextRoute}/${hash}`.replace('//', '/') : nextRoute;
    window.history.pushState({}, '', targetUrl);
    setRoute(nextRoute);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header currentRoute={route} onNavigate={navigate} />

      <main id="main-content">
        {route === '/' ? (
          <>
            <HeroSection />
            <ServicesSection />
            <HouseholdPlanner />
            <ComparisonSection />
            <ProcessSection />
            <FaqSection />
            <ContactSection />
          </>
        ) : (
          <LegalPage route={route} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Mobile Sticky Direct Call Bar */}
      <div className="mobile-call-bar" aria-label="Quick call bar">
        <div className="mobile-call-bar-inner">
          <div className="mobile-call-copy">
            <span>Street-level check &bull; {SITE.domain}</span>
            <strong className="mono">{SITE.phoneDisplay}</strong>
          </div>
          <a className="btn btn-citron btn-sm" href={SITE.phoneHref}>
            <Phone size={15} aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </>
  );
}

export default App;
