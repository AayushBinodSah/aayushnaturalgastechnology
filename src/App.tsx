import { useCallback, useEffect, useState } from 'react';
import { BookingPrefill } from './components/ContactAndBookingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CALCULATOR_PLATFORMS, PlatformKey } from './data/siteData';
import {
  getPageTitle,
  PageRoute,
  parseRouteFromHash,
  routeToHash,
} from './navigation';
import { AccreditationsPage } from './pages/AccreditationsPage';
import { ContactPage } from './pages/ContactPage';
import { FacilityPage } from './pages/FacilityPage';
import { HomePage } from './pages/HomePage';
import { SavingsPage } from './pages/SavingsPage';
import { ServicesPage } from './pages/ServicesPage';

function getCountBucket(fleetSize: number): string {
  if (fleetSize <= 5) return '1';
  if (fleetSize <= 20) return '6';
  if (fleetSize <= 50) return '21';
  return '50+';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformKey>('truck');
  const [fleetSize, setFleetSize] = useState<number>(10);
  const [dailyKm, setDailyKm] = useState<number>(300);

  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({
    platform: 'truck',
    countBucket: '6',
    notes: '',
    nonce: 0,
  });

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setCurrentRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentRoute);
  }, [currentRoute]);

  const navigateTo = useCallback((route: PageRoute, scrollTargetId?: string) => {
    const targetHash = routeToHash(route);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentRoute(route);

    if (scrollTargetId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectPlatformFromCards = (platform: PlatformKey) => {
    setSelectedPlatform(platform);
    setDailyKm(CALCULATOR_PLATFORMS[platform].defaultDailyKm);
    setBookingPrefill((prev) => ({
      platform,
      countBucket: getCountBucket(fleetSize),
      notes: `Requesting ${CALCULATOR_PLATFORMS[platform].label} CNG retrofit audit & RTO endorsement details.`,
      nonce: prev.nonce + 1,
    }));
    navigateTo('contact', 'book-audit');
  };

  const handleBookFromCalculator = (summary: {
    platform: PlatformKey;
    fleetSize: number;
    dailyKm: number;
    monthlySavingsFormatted: string;
  }) => {
    const platformLabel = CALCULATOR_PLATFORMS[summary.platform].label;
    setBookingPrefill((prev) => ({
      platform: summary.platform,
      countBucket: getCountBucket(summary.fleetSize),
      notes: `Fuel Savings Estimate: ${summary.fleetSize} ${platformLabel} unit(s) @ ${summary.dailyKm} km/day (Est. ${summary.monthlySavingsFormatted}/mo savings). Requesting Chembur inspection slot.`,
      nonce: prev.nonce + 1,
    }));
    navigateTo('contact', 'book-audit');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header currentRoute={currentRoute} onNavigate={navigateTo} />
      <main id="main-content" className="w-full flex-1">
        {currentRoute === 'home' && <HomePage onNavigate={navigateTo} />}
        {currentRoute === 'services' && (
          <ServicesPage
            onSelectPlatformAudit={handleSelectPlatformFromCards}
            onNavigate={navigateTo}
          />
        )}
        {currentRoute === 'accreditations' && <AccreditationsPage onNavigate={navigateTo} />}
        {currentRoute === 'facility' && <FacilityPage onNavigate={navigateTo} />}
        {currentRoute === 'savings' && (
          <SavingsPage
            selectedPlatform={selectedPlatform}
            onPlatformChange={setSelectedPlatform}
            fleetSize={fleetSize}
            onFleetSizeChange={setFleetSize}
            dailyKm={dailyKm}
            onDailyKmChange={setDailyKm}
            onBookFromCalculator={handleBookFromCalculator}
            onNavigate={navigateTo}
          />
        )}
        {currentRoute === 'contact' && (
          <ContactPage prefill={bookingPrefill} onNavigate={navigateTo} />
        )}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
