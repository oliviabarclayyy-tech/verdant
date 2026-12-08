/**
 * Central site configuration for Verdant Studio.
 * Override defaults via environment variables in `.env` (prefixed with VITE_).
 */

const rawEnvWhatsApp =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '14155550198';

export function sanitizePhoneDigits(input: string): string {
  return input.replace(/\D/g, '');
}

export function formatWhatsAppDisplay(digits: string): string {
  const clean = sanitizePhoneDigits(digits);
  if (clean.length === 11 && clean.startsWith('1')) {
    return `+1 (${clean.slice(1, 4)}) ${clean.slice(4, 7)}-${clean.slice(7)}`;
  }
  if (clean.length >= 10) {
    return `+${clean.slice(0, clean.length - 10)} ${clean.slice(-10, -7)} ${clean.slice(-7, -4)} ${clean.slice(-4)}`.trim();
  }
  return clean ? `+${clean}` : '+1 (415) 555-0198';
}

export function buildWhatsAppUrl(numberDigits: string, message: string): string {
  const clean = sanitizePhoneDigits(numberDigits) || '14155550198';
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export const SITE_CONFIG = {
  brandName: 'Verdant Studio',
  tagline: 'Grow Your Business. Elevate Your Digital Presence.',
  contactEmail:
    (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ||
    'hello@verdantstudio.co',
  defaultWhatsAppNumber: sanitizePhoneDigits(rawEnvWhatsApp) || '14155550198',
  defaultWhatsAppGreeting:
    'Hello Verdant Studio, I would like to discuss a potential project for my business.',
  studioHours: 'Monday – Friday · 9:00 AM – 6:00 PM GMT',
  responseCommitment: 'Replies within one business day',
  locationLabel: 'Global Remote Digital Studio',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'YouTube', href: 'https://www.youtube.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'X', href: 'https://x.com' },
  ],
} as const;

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_verdant_studio_1796659370291.jpg',
  about: '/src/assets/images/about_studio_workspace_1796659370819.jpg',
  webDev: '/src/assets/images/human_web_dev_1796663156506.jpg',
  webRedesign: '/src/assets/images/human_web_redesign_1796663158416.jpg',
  youtube: '/src/assets/images/portfolio_youtube_studio_1796659375877.jpg',
  ghostwriting: '/src/assets/images/portfolio_ghostwriting_book_1796659376379.jpg',
  salesStrategy: '/src/assets/images/human_sales_strategy_1796663152821.jpg',
  automationHub: '/src/assets/images/human_automation_ops_1796663159874.jpg',
  emailKlaviyo: '/src/assets/images/human_email_editorial_1796663161568.jpg',
  processDiscovery: '/src/assets/images/process_discovery_audit_1796662434238.jpg',
  processHandover: '/src/assets/images/human_handover_review_1796663161661.jpg',
  whyUsCraft: '/src/assets/images/why_us_craftsmanship_1796662436077.jpg',
} as const;

/** Slight overscan crop for authentic 35mm film-scanned borders */
export const FILM_SCAN_CROP_SRCS = new Set<string>([
  STUDIO_IMAGES.salesStrategy,
  STUDIO_IMAGES.processHandover,
]);
