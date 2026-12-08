import { useState, type ComponentType } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Download,
  Feather,
  FileText,
  Globe,
  Image as ImageIcon,
  Mail,
  PlaySquare,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import {
  GHOSTWRITING_PDF_SAMPLE,
  HOLLOW_SKY_PDF_SAMPLE,
  NONPROFIT_COLLATERAL_PDF_SAMPLE,
  POWER_IS_TAKEN_PDF_SAMPLE,
  SERVICES,
  WHAT_THE_DARK_WEARS_PDF_SAMPLE,
  YOUTUBE_VISUAL_SAMPLES,
  type ServiceId,
} from '../data/studioData';
import { STUDIO_IMAGES } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { ServiceSampleSpecimen } from './DemonstrativeVisuals';

export type GhostwritingSampleId =
  | 'sample-ghostwriting-freedom'
  | 'sample-ghostwriting-hollow-sky'
  | 'sample-ghostwriting-power-taken'
  | 'sample-ghostwriting-nonprofit-collateral'
  | 'sample-ghostwriting-what-the-dark-wears';

interface ServicesSectionProps {
  focusedService: ServiceId | 'all';
  onChangeFocusedService: (value: ServiceId | 'all') => void;
  onSelectService: (serviceId: ServiceId) => void;
  onOpenGhostwritingSample: (sampleId: GhostwritingSampleId) => void;
  onOpenYouTubeSample: (initialIndex?: number) => void;
}

const SERVICE_ICONS: Record<
  ServiceId,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  'sales-strategy': TrendingUp,
  'web-development': Globe,
  'business-automation': Workflow,
  'email-marketing': Mail,
  'youtube-strategy': PlaySquare,
  ghostwriting: Feather,
};

const SERVICE_MEDIA: Record<
  ServiceId,
  { src: string; alt: string; caption: string }
> = {
  'sales-strategy': {
    src: STUDIO_IMAGES.salesStrategy,
    alt: 'Two creative strategists discussing printed revenue layouts with pencil notes at a sunlit oak table',
    caption: 'Positioning & revenue strategy',
  },
  'web-development': {
    src: STUDIO_IMAGES.webDev,
    alt: 'Web designer typing at a lived-in walnut desk beside an olive plant, spiral sketchbook, and ceramic tea cup',
    caption: 'Responsive web design & engineering',
  },
  'business-automation': {
    src: STUDIO_IMAGES.automationHub,
    alt: 'Operations consultant documenting studio workflows in a leather journal beside a laptop and brass lamp',
    caption: 'Connected CRM & ops workflows',
  },
  'email-marketing': {
    src: STUDIO_IMAGES.emailKlaviyo,
    alt: 'Woman in an oatmeal knit sweater reading on her phone with a ceramic espresso cup in a sunlit armchair',
    caption: 'Reader-first Klaviyo email journeys',
  },
  'youtube-strategy': {
    src: STUDIO_IMAGES.youtube,
    alt: 'Modern executive YouTube studio with cinema camera, warm softbox light, fluted green acoustic walls, and brass lamp',
    caption: 'Authority channel & scriptwriting',
  },
  ghostwriting: {
    src: STUDIO_IMAGES.ghostwriting,
    alt: 'Deep forest green linen hardcover book beside deckle-edge manuscript pages and brass fountain pen in natural window light',
    caption: 'Books & executive essays',
  },
};

export function ServicesSection({
  focusedService,
  onChangeFocusedService,
  onSelectService,
  onOpenGhostwritingSample,
  onOpenYouTubeSample,
}: ServicesSectionProps) {
  const [sampleMode, setSampleMode] = useState<Partial<Record<ServiceId, boolean>>>({});

  const setCardView = (serviceId: ServiceId, showSample: boolean) => {
    setSampleMode((prev) => ({ ...prev, [serviceId]: showSample }));
  };

  const spotlightItem =
    focusedService === 'all'
      ? null
      : SERVICES.find((s) => s.id === focusedService) ?? null;

  return (
    <section
      id="services"
      className="bg-[#102C23] text-[#F5F0E4] py-20 md:py-24 border-b border-[#C6A45A]/18"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C6A45A]/18">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5D2A0] tracking-[0.02em] mb-2.5">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#FFFFFF] leading-[1.08] tracking-[-0.015em]">
              Six integrated capabilities to grow and streamline your business.
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.68] text-[#F5F0E4]/75 max-w-md">
            Browse all six disciplines below or pick one to inspect its full
            deliverables and sample preview.
          </p>
        </div>

        {/* Clean Single-Row Quick Jump Strip (Scrollable on Mobile) */}
        <div
          role="tablist"
          aria-label="Filter services"
          className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={focusedService === 'all'}
            onClick={() => onChangeFocusedService('all')}
            className={`px-3.5 py-2 rounded-[4px] text-xs sm:text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              focusedService === 'all'
                ? 'bg-[#C6A45A] text-[#05180D] border-[#C6A45A]'
                : 'bg-[#0B1F19]/60 text-[#F5F0E4]/82 border-[#C6A45A]/22 hover:border-[#C6A45A]/60 hover:text-[#FFFFFF]'
            }`}
          >
            All Services <span className="ml-1 opacity-75 tabular-nums">6</span>
          </button>

          {SERVICES.map((service) => {
            const isActive = focusedService === service.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeFocusedService(service.id)}
                className={`px-3.5 py-2 rounded-[4px] text-xs sm:text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#C6A45A] text-[#05180D] border-[#C6A45A]'
                    : 'bg-[#0B1F19]/60 text-[#F5F0E4]/80 border-[#C6A45A]/20 hover:border-[#C6A45A]/60 hover:text-[#FFFFFF]'
                }`}
              >
                {service.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Focused Single-Service Spotlight View (opened from Header Dropdown or Tab) */}
        {spotlightItem ? (
          <div className="mt-8 bg-[#15382D] border border-[#C6A45A]/45 rounded-[6px] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Dual Visual Column */}
              <div className="lg:col-span-6 relative bg-[#0B1F19] aspect-[4/3] lg:aspect-auto lg:min-h-[400px] border-b lg:border-b-0 lg:border-r border-[#C6A45A]/20 overflow-hidden">
                {sampleMode[spotlightItem.id] ? (
                  <ServiceSampleSpecimen serviceId={spotlightItem.id} />
                ) : (
                  <ResilientImage
                    src={SERVICE_MEDIA[spotlightItem.id].src}
                    alt={SERVICE_MEDIA[spotlightItem.id].alt}
                    fallbackTitle={spotlightItem.shortTitle}
                    className="w-full h-full"
                  />
                )}

                <div
                  role="group"
                  aria-label={`Switch visual view for ${spotlightItem.shortTitle}`}
                  className="absolute top-4 right-4 z-10 inline-flex items-center bg-[#0B1F19]/92 backdrop-blur-sm border border-[#C6A45A]/40 rounded-[4px] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setCardView(spotlightItem.id, false)}
                    aria-pressed={!sampleMode[spotlightItem.id]}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] text-xs font-medium transition-colors cursor-pointer ${
                      !sampleMode[spotlightItem.id]
                        ? 'bg-[#C6A45A] text-[#05180D]'
                        : 'text-[#F5F0E4]/82 hover:text-[#FFFFFF]'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardView(spotlightItem.id, true)}
                    aria-pressed={Boolean(sampleMode[spotlightItem.id])}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] text-xs font-medium transition-colors cursor-pointer ${
                      sampleMode[spotlightItem.id]
                        ? 'bg-[#C6A45A] text-[#05180D]'
                        : 'text-[#F5F0E4]/82 hover:text-[#FFFFFF]'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Sample</span>
                  </button>
                </div>
              </div>

              {/* Right Full Details Column */}
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#E5D2A0] tabular-nums">
                      Service {spotlightItem.number.replace('.', '')} of 06
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeFocusedService('all')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F0E4]/75 hover:text-[#F8D97B] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>All services</span>
                    </button>
                  </div>

                  <h3 className="mt-4 font-display text-3xl sm:text-4xl font-medium text-[#FFFFFF] leading-[1.12]">
                    {spotlightItem.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.72] text-[#F5F0E4]/84">
                    {spotlightItem.summary}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#C6A45A]/18">
                    <p className="text-xs font-semibold text-[#E5D2A0] mb-3">
                      What’s included
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#F5F0E4]/88">
                      {spotlightItem.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#E8C15D] shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 text-xs text-[#F5F0E4]/68">
                    Best suited for: {spotlightItem.idealFor}
                  </p>

                  {spotlightItem.id === 'youtube-strategy' && (
                    <div className="mt-6 rounded-[4px] bg-[#0B1F19] border border-[#C6A45A]/35 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold text-[#E5D2A0]">
                          Featured Visual Samples ({YOUTUBE_VISUAL_SAMPLES.length})
                        </p>
                        <button
                          type="button"
                          onClick={() => onOpenYouTubeSample(0)}
                          className="text-[11px] font-medium text-[#F5F0E4]/78 hover:text-[#F8D97B] transition-colors cursor-pointer"
                        >
                          Open gallery →
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {YOUTUBE_VISUAL_SAMPLES.map((sample, idx) => (
                          <button
                            key={sample.id}
                            type="button"
                            onClick={() => onOpenYouTubeSample(idx)}
                            className="group text-left rounded-[3px] overflow-hidden border border-[#C6A45A]/25 hover:border-[#F1CD6C] transition-colors bg-[#050E0A] cursor-pointer"
                          >
                            <div className="aspect-video w-full overflow-hidden">
                              <img
                                src={sample.src}
                                alt={sample.alt}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                              />
                            </div>
                            <span className="block px-2 py-1.5 text-[10px] text-[#E5D2A0] truncate bg-[#102C23]">
                              {sample.label.replace(/^0\d · /, '')}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {spotlightItem.id === 'ghostwriting' && (
                    <div className="mt-6 rounded-[4px] bg-[#0B1F19] border border-[#C6A45A]/35 p-4 space-y-3">
                      <p className="text-[11px] font-semibold text-[#E5D2A0]">
                        Featured Writing Samples (PDF)
                      </p>
                      <div className="divide-y divide-[#C6A45A]/15">
                        <div className="pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-[1.08rem] text-[#FFFFFF] leading-snug truncate">
                              Freedom Is Not Free
                            </p>
                            <p className="text-[11px] text-[#F5F0E4]/65">
                              Nonfiction · {GHOSTWRITING_PDF_SAMPLE.pageCount}-page PDF ·{' '}
                              {GHOSTWRITING_PDF_SAMPLE.unitLabel} · {GHOSTWRITING_PDF_SAMPLE.author}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample('sample-ghostwriting-freedom')
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-[#176B4D] text-[#FFFFFF] hover:bg-[#C6A45A] hover:text-[#05180D] transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Read</span>
                            </button>
                            <a
                              href={GHOSTWRITING_PDF_SAMPLE.url}
                              download={GHOSTWRITING_PDF_SAMPLE.fileName}
                              aria-label="Download Freedom Is Not Free PDF sample"
                              className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#C6A45A]/35 text-[#E5D2A0] hover:border-[#E5D2A0] hover:text-[#FFFFFF] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-[1.08rem] text-[#FFFFFF] leading-snug truncate">
                              The Hollow Sky
                            </p>
                            <p className="text-[11px] text-[#F5F0E4]/65">
                              Fantasy Horror Fiction · {HOLLOW_SKY_PDF_SAMPLE.pageCount}-page PDF ·{' '}
                              {HOLLOW_SKY_PDF_SAMPLE.unitLabel}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample('sample-ghostwriting-hollow-sky')
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-[#176B4D] text-[#FFFFFF] hover:bg-[#C6A45A] hover:text-[#05180D] transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Read</span>
                            </button>
                            <a
                              href={HOLLOW_SKY_PDF_SAMPLE.url}
                              download={HOLLOW_SKY_PDF_SAMPLE.fileName}
                              aria-label="Download The Hollow Sky PDF samples"
                              className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#C6A45A]/35 text-[#E5D2A0] hover:border-[#E5D2A0] hover:text-[#FFFFFF] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-[1.08rem] text-[#FFFFFF] leading-snug truncate">
                              Power Is Taken
                            </p>
                            <p className="text-[11px] text-[#F5F0E4]/65">
                              Leadership &amp; Growth Essay · {POWER_IS_TAKEN_PDF_SAMPLE.pageCount}-page PDF ·{' '}
                              {POWER_IS_TAKEN_PDF_SAMPLE.unitLabel}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample('sample-ghostwriting-power-taken')
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-[#176B4D] text-[#FFFFFF] hover:bg-[#C6A45A] hover:text-[#05180D] transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Read</span>
                            </button>
                            <a
                              href={POWER_IS_TAKEN_PDF_SAMPLE.url}
                              download={POWER_IS_TAKEN_PDF_SAMPLE.fileName}
                              aria-label="Download Power Is Taken PDF essay sample"
                              className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#C6A45A]/35 text-[#E5D2A0] hover:border-[#E5D2A0] hover:text-[#FFFFFF] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-[1.08rem] text-[#FFFFFF] leading-snug truncate">
                              Nonprofit Marketing Collateral
                            </p>
                            <p className="text-[11px] text-[#F5F0E4]/65">
                              Nursey Foundation Copy · {NONPROFIT_COLLATERAL_PDF_SAMPLE.pageCount}-page PDF ·{' '}
                              {NONPROFIT_COLLATERAL_PDF_SAMPLE.unitLabel}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample(
                                  'sample-ghostwriting-nonprofit-collateral'
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-[#176B4D] text-[#FFFFFF] hover:bg-[#C6A45A] hover:text-[#05180D] transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Read</span>
                            </button>
                            <a
                              href={NONPROFIT_COLLATERAL_PDF_SAMPLE.url}
                              download={NONPROFIT_COLLATERAL_PDF_SAMPLE.fileName}
                              aria-label="Download Nonprofit Marketing Collateral PDF sample"
                              className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#C6A45A]/35 text-[#E5D2A0] hover:border-[#E5D2A0] hover:text-[#FFFFFF] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-[1.08rem] text-[#FFFFFF] leading-snug truncate">
                              What the Dark Wears
                            </p>
                            <p className="text-[11px] text-[#F5F0E4]/65">
                              Fiction · {WHAT_THE_DARK_WEARS_PDF_SAMPLE.pageCount}-page PDF ·{' '}
                              {WHAT_THE_DARK_WEARS_PDF_SAMPLE.unitLabel}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample(
                                  'sample-ghostwriting-what-the-dark-wears'
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-[#176B4D] text-[#FFFFFF] hover:bg-[#C6A45A] hover:text-[#05180D] transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Read</span>
                            </button>
                            <a
                              href={WHAT_THE_DARK_WEARS_PDF_SAMPLE.url}
                              download={WHAT_THE_DARK_WEARS_PDF_SAMPLE.fileName}
                              aria-label="Download What the Dark Wears sample chapter PDF"
                              className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#C6A45A]/35 text-[#E5D2A0] hover:border-[#E5D2A0] hover:text-[#FFFFFF] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#C6A45A]/18">
                  <button
                    type="button"
                    onClick={() => onSelectService(spotlightItem.id)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] text-sm font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{spotlightItem.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setCardView(spotlightItem.id, !sampleMode[spotlightItem.id])
                    }
                    className="px-4 py-3 rounded-[6px] text-sm font-medium text-[#F5F0E4] border border-[#C6A45A]/35 hover:border-[#E5D2A0] hover:text-[#E5D2A0] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {sampleMode[spotlightItem.id]
                      ? 'View Studio Photo'
                      : 'Preview Sample Artifact'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Balanced, Scannable 3×2 All-Services Grid */
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const media = SERVICE_MEDIA[service.id];
              const isSample = Boolean(sampleMode[service.id]);

              return (
                <article
                  key={service.id}
                  id={`service-${service.id}`}
                  className="group flex flex-col justify-between bg-[#15382D] border border-[#C6A45A]/22 hover:border-[#C6A45A] rounded-[4px] transition-colors duration-200 overflow-hidden"
                >
                  <div>
                    {/* Visual Frame */}
                    <div className="relative aspect-[16/10] w-full bg-[#0B1F19] overflow-hidden">
                      {isSample ? (
                        <ServiceSampleSpecimen serviceId={service.id} />
                      ) : (
                        <>
                          <ResilientImage
                            src={media.src}
                            alt={media.alt}
                            fallbackTitle={service.shortTitle}
                            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F19]/65 via-transparent to-transparent"
                          />
                        </>
                      )}

                      {/* Compact View Switcher */}
                      <div
                        role="group"
                        aria-label={`Switch visual view for ${service.shortTitle}`}
                        className="absolute top-2.5 right-2.5 z-10 inline-flex items-center bg-[#0B1F19]/88 backdrop-blur-sm border border-[#C6A45A]/35 rounded-[3px] p-0.5"
                      >
                        <button
                          type="button"
                          onClick={() => setCardView(service.id, false)}
                          aria-pressed={!isSample}
                          className={`px-2 py-0.5 rounded-[2px] text-[10.5px] font-medium transition-colors cursor-pointer ${
                            !isSample
                              ? 'bg-[#C6A45A] text-[#05180D]'
                              : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                          }`}
                        >
                          Photo
                        </button>
                        <button
                          type="button"
                          onClick={() => setCardView(service.id, true)}
                          aria-pressed={isSample}
                          className={`px-2 py-0.5 rounded-[2px] text-[10.5px] font-medium transition-colors cursor-pointer ${
                            isSample
                              ? 'bg-[#C6A45A] text-[#05180D]'
                              : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                          }`}
                        >
                          Sample
                        </button>
                      </div>
                    </div>

                    {/* Clean Minimal Text Body */}
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3 text-[#E5D2A0]">
                        <span className="font-display text-lg tabular-nums">
                          {service.number}
                        </span>
                        <Icon className="w-4 h-4 text-[#C6A45A]" strokeWidth={1.65} />
                      </div>

                      <h3 className="mt-2.5 font-display text-[1.45rem] font-medium text-[#FFFFFF] leading-[1.2] group-hover:text-[#F5D372] transition-colors">
                        <button
                          type="button"
                          onClick={() => onChangeFocusedService(service.id)}
                          className="text-left cursor-pointer"
                        >
                          {service.title}
                        </button>
                      </h3>

                      <p className="mt-3 text-sm leading-[1.65] text-[#F5F0E4]/78">
                        {service.summary}
                      </p>

                      <p className="mt-4 text-xs text-[#E5D2A0]/78 leading-relaxed">
                        {service.deliverables.join(' · ')}
                      </p>

                      {service.id === 'youtube-strategy' && (
                        <div className="mt-4 pt-3.5 border-t border-[#C6A45A]/15 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-[#E5D2A0]">
                              3 Script &amp; Thumbnail Samples
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenYouTubeSample(0)}
                              className="text-[11px] text-[#F5F0E4]/75 hover:text-[#F8D97B] transition-colors cursor-pointer"
                            >
                              View all →
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {YOUTUBE_VISUAL_SAMPLES.map((sample, idx) => (
                              <button
                                key={sample.id}
                                type="button"
                                onClick={() => onOpenYouTubeSample(idx)}
                                aria-label={`Inspect ${sample.title}`}
                                className="group aspect-video rounded-[3px] overflow-hidden border border-[#C6A45A]/28 hover:border-[#F1CD6C] transition-colors bg-[#050E0A] cursor-pointer"
                              >
                                <img
                                  src={sample.src}
                                  alt={sample.alt}
                                  loading="lazy"
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.id === 'ghostwriting' && (
                        <div className="mt-4 pt-3.5 border-t border-[#C6A45A]/15 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample('sample-ghostwriting-freedom')
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors truncate cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#C6A45A] shrink-0" />
                              <span className="truncate">
                                Freedom Is Not Free · Nonfiction (27p)
                              </span>
                            </button>
                            <a
                              href={GHOSTWRITING_PDF_SAMPLE.url}
                              download={GHOSTWRITING_PDF_SAMPLE.fileName}
                              aria-label="Download Freedom Is Not Free PDF sample"
                              className="inline-flex items-center gap-1 text-[11px] text-[#F5F0E4]/70 hover:text-[#F8D97B] transition-colors shrink-0"
                            >
                              <Download className="w-3 h-3" />
                              <span>PDF</span>
                            </a>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample('sample-ghostwriting-hollow-sky')
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors truncate cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#C6A45A] shrink-0" />
                              <span className="truncate">
                                The Hollow Sky · Fiction (9p)
                              </span>
                            </button>
                            <a
                              href={HOLLOW_SKY_PDF_SAMPLE.url}
                              download={HOLLOW_SKY_PDF_SAMPLE.fileName}
                              aria-label="Download The Hollow Sky PDF samples"
                              className="inline-flex items-center gap-1 text-[11px] text-[#F5F0E4]/70 hover:text-[#F8D97B] transition-colors shrink-0"
                            >
                              <Download className="w-3 h-3" />
                              <span>PDF</span>
                            </a>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample('sample-ghostwriting-power-taken')
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors truncate cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#C6A45A] shrink-0" />
                              <span className="truncate">
                                Power Is Taken · Essay (5p)
                              </span>
                            </button>
                            <a
                              href={POWER_IS_TAKEN_PDF_SAMPLE.url}
                              download={POWER_IS_TAKEN_PDF_SAMPLE.fileName}
                              aria-label="Download Power Is Taken PDF essay sample"
                              className="inline-flex items-center gap-1 text-[11px] text-[#F5F0E4]/70 hover:text-[#F8D97B] transition-colors shrink-0"
                            >
                              <Download className="w-3 h-3" />
                              <span>PDF</span>
                            </a>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample(
                                  'sample-ghostwriting-nonprofit-collateral'
                                )
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors truncate cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#C6A45A] shrink-0" />
                              <span className="truncate">
                                Nonprofit Collateral · Copy (6p)
                              </span>
                            </button>
                            <a
                              href={NONPROFIT_COLLATERAL_PDF_SAMPLE.url}
                              download={NONPROFIT_COLLATERAL_PDF_SAMPLE.fileName}
                              aria-label="Download Nonprofit Marketing Collateral PDF sample"
                              className="inline-flex items-center gap-1 text-[11px] text-[#F5F0E4]/70 hover:text-[#F8D97B] transition-colors shrink-0"
                            >
                              <Download className="w-3 h-3" />
                              <span>PDF</span>
                            </a>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenGhostwritingSample(
                                  'sample-ghostwriting-what-the-dark-wears'
                                )
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors truncate cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#C6A45A] shrink-0" />
                              <span className="truncate">
                                What the Dark Wears · Ch. 1 (4p)
                              </span>
                            </button>
                            <a
                              href={WHAT_THE_DARK_WEARS_PDF_SAMPLE.url}
                              download={WHAT_THE_DARK_WEARS_PDF_SAMPLE.fileName}
                              aria-label="Download What the Dark Wears sample chapter PDF"
                              className="inline-flex items-center gap-1 text-[11px] text-[#F5F0E4]/70 hover:text-[#F8D97B] transition-colors shrink-0"
                            >
                              <Download className="w-3 h-3" />
                              <span>PDF</span>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Single Clean Bottom Action Bar */}
                  <div className="px-6 py-4 border-t border-[#C6A45A]/15 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#F5D372] hover:text-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A45A]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onChangeFocusedService(service.id)}
                      className="text-xs text-[#F5F0E4]/65 hover:text-[#E5D2A0] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
