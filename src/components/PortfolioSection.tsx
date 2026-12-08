import { useMemo, useState } from 'react';
import { ArrowUpRight, FileText, Image as ImageIcon, Info } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import {
  AutomationBlueprintVisual,
  EmailLifecycleVisual,
} from './PortfolioVisuals';
import { ServiceSampleSpecimen } from './DemonstrativeVisuals';

interface PortfolioSectionProps {
  onOpenProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onOpenProject }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');
  const [cardMode, setCardMode] = useState<Record<string, 'photo' | 'sample'>>({});

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter(
      (project) => project.category === selectedCategory
    );
  }, [selectedCategory]);

  const countForCategory = (category: PortfolioCategory) => {
    if (category === 'All') return PORTFOLIO_PROJECTS.length;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === category).length;
  };

  const getMode = (project: PortfolioProject): 'photo' | 'sample' => {
    if (cardMode[project.id]) return cardMode[project.id];
    return project.pdfAttachment || project.visualSamples ? 'sample' : 'photo';
  };

  return (
    <section
      id="portfolio"
      className="bg-[#F5F0E4] text-[#102C23] py-20 md:py-24 border-b border-[#102C23]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-9 border-b border-[#102C23]/12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#176B4D] tracking-[0.02em] mb-3">
              Portfolio &amp; Projects
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#102C23] leading-[1.08] tracking-[-0.015em]">
              Selected demonstration concepts across every discipline.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-start gap-2.5 text-[13px] text-[#102C23]/78 leading-relaxed rounded-[4px] bg-[#EFE8D8]/70 border border-[#102C23]/10 px-4 py-3.5">
              <Info
                className="w-4 h-4 text-[#C6A45A] shrink-0 mt-0.5"
                strokeWidth={1.8}
              />
              <p>
                <strong className="font-semibold text-[#102C23]">
                  Portfolio note:
                </strong>{' '}
                Entries are clearly labelled as either original writing samples
                (including downloadable PDF manuscripts) or studio demonstration
                concepts. We never fabricate client testimonials or metrics.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Controls — Single-Row Scrollable on Mobile */}
        <div
          role="tablist"
          aria-label="Filter portfolio demonstrations by category"
          className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count = countForCategory(category);
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-[4px] text-xs sm:text-[13px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#102C23] text-[#E5D2A0] border-[#102C23]'
                    : 'bg-[#FFFFFF] text-[#102C23]/78 border-[#102C23]/12 hover:border-[#C6A45A] hover:text-[#102C23]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 tabular-nums ${
                    isActive ? 'text-[#E5D2A0]/75' : 'text-[#102C23]/45'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredProjects.map((project) => {
            const mode = getMode(project);

            return (
              <article
                key={project.id}
                className="group flex flex-col rounded-[4px] overflow-hidden bg-[#FFFFFF] border border-[#102C23]/12 hover:border-[#C6A45A] transition-colors duration-200"
              >
                {/* Visual Frame with Photo / Sample Toggle */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#102C23]">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Inspect demonstration concept: ${project.title}`}
                    className="w-full h-full text-left cursor-pointer block"
                  >
                    {mode === 'photo' && project.image ? (
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        fallbackSubtitle={project.category}
                        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : project.visualType === 'automation-blueprint' ? (
                      <AutomationBlueprintVisual compact />
                    ) : project.visualType === 'email-lifecycle' ? (
                      <EmailLifecycleVisual compact />
                    ) : (
                      <ServiceSampleSpecimen
                        serviceId={project.serviceId}
                        variant={
                          project.id === 'sample-ghostwriting-hollow-sky'
                            ? 'hollow-sky'
                            : project.id === 'sample-ghostwriting-power-taken'
                              ? 'power-taken'
                              : project.id ===
                                  'sample-ghostwriting-nonprofit-collateral'
                                ? 'nonprofit-collateral'
                                : project.id ===
                                    'sample-ghostwriting-what-the-dark-wears'
                                  ? 'what-the-dark-wears'
                                  : project.id === 'demo-ghostwriting-monograph'
                                    ? 'monograph'
                                    : project.id === 'demo-youtube-northfield'
                                      ? 'youtube-northfield'
                                      : project.id === 'sample-youtube-visual-reel'
                                        ? 'youtube-gallery'
                                        : 'freedom'
                        }
                      />
                    )}
                  </button>

                  {/* Top-Right Compact View Switcher */}
                  <div
                    role="group"
                    aria-label={`Switch visual mode for ${project.title}`}
                    className="absolute top-3 right-3 z-10 inline-flex items-center rounded-[3px] bg-[#0B1F19]/90 backdrop-blur-sm border border-[#C6A45A]/35 p-0.5"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardMode((prev) => ({ ...prev, [project.id]: 'photo' }));
                      }}
                      aria-pressed={mode === 'photo'}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        mode === 'photo'
                          ? 'bg-[#C6A45A] text-[#102C23]'
                          : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                      }`}
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardMode((prev) => ({ ...prev, [project.id]: 'sample' }));
                      }}
                      aria-pressed={mode === 'sample'}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        mode === 'sample'
                          ? 'bg-[#C6A45A] text-[#102C23]'
                          : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                      }`}
                    >
                      <FileText className="w-3 h-3" />
                      <span>Sample</span>
                    </button>
                  </div>
                </div>

                {/* Editorial Card Copy */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Quiet Unboxed Metadata (Zero Pills) */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#176B4D] font-medium">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="text-[#C6A45A]">
                        ·
                      </span>
                      <span className="text-[#102C23]/60">
                        {project.isOriginalSample
                          ? project.visualSamples
                            ? 'Original Visual Samples'
                            : 'Original Writing Sample'
                          : 'Demonstration Concept'}
                      </span>
                      <span aria-hidden="true" className="text-[#C6A45A]">
                        ·
                      </span>
                      <span className="text-[#102C23]/60 tabular-nums">
                        {project.pdfAttachment
                          ? `${project.pdfAttachment.pageCount}-Page PDF`
                          : project.visualSamples
                            ? `${project.visualSamples.length} Visuals`
                            : project.year}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-[1.65rem] sm:text-[1.8rem] font-medium text-[#102C23] leading-[1.14] group-hover:text-[#176B4D] transition-colors">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="text-left cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.65] text-[#102C23]/76">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#102C23]/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#102C23]/60 truncate">
                      {project.scopeLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102C23] group-hover:text-[#176B4D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {project.pdfAttachment
                          ? 'Read Sample PDF'
                          : project.visualSamples
                            ? 'Inspect 3 Visuals'
                            : 'Inspect Concept'}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#C6A45A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
