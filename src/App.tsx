import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { PageType, PresetStrategy } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StarBackground } from './components/StarBackground';
import { HomePage } from './pages/HomePage';
import { PAGE_META, SITE_URL } from './data/agencyData';

const AboutPage = React.lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServicesPage = React.lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ContactPage = React.lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = React.lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = React.lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = React.lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function getPageFromPathname(pathname: string): PageType {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  switch (normalized) {
    case '/':
    case '/index.html':
    case '/home':
      return 'home';
    case '/services':
      return 'services';
    case '/about':
      return 'about';
    case '/contact':
      return 'contact';
    case '/privacy':
      return 'privacy';
    case '/terms':
      return 'terms';
    default:
      return 'not-found';
  }
}

function setMetaTag(selector: string, attribute: string, value: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const match = selector.match(/property="([^"]+)"/);
      if (match) el.setAttribute('property', match[1]);
    } else if (selector.includes('name=')) {
      const match = selector.match(/name="([^"]+)"/);
      if (match) el.setAttribute('name', match[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(() =>
    typeof window !== 'undefined' ? getPageFromPathname(window.location.pathname) : 'home'
  );
  const [presetStrategy, setPresetStrategy] = useState<PresetStrategy | null>(null);

  // Support browser back/forward navigation across clean URLs
  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title, meta description, canonical URL, Open Graph and Twitter tags per route
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    const pageUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;

    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[name="robots"]', 'content', meta.noIndex ? 'noindex, follow' : 'index, follow');
    setCanonical(pageUrl);

    setMetaTag('meta[property="og:url"]', 'content', pageUrl);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:image"]', 'content', meta.ogImage);
    setMetaTag('meta[property="og:image:alt"]', 'content', meta.ogImageAlt);

    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'content', meta.ogImage);
    setMetaTag('meta[name="twitter:image:alt"]', 'content', meta.ogImageAlt);
  }, [currentPage]);

  const handleNavigate = useCallback((page: PageType) => {
    const targetPath = page === 'not-found' ? '/404' : PAGE_META[page].path;
    setCurrentPage(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectPresetStrategy = useCallback((data: PresetStrategy) => {
    setPresetStrategy(data);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#E8F0F7] text-[#1B2D4F] flex flex-col font-sans selection:bg-[#D4A5B0]/60 selection:text-[#1B2D4F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#1B2D4F] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Full-page ambient 4-point star layer spanning top to bottom */}
      <StarBackground
        variant="page"
        timeOfDay="dawn"
        density={58}
        className="fixed inset-0 z-0"
      />

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        {currentPage === 'home' ? (
          <HomePage
            onNavigate={handleNavigate}
            onPresetContact={handleSelectPresetStrategy}
          />
        ) : (
          <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
            {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

            {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}

            {currentPage === 'contact' && (
              <ContactPage onNavigate={handleNavigate} presetData={presetStrategy} />
            )}

            {currentPage === 'privacy' && <PrivacyPage onNavigate={handleNavigate} />}

            {currentPage === 'terms' && <TermsPage onNavigate={handleNavigate} />}

            {currentPage === 'not-found' && <NotFoundPage onNavigate={handleNavigate} />}
          </Suspense>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
