import { Check } from 'lucide-react';
import { STUDIO_IMAGES } from '../config/siteConfig';

interface VisualProps {
  compact?: boolean;
}

/**
 * Tactile print-and-ledger style operational run log for the Kestrel Automation concept.
 * Uses real readable fields and realistic copy rather than abstract geometric node boxes.
 */
export function AutomationBlueprintVisual({ compact = false }: VisualProps) {
  const entries = [
    {
      time: '09:14',
      step: 'Website intake received',
      detail: 'H. Lindholm · Advisory Redesign brief validated',
      channel: 'Form Webhook',
    },
    {
      time: '09:14',
      step: 'Deal filed in CRM',
      detail: 'Matched company record, zero duplicate created',
      channel: 'HubSpot',
    },
    {
      time: '09:15',
      step: 'Personalised summary emailed',
      detail: 'Brief confirmation + discovery calendar link',
      channel: 'Automated Mail',
    },
    {
      time: '09:15',
      step: 'Partner brief posted',
      detail: 'Summary card assigned with 1-day reply SLA',
      channel: 'Slack #new-leads',
    },
  ];

  return (
    <div
      className={`w-full h-full bg-[#EFE8D8] text-[#102C23] flex flex-col justify-between ${
        compact ? 'p-4 sm:p-5' : 'p-7 sm:p-9'
      }`}
    >
      <div className="bg-[#FFFFFF] border border-[#102C23]/15 shadow-sm flex flex-col h-full justify-between overflow-hidden">
        {/* Document Header */}
        <div className="bg-[#102C23] text-[#F5F0E4] px-4 py-3 flex items-center justify-between border-b border-[#C6A45A]/40">
          <div>
            <p className="font-display text-sm sm:text-base leading-none text-[#FFFFFF]">
              Kestrel Advisory · Intake Run Sheet
            </p>
            <p className="text-[10px] text-[#E5D2A0]/80 mt-1">
              Sample documented workflow handoff
            </p>
          </div>
          <span className="text-[10px] text-[#E5D2A0] tabular-nums">
            SOP v1 · Demo
          </span>
        </div>

        {/* Ledger Rows */}
        <div className="divide-y divide-[#102C23]/10 px-4 my-auto">
          {entries.map((entry) => (
            <div
              key={entry.step}
              className={`flex items-start justify-between gap-3 ${
                compact ? 'py-2.5' : 'py-3.5'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="mt-0.5 w-4 h-4 flex items-center justify-center bg-[#176B4D]/12 text-[#176B4D] shrink-0">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#102C23] truncate">
                    {entry.step}
                  </p>
                  <p className="text-[10.5px] text-[#102C23]/65 truncate">
                    {entry.detail}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-[10px] font-medium text-[#176B4D]">
                  {entry.channel}
                </span>
                <span className="block text-[9.5px] text-[#102C23]/50 tabular-nums">
                  {entry.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Rule */}
        <div className="bg-[#F5F0E4] px-4 py-2 border-t border-[#102C23]/12 flex items-center justify-between text-[10px] text-[#102C23]/65">
          <span>Sample record · Human approval before proposal send</span>
          <span className="font-medium text-[#102C23]">Logged</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial newsletter specimen embedding genuine natural-light photography
 * and authentic typeset copy for the Solstice Botanicals Klaviyo concept.
 */
export function EmailLifecycleVisual({ compact = false }: VisualProps) {
  return (
    <div
      className={`w-full h-full bg-[#15382D] flex flex-col justify-between ${
        compact ? 'p-4 sm:p-5' : 'p-7 sm:p-9'
      }`}
    >
      <div className="bg-[#F5F0E4] text-[#102C23] border border-[#C6A45A]/55 shadow-sm h-full flex flex-col justify-between overflow-hidden">
        {/* Email Masthead */}
        <div className="px-5 py-2.5 bg-[#102C23] text-[#F5F0E4] flex items-center justify-between border-b border-[#C6A45A]/35">
          <span className="font-display text-sm sm:text-base tracking-[0.03em] text-[#E5D2A0]">
            Solstice Botanicals
          </span>
          <span className="text-[10px] text-[#F5F0E4]/70 tabular-nums">
            Welcome 01 of 04 · Day 0
          </span>
        </div>

        {/* Editorial Split with Real Photography */}
        <div
          className={`grid grid-cols-12 gap-4 items-center flex-1 ${
            compact ? 'p-4' : 'p-6'
          }`}
        >
          <div className="col-span-5 h-full min-h-[120px] overflow-hidden border border-[#102C23]/12">
            <img
              src={STUDIO_IMAGES.about}
              alt="Overhead studio detail accompanying Solstice Botanicals sample email"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="col-span-7 space-y-2">
            <p className="text-[10px] text-[#176B4D] font-medium">
              Subject: Our guide to simpler rituals
            </p>
            <p
              className={`font-display text-[#102C23] leading-[1.12] ${
                compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              Formulated slowly for calmer daily routines.
            </p>
            <p className="text-[11px] text-[#102C23]/75 leading-relaxed line-clamp-3">
              Thank you for joining our journal. Explore seasonal small-batch
              blends bottled with transparent origin notes and plain guidance.
            </p>
            <span className="inline-block mt-1 px-3 py-1.5 bg-[#102C23] text-[#E5D2A0] text-[10px] font-medium">
              Read the Welcome Guide
            </span>
          </div>
        </div>

        {/* Bottom Unsubscribe / Meta Line */}
        <div className="px-5 py-2 border-t border-[#102C23]/12 flex items-center justify-between text-[9.5px] text-[#102C23]/55">
          <span>Sample Klaviyo HTML template · Readable on mobile</span>
          <span>Day 0 · 3 · 6 · 10</span>
        </div>
      </div>
    </div>
  );
}
