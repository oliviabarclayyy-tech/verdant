/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG, sanitizePhoneDigits } from './config/siteConfig';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ServiceId,
} from './data/studioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

const WHATSAPP_STORAGE_KEY = 'verdant_studio_whatsapp_number';
const SECTION_IDS = [
  'home',
  'about',
  'services',
  'portfolio',
  'process',
  'why-us',
  'reviews',
  'contact',
] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [focusedService, setFocusedService] = useState<ServiceId | 'all'>('all');
  const [selectedService, setSelectedService] = useState<ServiceId | 'multiple'>(
    'sales-strategy'
  );
  const [prefilledReference, setPrefilledReference] = useState<string | null>(
    null
  );
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [modalInitialIndex, setModalInitialIndex] = useState<number>(0);

  const [whatsappNumber, setWhatsappNumber] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(WHATSAPP_STORAGE_KEY);
      if (saved) {
        const clean = sanitizePhoneDigits(saved);
        if (clean.length >= 8) return clean;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
    return SITE_CONFIG.defaultWhatsAppNumber;
  });

  // Sync canonical URL & og:url dynamically per SEO guidelines
  useEffect(() => {
    const canonicalHref = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    let ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalHref;
  }, []);

  // Track scroll depth for subtle desktop Back-to-Top button
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active visible section for clean header underline highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleUpdateWhatsAppNumber = useCallback((digits: string) => {
    const clean = sanitizePhoneDigits(digits);
    if (clean.length < 8) return;
    setWhatsappNumber(clean);
    try {
      window.localStorage.setItem(WHATSAPP_STORAGE_KEY, clean);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleStartProject = useCallback(() => {
    scrollToSection('contact');
    window.setTimeout(() => {
      const nameInput = document.getElementById('contact-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 450);
  }, [scrollToSection]);

  const handleNavigateToService = useCallback(
    (serviceId: ServiceId) => {
      setFocusedService(serviceId);
      setSelectedService(serviceId);
      scrollToSection('services');
    },
    [scrollToSection]
  );

  const handleViewAllServices = useCallback(() => {
    setFocusedService('all');
    scrollToSection('services');
  }, [scrollToSection]);

  const handleRequestBundle = useCallback(() => {
    setSelectedService('multiple');
    setPrefilledReference(null);
    handleStartProject();
  }, [handleStartProject]);

  const handleSelectServiceForInquiry = useCallback(
    (serviceId: ServiceId) => {
      setSelectedService(serviceId);
      setPrefilledReference(null);
      handleStartProject();
    },
    [handleStartProject]
  );

  const handleRequestSimilarProject = useCallback(
    (serviceId: ServiceId, projectTitle: string) => {
      setActiveProject(null);
      setSelectedService(serviceId);
      setPrefilledReference(projectTitle);
      handleStartProject();
    },
    [handleStartProject]
  );

  const handleOpenProject = useCallback((project: PortfolioProject) => {
    setModalInitialIndex(0);
    setActiveProject(project);
  }, []);

  const handleOpenGhostwritingSample = useCallback((sampleId: string) => {
    const sample = PORTFOLIO_PROJECTS.find((project) => project.id === sampleId);
    if (sample) {
      setModalInitialIndex(0);
      setActiveProject(sample);
    }
  }, []);

  const handleOpenYouTubeSample = useCallback((initialIndex = 0) => {
    const sample = PORTFOLIO_PROJECTS.find(
      (project) => project.id === 'sample-youtube-visual-reel'
    );
    if (sample) {
      setModalInitialIndex(initialIndex);
      setActiveProject(sample);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#102C23] text-[#F5F0E4]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[#C6A45A] focus:text-[#102C23] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onStartProject={handleStartProject}
        onNavigateToService={handleNavigateToService}
        onViewAllServices={handleViewAllServices}
        onRequestBundle={handleRequestBundle}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          onExploreServices={handleViewAllServices}
          onStartProject={handleStartProject}
          onWatchWork={() => scrollToSection('portfolio')}
        />

        <AboutSection onStartProject={handleStartProject} />

        <ServicesSection
          focusedService={focusedService}
          onChangeFocusedService={setFocusedService}
          onSelectService={handleSelectServiceForInquiry}
          onOpenGhostwritingSample={handleOpenGhostwritingSample}
          onOpenYouTubeSample={handleOpenYouTubeSample}
        />

        <PortfolioSection onOpenProject={handleOpenProject} />

        <ProcessSection onStartProject={handleStartProject} />

        <WhyChooseUsSection />

        <ReviewsSection onStartProject={handleStartProject} />

        <ContactSection
          selectedService={selectedService}
          onChangeSelectedService={setSelectedService}
          prefilledReference={prefilledReference}
          whatsappNumber={whatsappNumber}
          onUpdateWhatsAppNumber={handleUpdateWhatsAppNumber}
        />
      </main>

      <Footer
        whatsappNumber={whatsappNumber}
        onSelectService={handleNavigateToService}
      />

      <ProjectModal
        project={activeProject}
        initialVisualIndex={modalInitialIndex}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={handleRequestSimilarProject}
      />

      {/* Quiet Desktop-Only Back-to-Top Control */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          aria-label="Back to top"
          className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center justify-center w-11 h-11 rounded-[6px] bg-[#061C12]/92 backdrop-blur-sm border border-[#C6A45A]/45 text-[#E5D2A0] hover:bg-[#C6A45A] hover:text-[#05180D] shadow-lg transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
