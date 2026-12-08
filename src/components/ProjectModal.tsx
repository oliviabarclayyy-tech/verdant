import { useEffect } from 'react';
import { ArrowRight, Check, Info, X } from 'lucide-react';
import type { PortfolioProject, ServiceId } from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import {
  AutomationBlueprintVisual,
  EmailLifecycleVisual,
} from './PortfolioVisuals';
import { ProjectInteractiveSpecimen } from './DemonstrativeVisuals';

interface ProjectModalProps {
  project: PortfolioProject | null;
  initialVisualIndex?: number;
  onClose: () => void;
  onRequestSimilar: (serviceId: ServiceId, projectTitle: string) => void;
}

export function ProjectModal({
  project,
  initialVisualIndex = 0,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#0B1F19]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[6px] bg-[#F5F0E4] text-[#102C23] border border-[#C6A45A]/45 shadow-2xl"
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#102C23] text-[#F5F0E4] border-b border-[#C6A45A]/30">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#E5D2A0]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>
              {project.isOriginalSample
                ? project.visualSamples
                  ? 'Original Visual Samples'
                  : 'Original Writing Sample'
                : 'Demonstration Concept'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {project.pdfAttachment
                ? `${project.pdfAttachment.pageCount} Pages · ${project.year}`
                : project.visualSamples
                  ? `${project.visualSamples.length} Widescreen Frames`
                  : project.year}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-[#C6A45A]/35 text-[#F5F0E4] hover:bg-[#C6A45A] hover:text-[#102C23] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media Visual (omitted for multi-frame visual galleries so the full 16:9 interactive stage appears right at the top) */}
        {!project.visualSamples && (
          <div className="w-full aspect-[16/9] bg-[#102C23] border-b border-[#102C23]/15 overflow-hidden">
            {project.image ? (
              <ResilientImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                fallbackSubtitle={project.category}
                className="w-full h-full"
              />
            ) : project.visualType === 'automation-blueprint' ? (
              <AutomationBlueprintVisual />
            ) : (
              <EmailLifecycleVisual />
            )}
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 sm:p-10 space-y-8">
          {/* Title & Disclaimer */}
          <div>
            <p className="text-xs font-medium text-[#176B4D]">
              {project.brandConcept}
            </p>
            <h2
              id="project-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-medium text-[#102C23] leading-[1.08]"
            >
              {project.title}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#102C23]/82 max-w-[68ch]">
              {project.summary}
            </p>

            <div className="mt-5 flex items-start gap-2.5 text-xs text-[#102C23]/75 rounded-[4px] bg-[#EFE8D8]/75 border border-[#102C23]/10 px-4 py-3">
              <Info className="w-4 h-4 text-[#C6A45A] shrink-0 mt-0.5" />
              <span>
                {project.isOriginalSample && project.pdfAttachment
                  ? `This is an authentic, original ${project.pdfAttachment.pageCount}-page writing sample${
                      project.pdfAttachment.author
                        ? ` by ${project.pdfAttachment.author}`
                        : ''
                    }${
                      project.pdfAttachment.date
                        ? ` (${project.pdfAttachment.date})`
                        : ''
                    }, published here to showcase Verdant Studio’s structure, tone, and editorial craft.${
                      project.pdfAttachment.availabilityNote
                        ? ` ${project.pdfAttachment.availabilityNote}`
                        : ''
                    }`
                  : project.isOriginalSample && project.visualSamples
                    ? `These ${project.visualSamples.length} widescreen visuals showcase Verdant Studio’s YouTube scriptwriting direction—covering thumbnail hook packaging, atmospheric documentary scene framing, and pre-production script drafting.`
                    : 'This entry is a self-initiated demonstration project created by Verdant Studio to showcase deliverable structure, craft, and strategy. No client names, testimonials, or historical revenue claims are implied.'}
              </span>
            </div>
          </div>

          {/* Interactive Demonstrative Specimen (Tailored per Category) */}
          <ProjectInteractiveSpecimen
            key={`${project.id}-${initialVisualIndex}`}
            projectId={project.id}
            initialIndex={initialVisualIndex}
          />

          {/* Scenario & Focus Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6 border-y border-[#102C23]/15">
            <div>
              <h3 className="font-sans text-sm font-semibold text-[#102C23]">
                {project.isOriginalSample
                  ? project.visualSamples
                    ? 'Visual Packaging Overview'
                    : 'Manuscript Overview'
                  : 'Demonstration Scenario'}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#102C23]/78">
                {project.scenario}
              </p>
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold text-[#102C23]">
                What This Sample Demonstrates
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#102C23]/78">
                {project.designFocus}
              </p>
            </div>
          </div>

          {/* Approach & Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7">
              <h3 className="font-display text-2xl font-medium text-[#102C23]">
                Strategic Approach
              </h3>
              <ol className="mt-4 space-y-3.5 text-sm leading-[1.68] text-[#102C23]/80">
                {project.approach.map((item, idx) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-display text-base font-semibold text-[#C6A45A] tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="md:col-span-5">
              <h3 className="font-display text-2xl font-medium text-[#102C23]">
                {project.isOriginalSample
                  ? 'Included in This Sample'
                  : 'Sample Deliverables'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#102C23]/80">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#176B4D] shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Structured Sample Preview */}
          {project.samplePreview && (
            <div className="rounded-[4px] bg-[#102C23] text-[#F5F0E4] p-6 sm:p-8 border border-[#C6A45A]/30">
              <h3 className="font-display text-2xl font-medium text-[#E5D2A0]">
                {project.samplePreview.heading}
              </h3>
              <div className="mt-5 divide-y divide-[#C6A45A]/20">
                {project.samplePreview.items.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#FFFFFF]">
                        {item.label}
                      </p>
                      {item.meta && (
                        <span className="text-xs text-[#E5D2A0]/80">
                          {item.meta}
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 text-sm leading-[1.7] text-[#F5F0E4]/82 ${
                        project.samplePreview?.type === 'excerpt'
                          ? 'font-display text-lg italic text-[#F5F0E4]/92'
                          : ''
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#102C23]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#102C23]/75">
              Want a tailored system built specifically for your brand?
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-[6px] text-sm font-medium text-[#102C23] border border-[#102C23]/22 hover:border-[#102C23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onRequestSimilar(project.serviceId, project.title)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] text-sm font-semibold bg-[#102C23] text-[#E5D2A0] hover:bg-[#176B4D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Similar Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
