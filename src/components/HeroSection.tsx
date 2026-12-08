import { useId } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_IMAGES } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreServices: () => void;
  onStartProject: () => void;
  onWatchWork: () => void;
}

const REFERENCE_ARTWORK =
  '/assets/aistudio/Verdant_Studio__Digital_Growth_in_Green_42bd6f44.png';

const STUDIO_FOUNDATIONS = [
  {
    thumb: STUDIO_IMAGES.salesStrategy,
    thumbAlt: 'Two studio strategists reviewing printed strategy documents',
    figure: '06',
    label: 'Core Digital Disciplines',
    note: 'Strategy, web, automation & content',
  },
  {
    thumb: STUDIO_IMAGES.processDiscovery,
    thumbAlt: 'Sunlit studio consultation lounge with cream armchairs',
    figure: '04',
    label: 'Stage Delivery Model',
    note: 'Discovery through clean handover',
  },
  {
    thumb: STUDIO_IMAGES.processHandover,
    thumbAlt: 'Cloth-bound forest green handover binder on walnut desk',
    figure: '100%',
    label: 'Client Account Ownership',
    note: 'Full access to code, tools & copy',
  },
  {
    thumb: STUDIO_IMAGES.emailKlaviyo,
    thumbAlt: 'Reader checking messages in sunlit cream armchair with coffee',
    figure: '1 Day',
    label: 'Response Commitment',
    note: 'Direct answers on business days',
  },
] as const;

const MARQUEE_DISCIPLINES = [
  'Sales Strategy & Growth',
  'Website Development',
  'Website Redesign',
  'Business Automation',
  'Klaviyo Email Marketing',
  'YouTube Content Strategy',
  'Professional Ghostwriting',
];

/**
 * Renders the attached dark-emerald & metallic-gold architectural scene while
 * masking out baked-in mockup text boxes so crisp, live, accessible HTML
 * navigation and typography render cleanly over the exact artwork.
 */
function HeroArtworkBackdrop({ className = '' }: { className?: string }) {
  const uid = useId();
  const silkGlowId = `${uid}-silk`;
  const leftFadeId = `${uid}-fade`;
  const archBlendId = `${uid}-arch`;
  const tightBlurId = `${uid}-tight`;
  const softBlurId = `${uid}-soft`;
  const maskId = `${uid}-mask`;

  return (
    <svg
      viewBox="-180 118 1420 960"
      preserveAspectRatio="xMaxYMin slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={silkGlowId} cx="64%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#0E3417" />
          <stop offset="45%" stopColor="#032110" />
          <stop offset="100%" stopColor="#001708" />
        </radialGradient>

        <linearGradient id={leftFadeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#001708" stopOpacity="1" />
          <stop offset="55%" stopColor="#001708" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#001708" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={archBlendId} x1="0%" y1="0%" x2="100%" y2="25%">
          <stop offset="0%" stopColor="#011B0B" />
          <stop offset="68%" stopColor="#032210" />
          <stop offset="100%" stopColor="#0F3517" />
        </linearGradient>

        <filter id={tightBlurId} x="-8%" y="-8%" width="116%" height="116%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={softBlurId} x="-12%" y="-12%" width="124%" height="124%">
          <feGaussianBlur stdDeviation="14" />
        </filter>

        {/* White reveals original artwork; black masks baked-in mockup typography */}
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <rect x="0" y="118" width="1240" height="1151" fill="#ffffff" />

          {/* Kicker (STRATEGY • TECHNOLOGY • CREATIVITY) + short gold rule */}
          <rect
            x="0"
            y="256"
            width="480"
            height="92"
            rx="16"
            fill="#000000"
            filter={`url(#${softBlurId})`}
          />

          {/* Line 1: Turning Ideas */}
          <rect
            x="0"
            y="328"
            width="642"
            height="122"
            rx="16"
            fill="#000000"
            filter={`url(#${softBlurId})`}
          />

          {/* Line 2: Into Digital Growth (ends at x=744; gold crescent begins at x=778) */}
          <rect
            x="0"
            y="436"
            width="758"
            height="112"
            rx="8"
            fill="#000000"
            filter={`url(#${tightBlurId})`}
          />
          <rect
            x="0"
            y="428"
            width="710"
            height="126"
            rx="18"
            fill="#000000"
            filter={`url(#${softBlurId})`}
          />

          {/* Supporting subtitle lines */}
          <rect
            x="0"
            y="546"
            width="548"
            height="132"
            rx="18"
            fill="#000000"
            filter={`url(#${softBlurId})`}
          />

          {/* Baked-in hero CTA buttons */}
          <rect
            x="0"
            y="682"
            width="608"
            height="122"
            rx="16"
            fill="#000000"
            filter={`url(#${tightBlurId})`}
          />
        </mask>
      </defs>

      {/* Seamless deep forest green backdrop under masked regions & left widescreen extension */}
      <rect x="-180" y="118" width="1420" height="960" fill="#001708" />
      <rect x="220" y="190" width="560" height="600" fill={`url(#${silkGlowId})`} />
      <rect x="440" y="420" width="330" height="145" fill={`url(#${archBlendId})`} />

      {/* Original golden crescent arch, pendant lights, lounge interior & bottom sweeping gold waves */}
      <image
        href={REFERENCE_ARTWORK}
        x="0"
        y="0"
        width="1240"
        height="1269"
        mask={`url(#${maskId})`}
      />

      {/* Smooth left edge dissolve into extended widescreen canvas */}
      <rect x="-180" y="118" width="260" height="960" fill={`url(#${leftFadeId})`} />
    </svg>
  );
}

/**
 * Clean cropped viewport of the golden crescent arch & lounge interior for mobile/tablet screens.
 */
function MobileArchPreview() {
  return (
    <svg
      viewBox="705 128 535 760"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Emerald green architectural studio lounge framed inside a metallic gold crescent arch with brass globe pendant lights, palm foliage, round marble table, and cream armchair"
      className="w-full h-full block"
    >
      <rect x="705" y="128" width="535" height="760" fill="#001708" />
      <image href={REFERENCE_ARTWORK} x="0" y="0" width="1240" height="1269" />
      {/* Mask any tiny trailing edge of 'h' at x<=744 if visible */}
      <rect x="705" y="438" width="46" height="110" fill="#0A2E14" opacity="0.98" />
    </svg>
  );
}

export function HeroSection({
  onExploreServices,
  onStartProject,
  onWatchWork,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#001708] text-[#F5F0E4] overflow-hidden"
    >
      {/* Full-Bleed Architectural Emerald & Gold Stage */}
      <div className="relative min-h-[680px] lg:min-h-[780px] xl:min-h-[850px] flex flex-col justify-center pt-24 pb-16 md:pt-28 md:pb-24">
        {/* Desktop Full-Bleed Artwork Layer */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-[#001708]"
        >
          <HeroArtworkBackdrop className="w-full h-full" />
          {/* Gentle top edge seam into navbar & bottom transition into foundation strip */}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#001309]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#031B0E] via-[#031B0E]/55 to-transparent" />
        </div>

        {/* Live Interactive Foreground Copy */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl lg:max-w-[580px] xl:max-w-[640px] pt-2 lg:pb-14"
          >
            {/* Kicker + Short Gold Underline Rule matching reference */}
            <div className="inline-block">
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.18em] text-[#EAE4D5]/92 uppercase">
                Strategy <span className="mx-1.5 text-[#E8C15D]">•</span>{' '}
                Technology <span className="mx-1.5 text-[#E8C15D]">•</span>{' '}
                Creativity
              </p>
              <div
                aria-hidden="true"
                className="mt-2.5 h-[1.5px] w-24 bg-[#E8C15D]"
              />
            </div>

            {/* Stately Editorial Display Headline */}
            <h1 className="mt-6 font-display font-normal text-[#F7F4EC] text-[clamp(2.85rem,5.2vw,4.85rem)] leading-[1.06] tracking-[-0.015em]">
              <span className="block">Turning Ideas</span>
              <span className="block mt-1">
                Into{' '}
                <span className="italic font-normal bg-gradient-to-r from-[#F8D97B] via-[#E9BD55] to-[#F4D06B] bg-clip-text text-transparent pr-1.5">
                  Digital Growth
                </span>
              </span>
            </h1>

            {/* Crisp Supporting Statement */}
            <p className="mt-6 text-base sm:text-[1.125rem] leading-[1.68] text-[#EDE8DC]/92 max-w-[44ch] font-normal">
              Sales strategy, high-converting websites, automation, compelling
              content and more — all in one place.
            </p>

            {/* Primary & Secondary Action Row matching reference */}
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[6px] text-[15px] font-semibold bg-gradient-to-b from-[#F8D97B] via-[#EFC65E] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-all duration-150 shadow-[0_6px_24px_rgba(232,193,93,0.22)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={onWatchWork}
                className="group inline-flex items-center gap-3.5 text-[15px] font-medium text-[#F5F1E8] hover:text-[#F8D97B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="w-11 h-11 rounded-full border border-[#E5BD58]/80 flex items-center justify-center bg-[#001708]/45 group-hover:bg-[#E5BD58]/15 group-hover:border-[#F8D97B] transition-colors duration-150">
                  <Play
                    className="w-3.5 h-3.5 text-[#F7F4EC] fill-[#F7F4EC] ml-0.5 group-hover:text-[#F8D97B] group-hover:fill-[#F8D97B] transition-colors"
                    strokeWidth={1.5}
                  />
                </span>
                <span>Watch Our Work</span>
              </button>
            </div>

            {/* Quiet secondary jump link to explore all services */}
            <div className="mt-7">
              <button
                type="button"
                onClick={onExploreServices}
                className="text-xs sm:text-[13px] text-[#E5D2A0]/80 hover:text-[#F8D97B] underline underline-offset-4 decoration-[#C6A45A]/50 transition-colors cursor-pointer"
              >
                Or explore our six services
              </button>
            </div>
          </motion.div>

          {/* Mobile & Tablet Clean Visual Showcase of the Right Crescent Arch Scene */}
          <div className="lg:hidden mt-10 rounded-[4px] border border-[#C6A45A]/30 bg-[#001708] overflow-hidden aspect-[4/3] sm:aspect-[16/10] relative">
            <MobileArchPreview />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#001708]/75 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#001708]/60 via-transparent to-[#001708]/20"
            />
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Studio Foundation Strip Below Hero */}
      <div className="relative z-10 bg-[#031B0E] border-t border-[#C6A45A]/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 lg:gap-0 lg:divide-x lg:divide-[#C6A45A]/15">
          {STUDIO_FOUNDATIONS.map((item) => (
            <div
              key={item.label}
              className="space-y-2 lg:px-7 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-3xl md:text-[2.15rem] font-medium text-[#F1CD6C] tabular-nums leading-none">
                  {item.figure}
                </p>
                <div className="w-14 h-9 shrink-0 rounded-[3px] border border-[#C6A45A]/25 overflow-hidden bg-[#0B1F19]">
                  <ResilientImage
                    src={item.thumb}
                    alt={item.thumbAlt}
                    fallbackTitle={item.figure}
                    className="w-full h-full"
                  />
                </div>
              </div>
              <p className="text-sm font-medium text-[#FFFFFF]">
                {item.label}
              </p>
              <p className="text-xs text-[#F5F0E4]/65 leading-relaxed">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Discipline Ribbon Divider */}
      <div
        aria-hidden="true"
        className="relative z-10 border-y border-[#C6A45A]/18 bg-[#0B1F19] py-3 overflow-hidden select-none"
      >
        <div className="flex w-max animate-verdant-marquee">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              className="flex items-center gap-8 pr-8 text-xs tracking-[0.06em] text-[#E5D2A0]/65 whitespace-nowrap"
            >
              {MARQUEE_DISCIPLINES.map((discipline) => (
                <span
                  key={`${loopIndex}-${discipline}`}
                  className="flex items-center gap-8"
                >
                  <span>{discipline}</span>
                  <span className="text-[#C6A45A]/60">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
