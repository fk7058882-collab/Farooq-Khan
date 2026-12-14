/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { PageId, ProfileConfig } from './types/portfolio';
import { DEFAULT_PROFILE } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProfileCustomizerModal } from './components/ProfileCustomizerModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

const STORAGE_KEY = 'portfolio_profile_config_v2';

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '');
  if (hash === 'about' || hash === 'services' || hash === 'contact' || hash === 'home') {
    return hash;
  }
  return 'home';
}

function loadStoredProfile(): ProfileConfig {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileConfig>;
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [profile, setProfile] = useState<ProfileConfig>(loadStoredProfile);
  const [selectedServiceSubject, setSelectedServiceSubject] = useState<string>('');
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.location.hash = page === 'home' ? '' : page;
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServiceSubject(`Service Inquiry: ${serviceTitle}`);
    navigateTo('contact');
  };

  const saveProfile = (updated: ProfileConfig) => {
    setProfile(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const resetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleUploadPhoto = (dataUrl: string) => {
    saveProfile({ ...profile, profileImage: dataUrl });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#08142B]">
      <Navbar
        currentPage={currentPage}
        brandName={profile.name}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && (
              <HomePage
                profile={profile}
                onNavigate={navigateTo}
                onSelectService={handleSelectService}
                onUploadPhoto={handleUploadPhoto}
              />
            )}
            {currentPage === 'about' && (
              <AboutPage
                profile={profile}
                onNavigate={navigateTo}
                onUploadPhoto={handleUploadPhoto}
              />
            )}
            {currentPage === 'services' && (
              <ServicesPage profile={profile} onSelectService={handleSelectService} />
            )}
            {currentPage === 'contact' && (
              <ContactPage
                profile={profile}
                initialSubject={selectedServiceSubject}
                onClearInitialSubject={() => setSelectedServiceSubject('')}
                onOpenCustomizer={() => setCustomizerOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        profile={profile}
        onNavigate={navigateTo}
        onOpenCustomizer={() => setCustomizerOpen(true)}
      />

      <ProfileCustomizerModal
        isOpen={customizerOpen}
        profile={profile}
        onSave={saveProfile}
        onReset={resetProfile}
        onClose={() => setCustomizerOpen(false)}
      />
    </div>
  );
}
