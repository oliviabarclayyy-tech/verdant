import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';
import { STUDIO_IMAGES } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface ProcessSectionProps {
  onStartProject: () => void;
}

const PHASE_MEDIA = [
  {
    src: STUDIO_IMAGES.processDiscovery,
    alt: 'Sunlit consultation lounge with deep forest green walls, two cream boucle armchairs, round travertine table, and linen notebook',
    caption: 'Consultation & audit',
  },
  {
    src: STUDIO_IMAGES.webRedesign,
    alt: 'Senior designer hands arranging ivory paper stock swatches, deep emerald linen fabric, and brushed brass chip across a walnut table',
    caption: 'Direction, swatches & scope',
  },
  {
    src: STUDIO_IMAGES.webDev,
    alt: 'Designer typing calmly at a lived-in walnut desk beside an olive plant, spiral paper wireframes, and ceramic tea cup',
    caption: 'Focused build & iteration',
  },
  {
    src: STUDIO_IMAGES.processHandover,
    alt: 'Human hand resting on a thick forest green cloth presentation binder tied with linen ribbon next to espresso and reading glasses',
    caption: 'QA, handbook & handover',
  },
] as const;

export function ProcessSection({ onStartProject }: ProcessSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="bg-[#102C23] text-[#F5F0E4] py-20 md:py-24 border-b border-[#C6A45A]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 border-b border-[#C6A45A]/18">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#E5D2A0] tracking-[0.02em] mb-3">
              Our Process
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#FFFFFF] leading-[1.08] tracking-[-0.015em]">
              A calm, predictable path from first conversation to launch.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#F5F0E4]/80 max-w-md lg:ml-auto">
              Every project follows four clearly documented stages with explicit
              approval checkpoints, transparent dates, and direct communication
              throughout.
            </p>
          </div>
        </div>

        {/* Interactive Phase Cards Grid with Authentic Documentary Photography */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = activeIndex === index;
            const photo = PHASE_MEDIA[index] ?? PHASE_MEDIA[0];
            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                aria-pressed={isActive}
                className={`group flex flex-col justify-between rounded-[4px] border transition-colors duration-200 cursor-pointer overflow-hidden ${
                  isActive
                    ? 'bg-[#15382D] border-[#C6A45A]'
                    : 'bg-[#0B1F19]/60 border-[#C6A45A]/18 hover:border-[#C6A45A]/55'
                }`}
              >
                <div>
                  {/* Documentary Stage Photograph */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1E16]">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={step.title}
                      className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1E16]/75 via-transparent to-transparent"
                    />
                    <span className="pointer-events-none absolute bottom-2.5 left-3.5 text-[10.5px] text-[#E5D2A0]">
                      {photo.caption}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-2xl font-medium text-[#E5D2A0] tabular-nums">
                        {step.number}
                      </span>
                      <span className="text-[11.5px] text-[#F5F0E4]/60">
                        {step.cadence}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[1.45rem] font-medium text-[#FFFFFF] leading-[1.18]">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.65] text-[#F5F0E4]/78">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#C6A45A]/14">
                  <p className="text-xs font-medium text-[#E5D2A0] mb-2.5">
                    Stage outputs
                  </p>
                  <ul className="space-y-2 text-xs text-[#F5F0E4]/82 leading-relaxed">
                    {step.outputs.map((output) => (
                      <li key={output} className="flex items-start gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#C6A45A] shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet Bottom Prompt Bar */}
        <div className="mt-12 pt-8 border-t border-[#C6A45A]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#F5F0E4]/80">
            Have an upcoming deadline or phased rollout in mind? We tailor each
            milestone schedule before kickoff.
          </p>
          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] text-sm font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <span>Request a Project Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
