import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, SERVICES, type ServiceId } from '../data/studioData';
import { SITE_CONFIG, STUDIO_IMAGES } from '../config/siteConfig';
import { VerdantLogoMark } from './VerdantLogoMark';

interface NavbarProps {
  activeSection: string;
  onStartProject: () => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onViewAllServices: () => void;
  onRequestBundle: () => void;
}

const SERVICE_MENU_THUMBS: Record<ServiceId, { src: string; hint: string }> = {
  'sales-strategy': {
    src: STUDIO_IMAGES.salesStrategy,
    hint: 'Offers, pipeline & deal flow',
  },
  'web-development': {
    src: STUDIO_IMAGES.webDev,
    hint: 'Custom builds & redesigns',
  },
  'business-automation': {
    src: STUDIO_IMAGES.automationHub,
    hint: 'CRM, onboarding & workflows',
  },
  'email-marketing': {
    src: STUDIO_IMAGES.emailKlaviyo,
    hint: 'Klaviyo flows & campaigns',
  },
  'youtube-strategy': {
    src: STUDIO_IMAGES.youtube,
    hint: 'Packaging, hooks & scripts',
  },
  ghostwriting: {
    src: STUDIO_IMAGES.ghostwriting,
    hint: 'Books, essays & LinkedIn',
  },
};

export function Navbar({
  activeSection,
  onStartProject,
  onNavigateToService,
  onViewAllServices,
  onRequestBundle,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openServicesMenu = () => {
    clearCloseTimer();
    setServicesMenuOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setServicesMenuOpen(false);
    }, 140);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setServicesMenuOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      clearCloseTimer();
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceItem = (serviceId: ServiceId) => {
    setServicesMenuOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    onNavigateToService(serviceId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen || servicesMenuOpen
          ? 'bg-[#00150A]/96 backdrop-blur-md border-b border-[#C6A45A]/28'
          : 'bg-[#001309]/72 backdrop-blur-sm border-b border-[#C6A45A]/24'
      }`}
    >
      {/* Delicate upper gold accent line when resting at top */}
      <div
        aria-hidden="true"
        className={`h-px w-full bg-[#C6A45A]/18 transition-opacity duration-200 ${
          scrolled ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Gold leaf emblem + serif wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="inline-flex items-center gap-2.5 text-[#F6F2E8] hover:text-[#F5D372] transition-colors whitespace-nowrap shrink-0"
        >
          <VerdantLogoMark className="w-8 h-8 md:w-9 md:h-9 shrink-0" />
          <span className="font-display text-[1.4rem] md:text-[1.58rem] font-normal tracking-[0.005em] leading-none">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links (with Services dropdown) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-10"
        >
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            if (sectionId === 'services') {
              return (
                <div
                  key={link.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={servicesMenuOpen}
                    aria-controls="desktop-services-dropdown"
                    onClick={() => setServicesMenuOpen((prev) => !prev)}
                    className={`relative inline-flex items-center gap-1.5 py-2 text-[14px] font-medium tracking-[0.005em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive || servicesMenuOpen
                        ? 'text-[#F5D372]'
                        : 'text-[#F3EFE6]/90 hover:text-[#FFFFFF]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesMenuOpen
                          ? 'rotate-180 text-[#F5D372]'
                          : 'text-[#E5D2A0]/75'
                      }`}
                      strokeWidth={2}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0.5 h-px bg-[#E8C15D] origin-left transition-transform duration-200 ${
                        isActive || servicesMenuOpen ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>

                  {/* Desktop Services Dropdown Panel */}
                  {servicesMenuOpen && (
                    <div
                      id="desktop-services-dropdown"
                      role="menu"
                      aria-label="Verdant Studio services"
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="bg-[#051B11]/98 backdrop-blur-xl border border-[#C6A45A]/35 rounded-[6px] shadow-[0_24px_60px_rgba(0,0,0,0.52)] overflow-hidden">
                        {/* Subtle top label row */}
                        <div className="px-5 py-3 border-b border-[#C6A45A]/15 flex items-center justify-between text-xs">
                          <span className="text-[#E5D2A0]/85 font-medium">
                            Six Digital Disciplines
                          </span>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setServicesMenuOpen(false);
                              onViewAllServices();
                            }}
                            className="inline-flex items-center gap-1 text-[#F5F0E4]/80 hover:text-[#F8D97B] transition-colors cursor-pointer"
                          >
                            <span>View all services</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>

                        {/* 2-Column Clean Service Options Grid */}
                        <div className="p-2.5 grid grid-cols-2 gap-1.5">
                          {SERVICES.map((service) => {
                            const meta = SERVICE_MENU_THUMBS[service.id];
                            return (
                              <button
                                key={service.id}
                                type="button"
                                role="menuitem"
                                onClick={() => handleSelectServiceItem(service.id)}
                                className="group flex items-center gap-3 p-2.5 rounded-[4px] text-left border border-transparent hover:border-[#C6A45A]/35 hover:bg-[#102C23]/90 transition-colors duration-150 cursor-pointer"
                              >
                                <span className="w-12 h-9 rounded-[2px] overflow-hidden border border-[#C6A45A]/25 shrink-0 bg-[#0B1F19] block">
                                  <img
                                    src={meta.src}
                                    alt=""
                                    aria-hidden="true"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover scale-[1.08] transition-transform duration-300 group-hover:scale-[1.15]"
                                  />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="flex items-baseline gap-1.5">
                                    <span className="font-display text-xs text-[#C6A45A] tabular-nums shrink-0">
                                      {service.number}
                                    </span>
                                    <span className="text-[13px] font-medium text-[#F7F4EC] group-hover:text-[#F8D97B] truncate transition-colors">
                                      {service.shortTitle}
                                    </span>
                                  </span>
                                  <span className="block text-[11px] text-[#F5F0E4]/62 truncate mt-0.5">
                                    {meta.hint}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Dropdown Footer Prompt */}
                        <div className="px-5 py-3 bg-[#03140C] border-t border-[#C6A45A]/18 flex items-center justify-between gap-4 text-xs">
                          <span className="text-[#F5F0E4]/72">
                            Combining multiple services into one roadmap?
                          </span>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setServicesMenuOpen(false);
                              onRequestBundle();
                            }}
                            className="inline-flex items-center gap-1.5 font-semibold text-[#F5D372] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Request custom scope</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative py-2 text-[14px] font-medium tracking-[0.005em] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F5D372]'
                    : 'text-[#F3EFE6]/90 hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0.5 h-px bg-[#E8C15D] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Rounded warm gold primary CTA button (+ responsive menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setServicesMenuOpen(false);
              onStartProject();
            }}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] text-[13.5px] font-semibold bg-gradient-to-b from-[#F8D97B] via-[#EFC65E] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-all duration-150 shadow-[0_2px_14px_rgba(232,193,93,0.18)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] text-[#F5F0E4] border border-[#C6A45A]/35 hover:border-[#F5D372] hover:text-[#F5D372] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Expandable Services Dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#03150C] border-t border-[#C6A45A]/22 px-5 py-5 max-h-[calc(100vh-4.5rem)] overflow-y-auto"
        >
          <div className="flex flex-col divide-y divide-[#C6A45A]/15">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;

              if (sectionId === 'services') {
                return (
                  <div key={link.href} className="py-1">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className={`w-full py-3 flex items-center justify-between text-base font-medium transition-colors cursor-pointer ${
                        isActive || mobileServicesOpen
                          ? 'text-[#F5D372]'
                          : 'text-[#F5F0E4]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#E5D2A0] transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="pb-3 pl-1 space-y-1">
                        {SERVICES.map((service) => {
                          const meta = SERVICE_MENU_THUMBS[service.id];
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => handleSelectServiceItem(service.id)}
                              className="w-full flex items-center gap-3 p-2.5 rounded-[4px] text-left hover:bg-[#102C23] transition-colors cursor-pointer"
                            >
                              <span className="w-10 h-7 rounded-[2px] overflow-hidden border border-[#C6A45A]/25 shrink-0 block bg-[#0B1F19]">
                                <img
                                  src={meta.src}
                                  alt=""
                                  aria-hidden="true"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover scale-[1.08]"
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-medium text-[#F5F0E4] truncate">
                                  {service.number} {service.shortTitle}
                                </span>
                                <span className="block text-[11px] text-[#F5F0E4]/60 truncate">
                                  {meta.hint}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileServicesOpen(false);
                            onViewAllServices();
                          }}
                          className="w-full mt-1 py-2 px-2.5 text-left text-xs font-semibold text-[#F5D372] hover:text-[#FFFFFF] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>View all six services</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`py-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5D372]'
                      : 'text-[#F5F0E4] hover:text-[#F5D372]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <div className="pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartProject();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-[6px] text-sm font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
