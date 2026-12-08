import { useState } from 'react';
import { Check, ChevronDown, Minus, ShieldCheck } from 'lucide-react';
import {
  COMPARISON_ROWS,
  FAQS,
  WHY_CHOOSE_PILLARS,
} from '../data/studioData';
import { STUDIO_IMAGES } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

const PILLAR_PHOTOS = [
  {
    src: STUDIO_IMAGES.hero,
    alt: 'Sunlit architectural studio room where strategy, engineering, and editorial disciplines meet',
  },
  {
    src: STUDIO_IMAGES.salesStrategy,
    alt: 'Two strategists seated face-to-face talking over printed project plans',
  },
  {
    src: STUDIO_IMAGES.webRedesign,
    alt: 'Hands carefully placing cotton paper stock, linen fabric, and solid brass swatches on walnut',
  },
  {
    src: STUDIO_IMAGES.processHandover,
    alt: 'Cloth-bound forest green presentation handbook tied with linen ribbon on a walnut desk',
  },
] as const;

export function WhyChooseUsSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="why-us"
      className="bg-[#F5F0E4] text-[#102C23] py-20 md:py-24 border-b border-[#102C23]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Row: Heading + Craftsmanship Photo + 4 Airy Photographic Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#176B4D] tracking-[0.02em] mb-3">
                Why Choose Us
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#102C23] leading-[1.08] tracking-[-0.015em]">
                Senior attention, connected systems, and honest expectations.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.72] text-[#102C23]/78 max-w-[46ch]">
                Businesses partner with Verdant Studio when they want a refined,
                commercial digital presence delivered reliably—without inflated
                agency retainers or the overhead of coordinating five separate
                vendors.
              </p>
            </div>

            {/* Architectural Craftsmanship Visual */}
            <figure>
              <div className="aspect-[16/9] rounded-[4px] overflow-hidden border border-[#102C23]/12 bg-[#102C23]">
                <ResilientImage
                  src={STUDIO_IMAGES.whyUsCraft}
                  alt="Macro architectural detail of brushed satin gold brass inlay joining dark forest green fluted oak wood and warm ivory travertine stone"
                  fallbackTitle="Built for Precision"
                  className="w-full h-full"
                />
              </div>
              <figcaption className="pt-2 flex items-center justify-between text-[11.5px] text-[#102C23]/65">
                <span>Precision detail &amp; lasting structure</span>
                <span>Studio Standard</span>
              </figcaption>
            </figure>

            {/* Studio Integrity Pledge */}
            <div className="p-6 rounded-[4px] bg-[#102C23] text-[#F5F0E4] border border-[#C6A45A]/30">
              <div className="flex items-center gap-2.5 text-[#E5D2A0] text-sm font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>Our Transparency Standard</span>
              </div>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#F5F0E4]/82">
                We earn trust through clear scopes, verifiable deliverables, and
                transparent demonstration work—never through fabricated reviews,
                exaggerated case-study claims, or lock-in contracts.
              </p>
            </div>
          </div>

          {/* 2x2 Airy Pillars Grid with 35mm Editorial Photography */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_PILLARS.map((pillar, index) => {
              const photo = PILLAR_PHOTOS[index] ?? PILLAR_PHOTOS[0];
              return (
                <div
                  key={pillar.number}
                  className="rounded-[4px] bg-[#FFFFFF] border border-[#102C23]/12 hover:border-[#C6A45A] transition-colors flex flex-col justify-between overflow-hidden"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#102C23]">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={pillar.title}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <span className="font-display text-lg font-semibold text-[#C6A45A] tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="mt-2 font-display text-[1.4rem] font-medium text-[#102C23] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#102C23]/75">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial Comparison Table */}
        <div className="mt-16 md:mt-20">
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#102C23] mb-6">
            How our studio model compares
          </h3>

          <div className="overflow-x-auto rounded-[4px] border border-[#102C23]/12 bg-[#FFFFFF]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#102C23]/12 bg-[#EFE8D8]/70">
                  <th className="py-4 px-6 text-xs font-semibold text-[#102C23]/70 w-[24%]">
                    Dimension
                  </th>
                  <th className="py-4 px-6 text-xs font-semibold bg-[#102C23] text-[#E5D2A0] w-[38%]">
                    Verdant Studio
                  </th>
                  <th className="py-4 px-6 text-xs font-semibold text-[#102C23]/65 w-[38%]">
                    Fragmented Setup
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102C23]/10 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="py-4 px-6 font-medium text-[#102C23]">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-6 bg-[#102C23]/[0.035] text-[#102C23] font-medium leading-relaxed">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 w-5 h-5 rounded-[3px] flex items-center justify-center border border-[#C6A45A] text-[#176B4D] bg-[#FFFFFF] shrink-0">
                          <Check className="w-3 h-3" strokeWidth={2.4} />
                        </span>
                        <span>{row.verdant}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-[#102C23]/65 leading-relaxed">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 w-5 h-5 rounded-[3px] flex items-center justify-center border border-[#102C23]/18 text-[#102C23]/45 shrink-0">
                          <Minus className="w-3 h-3" strokeWidth={2} />
                        </span>
                        <span>{row.typical}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Practical Frequently Asked Questions */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-14 border-t border-[#102C23]/12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm font-medium text-[#176B4D]">
              Common Questions
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#102C23] leading-[1.12]">
              Practical details before we begin.
            </h3>
            <p className="pt-1 text-sm leading-[1.68] text-[#102C23]/70 max-w-[34ch]">
              Clear written scopes, fixed milestone dates, and full account
              ownership agreed prior to kickoff.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#102C23]/12 border-y border-[#102C23]/12">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="font-sans text-[15px] sm:text-base font-semibold text-[#102C23] group-hover:text-[#176B4D] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C6A45A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm leading-[1.72] text-[#102C23]/78 max-w-[68ch]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
