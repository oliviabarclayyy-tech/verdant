import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SERVICES, type ServiceId } from '../data/studioData';
import {
  SITE_CONFIG,
  STUDIO_IMAGES,
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
} from '../config/siteConfig';
import { VerdantLogoMark } from './VerdantLogoMark';

const FOOTER_SERVICE_THUMBS: Record<ServiceId, string> = {
  'sales-strategy': STUDIO_IMAGES.salesStrategy,
  'web-development': STUDIO_IMAGES.webDev,
  'business-automation': STUDIO_IMAGES.automationHub,
  'email-marketing': STUDIO_IMAGES.emailKlaviyo,
  'youtube-strategy': STUDIO_IMAGES.youtube,
  ghostwriting: STUDIO_IMAGES.ghostwriting,
};

interface FooterProps {
  whatsappNumber: string;
  onSelectService: (serviceId: ServiceId) => void;
}

export function Footer({ whatsappNumber, onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    SITE_CONFIG.defaultWhatsAppGreeting
  );

  return (
    <footer className="bg-[#0B1F19] text-[#F5F0E4] border-t border-[#C6A45A]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo('home');
              }}
              className="inline-flex items-center gap-2.5 text-[#FFFFFF] hover:text-[#F5D372] transition-colors"
            >
              <VerdantLogoMark className="w-8 h-8 shrink-0" />
              <span className="font-display text-3xl font-medium tracking-[0.01em] leading-none">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="font-display italic text-lg text-[#E5D2A0]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-[1.7] text-[#F5F0E4]/72 max-w-[36ch]">
              An independent digital growth, automation, and creative solutions
              studio partnering with ambitious businesses worldwide.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold text-[#E5D2A0] tracking-[0.04em] mb-4">
              Studio
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F5F0E4]/78">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo('home');
                  }}
                  className="hover:text-[#E5D2A0] transition-colors"
                >
                  Home
                </a>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(link.href.replace('#', ''));
                    }}
                    className="hover:text-[#E5D2A0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo('contact');
                  }}
                  className="hover:text-[#E5D2A0] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-[#E5D2A0] tracking-[0.04em] mb-4">
              Services
            </h2>
            <ul className="space-y-2.5 text-[13.5px] text-[#F5F0E4]/78">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="group flex items-center gap-2.5 text-left hover:text-[#E5D2A0] transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-5 rounded-[2px] overflow-hidden border border-[#C6A45A]/28 group-hover:border-[#E5D2A0] shrink-0 transition-colors block bg-[#15382D]">
                      <img
                        src={FOOTER_SERVICE_THUMBS[service.id]}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover scale-[1.08]"
                      />
                    </span>
                    <span className="leading-snug">{service.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h2 className="font-sans text-xs font-semibold text-[#E5D2A0] tracking-[0.04em] mb-4">
                Connect
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F5F0E4]/80">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="hover:text-[#E5D2A0] transition-colors"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#E5D2A0] transition-colors tabular-nums"
                  >
                    <span>WhatsApp: {formatWhatsAppDisplay(whatsappNumber)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A45A]" />
                  </a>
                </li>
                <li className="text-xs text-[#F5F0E4]/60 pt-1">
                  {SITE_CONFIG.studioHours}
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-[#C6A45A]/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#F5F0E4]/75">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E5D2A0] transition-colors"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#C6A45A]/80" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Quiet Back-to-Top Row */}
        <div className="mt-12 pt-6 border-t border-[#C6A45A]/18 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F5F0E4]/60">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Portfolio includes original studio samples and demonstration concepts.
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleScrollTo('home')}
            className="inline-flex items-center gap-1.5 text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
