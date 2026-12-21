import React, { useCallback, useEffect, useState } from 'react';
import { PageType, PresetStrategy } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StarBackground } from './components/StarBackground';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { PAGE_META } from './data/agencyData';

function getPageFromHash(hash: string): PageType {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase().trim();
  switch (cleaned) {
    case 'services':
      return 'services';
    case 'about':
      return 'about';
    case 'contact':
      return 'contact';
    case 'privacy':
      return 'privacy';
    case '':
    case 'home':
    default:
      return 'home';
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(() =>
    typeof window !== 'undefined' ? getPageFromHash(window.location.hash) : 'home'
  );
  const [presetStrategy, setPresetStrategy] = useState<PresetStrategy | null>(null);

  // Sync route on browser back/forward or manual hash change
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title and meta description per route
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  const handleNavigate = useCallback((page: PageType) => {
    const targetHash = PAGE_META[page].hash;
    setCurrentPage(page);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectPresetStrategy = useCallback((data: PresetStrategy) => {
    setPresetStrategy(data);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#E8F0F7] text-[#1B2D4F] flex flex-col font-sans selection:bg-[#D4A5B0]/60 selection:text-[#1B2D4F]">
      {/* Full-page ambient 4-point star layer spanning top to bottom */}
      <StarBackground
        variant="page"
        timeOfDay="dawn"
        density={58}
        className="fixed inset-0 z-0"
      />

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="relative z-10 flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onPresetContact={handleSelectPresetStrategy}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}

        {currentPage === 'contact' && (
          <ContactPage onNavigate={handleNavigate} presetData={presetStrategy} />
        )}

        {currentPage === 'privacy' && <PrivacyPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
