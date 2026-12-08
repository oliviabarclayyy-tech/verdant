import { ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onStartProject: () => void;
}

const STUDIO_PRINCIPLES = [
  {
    thumb: STUDIO_IMAGES.salesStrategy,
    thumbAlt: 'Two strategists seated at an oak table reviewing printed layouts with a pencil',
    number: '01.',
    title: 'Commercial Strategy First',
    body: 'Every website, email flow, or script starts with the business objective behind it—how you attract the right buyers, clarify your offer, and earn long-term trust.',
  },
  {
    thumb: STUDIO_IMAGES.automationHub,
    thumbAlt: 'Operations consultant documenting calm studio workflows in a leather journal',
    number: '02.',
    title: 'Systems That Free Your Time',
    body: 'Manual follow-ups and disconnected software slow good teams down. We design clean, documented workflows that handle routine operations reliably in the background.',
  },
  {
    thumb: STUDIO_IMAGES.whyUsCraft,
    thumbAlt: 'Close-up of fluted dark green oak, satin brass strip, and honed travertine stone',
    number: '03.',
    title: 'Editorial Craft & Restraint',
    body: 'Credibility comes from clarity, not noise. We pair calm visual design with plain-spoken, persuasive writing so your brand commands attention effortlessly.',
  },
] as const;

export function AboutSection({ onStartProject }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#F5F0E4] text-[#102C23] py-20 md:py-24 border-b border-[#102C23]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Image Gallery Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-[4px] overflow-hidden border border-[#102C23]/12 bg-[#102C23]">
              <ResilientImage
                src={STUDIO_IMAGES.about}
                alt="Minimalist executive strategist workspace with forest green linen notebook, brushed brass pen, dark laptop, and espresso cup on warm travertine stone"
                fallbackTitle="About Verdant Studio"
                fallbackSubtitle="Strategy · Automation · Creative Craft"
                className="w-full h-full"
              />
            </div>

            {/* Companion Studio Visual Strip */}
            <div className="grid grid-cols-2 gap-3.5">
              <figure>
                <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-[#102C23]/12 bg-[#102C23]">
                  <ResilientImage
                    src={STUDIO_IMAGES.hero}
                    alt="Verdant Studio architectural boardroom with forest green wood paneling and sunlit travertine table"
                    fallbackTitle="Strategy Room"
                    className="w-full h-full"
                  />
                </div>
                <figcaption className="pt-2 text-[11.5px] text-[#102C23]/70">
                  Strategy &amp; Advisory
                </figcaption>
              </figure>
              <figure>
                <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-[#102C23]/12 bg-[#102C23]">
                  <ResilientImage
                    src={STUDIO_IMAGES.processHandover}
                    alt="Hand resting on a cloth-bound forest green presentation binder tied with linen ribbon beside espresso and reading glasses"
                    fallbackTitle="Systems Handover"
                    className="w-full h-full"
                  />
                </div>
                <figcaption className="pt-2 text-[11.5px] text-[#102C23]/70">
                  Documented Delivery
                </figcaption>
              </figure>
            </div>

            <div className="flex items-center justify-between text-xs text-[#102C23]/65 border-t border-[#102C23]/12 pt-3">
              <span>Verdant Studio Practice</span>
              <span>Independent · Worldwide</span>
            </div>
          </div>

          {/* Right Narrative & Core Principles with 35mm Documentary Thumbnails */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#176B4D] tracking-[0.02em] mb-3">
                About Verdant Studio
              </p>

              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#102C23] leading-[1.08] tracking-[-0.015em] max-w-2xl">
                A multidisciplinary studio built for businesses ready to grow
                with intention.
              </h2>

              <div className="mt-7 space-y-4 text-[15px] md:text-base leading-[1.72] text-[#102C23]/80 max-w-[64ch]">
                <p>
                  Verdant Studio is a digital growth, automation, and creative
                  solutions studio helping ambitious companies attract better
                  customers, strengthen their online presence, and operate with
                  greater efficiency.
                </p>
                <p>
                  Too many businesses are forced to stitch together separate
                  designers, developers, email marketers, automation specialists,
                  and writers—resulting in slow handoffs and a fragmented brand
                  voice. We bring those six interconnected capabilities together
                  inside one disciplined, senior-led studio.
                </p>
              </div>
            </div>

            {/* Clean Hairline-Separated Principles paired with Editorial Photography */}
            <div className="mt-9 divide-y divide-[#102C23]/12 border-y border-[#102C23]/12">
              {STUDIO_PRINCIPLES.map((principle) => (
                <div
                  key={principle.number}
                  className="py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5"
                >
                  <div className="w-24 h-16 shrink-0 rounded-[3px] overflow-hidden border border-[#102C23]/12 bg-[#102C23]">
                    <ResilientImage
                      src={principle.thumb}
                      alt={principle.thumbAlt}
                      fallbackTitle={principle.number}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-lg font-semibold text-[#C6A45A] tabular-nums">
                        {principle.number}
                      </span>
                      <h3 className="font-sans text-[15px] font-semibold text-[#102C23]">
                        {principle.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-[1.65] text-[#102C23]/75">
                      {principle.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-[13px] text-[#102C23]/70">
                <span>Professionalism</span>
                <span aria-hidden="true">·</span>
                <span>Innovation</span>
                <span aria-hidden="true">·</span>
                <span>Trust</span>
                <span aria-hidden="true">·</span>
                <span>Measurable Delivery</span>
              </div>
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#102C23] border-b border-[#C6A45A] pb-1 hover:text-[#176B4D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Schedule an introductory conversation</span>
                <ArrowRight className="w-4 h-4 text-[#C6A45A]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
