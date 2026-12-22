import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  SERVICES,
  type Language,
  type ServicePackage,
} from './data/studioData';
import { TRANSLATIONS } from './lib/i18n';
import { auth, testConnection } from './lib/firebase';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingWidget } from './components/BookingWidget';
import { FaqSection } from './components/FaqSection';
import { BookingsDrawer } from './components/BookingsDrawer';
import { Footer } from './components/Footer';

const LANG_STORAGE_KEY = 'nexus_studio_lang';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage read error
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [selectedService, setSelectedService] = useState<ServicePackage | null>(
    SERVICES[0],
  );
  const [stepJumpTrigger, setStepJumpTrigger] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'client' | 'admin'>('client');
  const [localRefreshKey, setLocalRefreshKey] = useState(0);

  const t = TRANSLATIONS[lang];

  // Sync HTML direction and language for authentic RTL Arabic support
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write error
    }
  }, [lang]);

  // Verify Firestore connectivity on startup and track auth state
  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const scrollToBooking = () => {
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPackageFromCards = (service: ServicePackage) => {
    setSelectedService(service);
    setStepJumpTrigger((prev) => prev + 1);
    scrollToBooking();
  };

  const openDrawer = (mode: 'client' | 'admin') => {
    setDrawerMode(mode);
    setDrawerOpen(true);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
        <TopNav
          lang={lang}
          t={t}
          onToggleLanguage={toggleLanguage}
          onBookClick={scrollToBooking}
        />

        <main className="flex-1">
          <HeroSection lang={lang} t={t} onPrimaryCta={scrollToBooking} />

          <ServicesSection
            lang={lang}
            t={t}
            selectedServiceId={selectedService?.id ?? null}
            onSelectService={handleSelectPackageFromCards}
          />

          <ProcessSection lang={lang} t={t} />

          <TestimonialsSection lang={lang} t={t} />

          <BookingWidget
            lang={lang}
            t={t}
            selectedService={selectedService}
            onSelectService={setSelectedService}
            externalStepTrigger={stepJumpTrigger}
            onBookingCreated={() => setLocalRefreshKey((prev) => prev + 1)}
          />

          <FaqSection lang={lang} t={t} />
        </main>

        <Footer
          lang={lang}
          t={t}
          onToggleLanguage={toggleLanguage}
          onOpenDrawer={openDrawer}
        />

        <BookingsDrawer
          open={drawerOpen}
          mode={drawerMode}
          lang={lang}
          t={t}
          user={user}
          localRefreshKey={localRefreshKey}
          onClose={() => setDrawerOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
