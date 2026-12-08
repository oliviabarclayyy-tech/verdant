import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Monitor,
  Play,
  Smartphone,
} from 'lucide-react';
import {
  GHOSTWRITING_PDF_SAMPLE,
  HOLLOW_SKY_PDF_SAMPLE,
  NONPROFIT_COLLATERAL_PDF_SAMPLE,
  POWER_IS_TAKEN_PDF_SAMPLE,
  WHAT_THE_DARK_WEARS_PDF_SAMPLE,
  YOUTUBE_VISUAL_SAMPLES,
  type ServiceId,
} from '../data/studioData';
import { STUDIO_IMAGES } from '../config/siteConfig';

const FREEDOM_CHAPTERS = [
  {
    id: 'intro',
    num: '01',
    title: 'Introduction: What Freedom Really Means',
    pages: 'pp. 1–2',
    excerpt:
      'Freedom is not the absence of responsibilities, duties or pressure. It is the power and ability to take charge of the responsibilities and pressures that come with our day-to-day activities. This simple idea changes how we think about almost everything: work, money, time, relationships and the future.',
    secondary:
      'Freedom is found less in having nothing to carry and more in being able to choose what we carry, and having the strength to carry it well.',
  },
  {
    id: 'responsibility',
    num: '02',
    title: 'Freedom and Responsibility',
    pages: 'pp. 3–5',
    excerpt:
      'Freedom and responsibility are not enemies; they are partners. The more freedom a person has to decide, the more that person has to answer for the decision. A passenger may complain about the route, but the driver must watch the road.',
    secondary:
      'Fault looks backward and asks who caused the situation. Responsibility looks forward and asks what can be done now, and by whom.',
  },
  {
    id: 'clarity',
    num: '05',
    title: 'Knowing the Freedom You Want',
    pages: 'pp. 9–12',
    excerpt:
      'It is important that we know the type of freedom we want. A traveller who has not chosen a destination cannot tell whether any road is leading closer to it. In the same way, someone who says "I want to be free" but cannot say free from what or free to do what may work very hard and still feel trapped.',
    secondary:
      'Includes the 7 dimensions of freedom and the comparative "A wish vs. A clearer aim" planning table.',
  },
  {
    id: 'financial',
    num: '06',
    title: 'Financial Freedom',
    pages: 'pp. 12–14',
    excerpt:
      'Financial freedom is the condition in which money serves our life instead of controlling it. It does not require unlimited wealth. It requires enough stability to meet needs, absorb reasonable shocks, plan for the future and make decisions without every choice being dictated by the next payment.',
    secondary:
      'Covers delayed gratification, saving first, budgeting with irregular income, careful borrowing, and avoiding fraud.',
  },
  {
    id: 'mind',
    num: '08',
    title: 'Freedom of the Mind',
    pages: 'pp. 17–19',
    excerpt:
      'A person may have money and open days and still not feel free. Fear, envy, shame, bitterness or the constant need for approval can govern life as firmly as any external restriction. Freedom of the mind is the growing ability to notice these forces and to choose a response instead of obeying them automatically.',
    secondary:
      'Explores comparison, fear of failure, habit design, independent thinking, gratitude, and quiet daily reflection.',
  },
  {
    id: 'conclusion',
    num: '11',
    title: 'Retirement, Regret and Conclusion',
    pages: 'pp. 25–27',
    excerpt:
      'Freedom is not free. But its price can often be paid in steps: one honest record, one saved portion, one protected hour, one useful skill and one courageous decision at a time. The question is not only, "Do I want to be free?" It is also, "What am I willing to do, wisely and consistently, with the freedom I have today?"',
    secondary:
      'Follows the 12-step practical guide (pp. 19–22) and six life-stage portraits (pp. 22–25).',
  },
] as const;

const FREEDOM_TOC = [
  { label: 'Introduction: What Freedom Really Means', page: 'p. 1' },
  { label: 'Freedom and Responsibility', page: 'p. 3' },
  { label: 'Why Freedom Does Not Automatically Mean Success', page: 'p. 5' },
  { label: 'The Price of Every Choice', page: 'p. 7' },
  { label: 'Knowing the Freedom You Want', page: 'p. 9' },
  { label: 'Financial Freedom', page: 'p. 12' },
  { label: 'Time Freedom', page: 'p. 14' },
  { label: 'Freedom of the Mind', page: 'p. 17' },
  { label: 'A Practical Guide to Pursuing Freedom (12 Steps)', page: 'p. 19' },
  { label: 'Freedom Through the Stages of Life (6 Stories)', page: 'p. 22' },
  { label: 'Retirement, Regret and Conclusion', page: 'p. 25' },
] as const;

const HOLLOW_SKY_SCENES = [
  {
    id: 'prologue',
    tab: '01 · Prologue',
    label: 'Sample 1 · Prologue',
    genre: 'Horror',
    title: 'The Quiet Before',
    pages: 'pp. 2–3',
    opening:
      'The first thing Mara noticed was the silence. She was parked outside a laundromat on Delancey Street, finishing a cold coffee between calls, when the city simply stopped making noise. No sirens. No late buses sighing at the curb. Even the neon sign above the laundromat had stopped its electric hum, though it still glowed a weak, sickly pink.',
    turn:
      'Her own shadow, stretched long across the passenger seat, had begun to loosen at the edges. It lifted from the vinyl like smoke from a snuffed candle, curling gently toward the open window. It was leaving her. And it did not seem to want to stay.',
    craftNote:
      'Atmospheric dread built through sensory subtraction, crisp radio dialogue, and an unforgettable final image.',
  },
  {
    id: 'chapter-three',
    tab: '02 · Chapter Three',
    label: 'Sample 2 · Chapter Three',
    genre: 'Drama & Romance',
    title: 'Seven Chairs',
    pages: 'pp. 4–5',
    opening:
      'The old print shop on Calloway Row had been closed for six years, which was why they chose it. Nobody looted a dead business. Nobody looked twice at boarded windows and rusted shutters. By the third night, it had started to feel like home, and that frightened Mara more than the lights did.',
    turn:
      '"When this is over," Imani said softly, "if it ever is, I\'d like to take you somewhere with no sirens and no lights. Somewhere with good coffee and a window." "That sounds like a lie people tell each other at the end of the world." "Maybe," Imani said. "But I\'d rather tell it than not."',
    craftNote:
      'Understated chemistry and quiet grief interrupted by a sharp supernatural turn involving Wren’s candle.',
  },
  {
    id: 'chapter-nine',
    tab: '03 · Chapter Nine',
    label: 'Sample 3 · Chapter Nine',
    genre: 'Thriller & Fantasy',
    title: 'What the Lanterns Remember',
    pages: 'pp. 6–8',
    opening:
      'The bridge was the only way out of the city, and the Hollow had sealed it with a hundred bodies. They stood along the span in perfect rows, shoulder to shoulder, silent and smiling, while above them the seven pale lights turned slowly in the dawn.',
    turn:
      'It rose from the candle in a column of pure white fire, towering over the truck, over the bridge, over the pale and patient lights. It made no heat. It made no smoke. But everywhere it touched, the air filled with voices: laughter, lullabies, wedding toasts, a thousand half-forgotten names spoken softly, lovingly, all at once.',
    craftNote:
      'Escalating action, pre-Roman folklore worldbuilding, and a chilling cliffhanger confrontation on the bridge.',
  },
] as const;

const HOLLOW_SKY_CAST = [
  { name: 'Mara Okoye', role: 'Paramedic who has seen death, but never like this.' },
  { name: 'Dev Castellan', role: 'Mechanic who fixes anything and hides fear behind jokes.' },
  { name: 'Imani Rao', role: 'Graduate student whose folklore research proves vital.' },
  { name: 'Tomas Lindqvist', role: 'Night-shift nurse who refuses to abandon anyone.' },
  { name: 'Wren', role: 'Mara’s fifteen-year-old brother; the Hollow cannot look at his flame.' },
] as const;

const POWER_IS_TAKEN_SECTIONS = [
  {
    id: 'discipline',
    tab: 'Intro · Discipline',
    heading: 'Self-Discipline: The Power You Build',
    pages: 'p. 1',
    quote:
      'Self-discipline is not given to you. It is built. It does not arrive with a birthday, a diploma, or a lucky break, and nobody can hand it to you the way they might hand you a gift. It is something you construct yourself, slowly, one decision at a time, until it becomes part of who you are.',
    highlight:
      'Passion is the fuel, but discipline is the engine. Without fuel, the engine has nothing to run on. Without the engine, the fuel simply burns away.',
  },
  {
    id: 'thesis',
    tab: 'Thesis · Permission',
    heading: 'Power Is Not Given, It Is Taken',
    pages: 'pp. 1–2',
    quote:
      'Many people spend their lives waiting for permission. They wait for someone to tell them they are ready, for the perfect opportunity, or for the right moment. But power does not work that way. Nobody can grant you control over your own life. If someone could give it to you, someone else could just as easily take it away.',
    highlight:
      'Real power is the kind you claim for yourself and then protect through your own effort.',
  },
  {
    id: 'p1-decision',
    tab: '01 · Decision',
    heading: '1. Accept That the Decision Is Yours',
    pages: 'p. 2',
    quote:
      'This requires honesty. Do not lie to yourself, and do not deceive yourself. Self-deception is one of the most common reasons people stay stuck. Excuses feel like protection, but they are really walls that keep us exactly where we are.',
    highlight:
      'You cannot fix a problem you refuse to see. Once you stop deceiving yourself, you can finally begin to act on what is real.',
  },
  {
    id: 'p2-learning',
    tab: '02 · Learning',
    heading: '2. Be Submissive to Learning',
    pages: 'pp. 2–3',
    quote:
      'Learning requires humility. To be submissive to learning means placing yourself in the position of a student, openly and without pride. Pride is expensive. It blocks the very knowledge you are seeking. A cup that is already full cannot receive anything more.',
    highlight:
      'Respecting your teacher’s knowledge is not weakness. It is wisdom.',
  },
  {
    id: 'p3-process',
    tab: '03 · Processing',
    heading: '3. Know How to Process What You Are Learning',
    pages: 'p. 3',
    quote:
      'Hearing something once does not mean you understand it, and understanding it does not mean you can use it. Real learning happens when you take the time to think about, test, and apply what you have been taught.',
    highlight:
      'Asking questions is a sign of seriousness, not ignorance.',
  },
  {
    id: 'p4-ambition',
    tab: '04 · Ambition',
    heading: '4. Upgrade Your Ambition',
    pages: 'pp. 3–4',
    quote:
      'Ambition should never stand still. As you grow, your goals should grow with you. If your ambition today is the same as it was two years ago, you may have stopped growing. Ambition is what turns a good life into a meaningful one.',
    highlight:
      'Your environment shapes you more than you realize. Choose your circle with care.',
  },
  {
    id: 'p5-evaluation',
    tab: '05 · Evaluation',
    heading: '5. Practice Regular Self-Evaluation & Conclusion',
    pages: 'pp. 4–5',
    quote:
      'Self-evaluation is not self-punishment. The goal is not to criticize yourself harshly but to see clearly. So do not wait for permission, and do not wait for the perfect moment. Decide today that you are willing to take responsibility for your life and your growth.',
    highlight:
      'Power is not given. It is taken. Be ready to take the power, and be ready to be in charge.',
  },
] as const;

const NONPROFIT_COLLATERAL_SECTIONS = [
  {
    id: 'overview',
    tab: 'Overview',
    heading: 'Project Overview · Nursey Foundation',
    pages: 'p. 1',
    summary:
      'Brand messaging, print copy, event campaigns, fundraising appeals, and LinkedIn content.',
    blocks: [
      {
        label: 'PROJECT OVERVIEW',
        title: 'Full-spectrum nonprofit messaging & collateral',
        body: 'I collaborated closely with this nonprofit to strengthen their brand messaging, visual identity, and printed materials, creating compelling copy and eye-catching graphic design. My work supported both general marketing and event-specific campaigns, driving visibility, conversions, and fundraising success.',
      },
      {
        label: 'LINKEDIN EXPANSION',
        title: 'From 140 to over 1,400 followers',
        body: 'I also played a key role in expanding their LinkedIn presence, growing the following from 140 to over 1,400 and counting. Explore the work: www.nurseyfoundation.org and the Nursey Foundation LinkedIn page.',
      },
    ],
    footnote:
      'Note: The samples that follow are illustrative writing samples. Bracketed items [like this] are placeholders to swap for real names, dates, and figures.',
  },
  {
    id: 'brand-messaging',
    tab: '01 · Messaging',
    heading: '1. Brand Messaging',
    pages: 'p. 2',
    summary: 'Tagline options, standard boilerplate, and four core voice pillars.',
    blocks: [
      {
        label: 'TAGLINE OPTIONS',
        title: 'Four concise campaign hooks',
        body: '• Care that reaches further.   • Small acts. Lasting impact.   • Where compassion becomes change.   • Every gift has a ripple.',
      },
      {
        label: 'BOILERPLATE / ABOUT US',
        title: 'For press releases, flyers & partner decks',
        body: 'The Nursey Foundation is a nonprofit organization dedicated to [mission statement]. Through community partnerships, dedicated volunteers, and generous donors, we turn compassion into measurable, lasting change. Learn more at www.nurseyfoundation.org.',
      },
      {
        label: 'BRAND VOICE PILLARS',
        title: 'Warm · Clear · Hopeful · Accountable',
        body: 'Warm – we speak like neighbors, not institutions. Clear – plain language, no jargon. Hopeful – we lead with possibility, not pity. Accountable – we show donors exactly where their gift goes.',
      },
    ],
    footnote: 'Page 2 of 6 · Brand Messaging foundations',
  },
  {
    id: 'print-collateral',
    tab: '02 · Print',
    heading: '2. Print Collateral',
    pages: 'p. 2',
    summary: 'Brochure cover, inside spread messaging, and rack card giving tiers.',
    blocks: [
      {
        label: 'BROCHURE COVER + INSIDE SPREAD',
        title: 'Together, we make care possible.',
        body: 'Because no one should have to face [challenge] alone. Who we are: We are a community of caregivers, volunteers, and neighbors committed to [mission]. What we do: [Program 1], [Program 2], and [Program 3], all offered at no cost to those we serve. How you can help: Give, volunteer, or share our story. Every action moves us closer to [goal].',
      },
      {
        label: 'RACK CARD / FLYER',
        title: 'Your gift. Their tomorrow.',
        body: '$25 provides [specific item or service]. $50 supports [specific item or service]. $100 sustains [specific item or service] for a full month. Give today at www.nurseyfoundation.org or scan the QR code.',
      },
    ],
    footnote: 'Page 2 of 6 · Print-ready donor & community copy',
  },
  {
    id: 'event-campaign',
    tab: '03 · Events',
    heading: '3. Event Campaign',
    pages: 'p. 4',
    summary: 'Save-the-date, invitation copy, sponsorship ask, and event-day social post.',
    blocks: [
      {
        label: 'SAVE-THE-DATE & INVITATION COPY',
        title: "You're invited.",
        body: 'Join us for an unforgettable evening as we celebrate the people who make our mission possible. Enjoy an inspiring program, a silent auction, and conversation with fellow supporters. When: [Date, Time] · Where: [Venue] · Tickets: [Price] | Tables of 8 available · RSVP by: [Date] at www.nurseyfoundation.org',
      },
      {
        label: 'SPONSORSHIP ASK',
        title: 'Partner with purpose.',
        body: "Your company's support puts [number] people closer to [outcome]. Sponsors receive logo placement, recognition from the stage, and social media features reaching our growing professional network. Packages begin at [amount].",
      },
      {
        label: 'EVENT-DAY SOCIAL POST',
        title: 'Live community update',
        body: 'Doors are open! Thank you to everyone joining us at [Event Name] tonight. Because of you, [goal] is within reach. Follow along for live updates. #[EventHashtag]',
      },
    ],
    footnote: 'Page 4 of 6 · Note: Page 3 is an intentional blank folio in the PDF',
  },
  {
    id: 'fundraising',
    tab: '04 · Fundraising',
    heading: '4. Fundraising',
    pages: 'p. 5',
    summary: 'Appeal letter, A/B-ready email subject lines, Giving Tuesday post, and thank-you note.',
    blocks: [
      {
        label: 'APPEAL LETTER',
        title: 'One gift. One life changed.',
        body: 'Dear [First Name], Last year, [name or composite story] came to us when [situation]. Today, thanks to supporters like you, [outcome]. Stories like this happen only because people choose to care. But [number] more people are still waiting for help, and we cannot reach them without you. P.S. Gifts made by [date] will be matched dollar for dollar. Your impact doubles.',
      },
      {
        label: 'EMAIL SUBJECT LINES (A/B READY)',
        title: 'Four testable donor hooks',
        body: '• Your gift will be doubled today   • [First Name], can we count on you?   • 48 hours left to make a difference   • This is what your generosity looks like',
      },
      {
        label: 'GIVING TUESDAY & THANK-YOU NOTE',
        title: 'Match campaign & donor stewardship',
        body: 'Giving Tuesday: Every dollar will be matched up to $[amount]. Be part of something bigger: www.nurseyfoundation.org #GivingTuesday — Thank-You: Dear [First Name], your gift of $[amount] has already begun to [impact]. We could not do it without you.',
      },
    ],
    footnote: 'Page 5 of 6 · Direct-response fundraising suite',
  },
  {
    id: 'linkedin-content',
    tab: '05 · LinkedIn',
    heading: '5. LinkedIn Content',
    pages: 'p. 6',
    summary: 'Milestone post, impact spotlight, volunteer call, thought leadership, and growth approach.',
    blocks: [
      {
        label: 'MILESTONE POST & IMPACT SPOTLIGHT',
        title: 'Growth worth celebrating',
        body: "Our community is growing, and so is our impact. Thank you to every volunteer, donor, and partner who has joined us on this journey. Here's to what we'll accomplish together next. #Nonprofit #Community — Impact Spotlight: Behind every number is a person. This month, [story in two sentences].",
      },
      {
        label: 'VOLUNTEER CALL',
        title: 'Low-friction community ask',
        body: "Looking for a meaningful way to use your skills? We need volunteers in [roles] this season. A few hours from you can change someone's week. Comment below or message us to get started.",
      },
      {
        label: 'THOUGHT-LEADERSHIP POST',
        title: 'Three lessons from the past year',
        body: 'Great nonprofit marketing is not about asking for more. It is about showing people what their giving already makes possible. Three lessons from the past year: 1) Lead with a person, not a statistic. 2) Show the outcome of a gift. 3) Say thank you loudly and often.',
      },
    ],
    footnote:
      'LinkedIn growth approach: consistent weekly posting, story-led content, event teasers, team and volunteer spotlights, and employee and board advocacy (140 → 1,400+ followers).',
  },
] as const;

const WHAT_THE_DARK_WEARS_BEATS = [
  {
    id: 'cover',
    tab: 'Cover · Premise',
    label: 'Title Page · Ghostwriting Review Sample',
    heading: 'What the Dark Wears',
    subhead: 'A Novel of Survival, Love, and Things That Hide',
    pages: 'PDF p. 1 of 4',
    quote: 'They don’t hide from us. They become what we overlook.',
    secondary:
      'Fantasy • Horror • Thriller • Drama • Romance — Five friends arrive at the Halloran lake cabin in July. By 9:42 p.m., the power fails, a single candle flickers on the table, and the knotty-pine room reveals what has been wearing it all night.',
    craftNote:
      'Genre-blending opening designed to showcase slow-burn romance, natural group dialogue, and claustrophobic mimic horror inside a single tight chapter.',
  },
  {
    id: 'porch',
    tab: '01 · The Porch',
    label: 'Chapter One · The Quiet Hour (Opening)',
    heading: 'The crickets had stopped',
    subhead: 'Halloran cabin porch at dusk',
    pages: 'Manuscript p. 1 (PDF p. 2)',
    quote:
      'The first thing Mara Voss noticed was that the crickets had stopped. She was on the porch of the Halloran cabin with a chipped mug of tea going cold between her palms, watching the lake give back the last of the light, and the silence arrived the way a held breath does: all at once, and with intent.',
    secondary:
      'At the edge of the gravel road, between two birches, the dusk looked wrong. Not darker. Smoother. As though someone had painted the scene and run out of patience in one small patch of it, smearing the trunks and the ferns into a single flat wash.',
    craftNote:
      'Establishes both the uncanny threat (a deer that vanished silently; a smeared patch of treeline) and the aching restraint between Mara and Eli (“Almost had become a language between them”).',
  },
  {
    id: 'blackout',
    tab: '02 · 9:42 PM',
    label: 'Chapter One · The Quiet Hour (Rising Tension)',
    heading: 'Then the wall moved',
    subhead: 'Power failure & candlelight',
    pages: 'Manuscript p. 2 (PDF p. 3)',
    quote:
      'It was not a large movement. A slow swell against her spine, so gentle that at first she thought it was her own pulse, the way you can mistake a heartbeat for a knock when you’re lying in a quiet bed. But the boards were warm. Warmer than the room. Warm the way a sleeping animal is warm.',
    secondary:
      '“Don’t,” she breathed. “Don’t move. Don’t look at the wall.” Naturally, everyone looked at the wall.',
    craftNote:
      'Uses humor (Jonah’s “educated by Scream 2” line) right before pulling the floor out—making the slow breathing of the pine boards land harder.',
  },
  {
    id: 'reveal',
    tab: '03 · The Reveal',
    label: 'Chapter One · The Quiet Hour (Climax)',
    heading: 'Twin points of gold',
    subhead: 'It’s wearing the room',
    pages: 'Manuscript p. 3 (PDF p. 4)',
    quote:
      'The limb drew back, curled, rippled. The pattern of its skin shifted from pine to plaid blanket to the pale blur of Priya’s cheek, trying her on. It’s learning us, Mara thought. It’s wearing the room. And now it’s reading us.',
    secondary:
      'Two eyes. Wet, black, and enormous, set in the wall a foot above Jonah’s head, reflecting the flame in twin points of gold. They had been watching all night. They blinked. And all around the room, the walls began to open their eyes.',
    craftNote:
      'Lands a tender romantic breakthrough (Eli finally taking Mara’s hand, “no more almost”) one heartbeat before the final horror hook.',
  },
] as const;

const WHAT_THE_DARK_WEARS_CAST = [
  { name: 'Mara Voss', role: 'Observant POV lead; first to hear the silence and feel the wall breathe.' },
  { name: 'Eli', role: 'Still, attentive presence; three months of unspoken “almost” with Mara.' },
  { name: 'Dez', role: 'Oldest by two years; instinctual protector who lunges for the hearth poker.' },
  { name: 'Jonah', role: 'Defuses dread with dry movie humor until the cabin turns.' },
  { name: 'Priya', role: 'Composed med student whose candle keeps the dark barely at bay.' },
] as const;

/**
 * Human-art-directed editorial sample artifacts for all six Services cards.
 * Uses real typography, natural business copy, and real documentary photography —
 * zero placeholder gray text bars or abstract geometric wireframes.
 */
export function ServiceSampleSpecimen({
  serviceId,
  variant = 'freedom',
}: {
  serviceId: ServiceId;
  variant?:
    | 'freedom'
    | 'hollow-sky'
    | 'power-taken'
    | 'nonprofit-collateral'
    | 'what-the-dark-wears'
    | 'monograph'
    | 'youtube-gallery'
    | 'youtube-northfield';
}) {
  switch (serviceId) {
    case 'sales-strategy':
      return (
        <div className="w-full h-full bg-[#EFE8D8] text-[#102C23] p-4 sm:p-5 flex flex-col justify-between">
          <div className="bg-[#FFFFFF] border border-[#102C23]/15 h-full p-4 flex flex-col justify-between">
            <div className="flex items-baseline justify-between border-b border-[#102C23]/15 pb-2">
              <span className="font-display text-sm sm:text-base font-medium text-[#102C23]">
                Sample Offer Sheet · 3-Tier Architecture
              </span>
              <span className="text-[9.5px] text-[#176B4D]">Print Folio Draft</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 my-auto py-2.5">
              {[
                {
                  tier: 'Tier I',
                  name: 'Strategy Audit',
                  scope: 'Pipeline review, ICP positioning & 90-day priority plan.',
                  cadence: '2 Weeks',
                },
                {
                  tier: 'Tier II',
                  name: 'Growth Sprint',
                  scope: 'Offer redesign, outreach scripts & CRM deal stages.',
                  cadence: '6 Weeks',
                  featured: true,
                },
                {
                  tier: 'Tier III',
                  name: 'Advisory',
                  scope: 'Monthly conversion reviews & senior sales guidance.',
                  cadence: 'Ongoing',
                },
              ].map((item) => (
                <div
                  key={item.tier}
                  className={`p-2.5 border flex flex-col justify-between ${
                    item.featured
                      ? 'bg-[#102C23] text-[#F5F0E4] border-[#C6A45A]'
                      : 'bg-[#F5F0E4]/70 text-[#102C23] border-[#102C23]/15'
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[8.5px] ${
                        item.featured ? 'text-[#E5D2A0]' : 'text-[#176B4D]'
                      }`}
                    >
                      {item.tier}
                    </span>
                    <p className="font-display text-xs sm:text-sm font-medium mt-0.5 leading-tight">
                      {item.name}
                    </p>
                    <p
                      className={`text-[9px] leading-snug mt-1.5 hidden sm:block ${
                        item.featured ? 'text-[#F5F0E4]/80' : 'text-[#102C23]/70'
                      }`}
                    >
                      {item.scope}
                    </p>
                  </div>
                  <span
                    className={`mt-2 pt-1.5 border-t text-[8.5px] tabular-nums ${
                      item.featured
                        ? 'border-[#C6A45A]/30 text-[#E5D2A0]'
                        : 'border-[#102C23]/12 text-[#102C23]/60'
                    }`}
                  >
                    {item.cadence}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-[#102C23]/60 border-t border-[#102C23]/12 pt-1.5">
              <span>Illustrative pricing structure (non-binding)</span>
              <span>Written Playbook</span>
            </div>
          </div>
        </div>
      );

    case 'web-development':
      return (
        <div className="w-full h-full bg-[#1C2A24] p-4 sm:p-5 flex flex-col justify-center">
          <div className="bg-[#F5F0E4] text-[#102C23] border border-[#C6A45A]/50 shadow-md overflow-hidden h-full flex flex-col justify-between">
            {/* Browser Bar */}
            <div className="bg-[#EFE8D8] px-3 py-1.5 border-b border-[#102C23]/12 flex items-center justify-between text-[9px] text-[#102C23]/65">
              <span className="font-display text-xs text-[#102C23] font-medium">
                Alder &amp; Stone
              </span>
              <div className="flex items-center gap-3">
                <span>Projects</span>
                <span>Practice</span>
                <span className="px-2 py-0.5 bg-[#102C23] text-[#E5D2A0]">
                  Consultation
                </span>
              </div>
            </div>

            {/* Live Editorial Layout with Real Photography */}
            <div className="grid grid-cols-12 gap-3 p-3.5 sm:p-4 items-center flex-1">
              <div className="col-span-6 space-y-1.5">
                <p className="text-[8.5px] text-[#176B4D]">
                  Residential Architecture
                </p>
                <p className="font-display text-base sm:text-xl leading-[1.1] text-[#102C23]">
                  Quiet timber &amp; stone homes built for daylight.
                </p>
                <p className="text-[9.5px] text-[#102C23]/72 leading-relaxed hidden sm:block">
                  From site feasibility through bespoke joinery and interior
                  architecture.
                </p>
                <span className="inline-block mt-1 px-2.5 py-1 bg-[#102C23] text-[#E5D2A0] text-[8.5px] font-medium">
                  View Houses →
                </span>
              </div>
              <div className="col-span-6 h-full min-h-[100px] overflow-hidden border border-[#102C23]/15">
                <img
                  src={STUDIO_IMAGES.hero}
                  alt="Sunlit architectural studio room featured inside web design concept"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      );

    case 'business-automation':
      return (
        <div className="w-full h-full bg-[#EFE8D8] text-[#102C23] p-4 sm:p-5 flex flex-col justify-center">
          <div className="bg-[#FFFFFF] border border-[#102C23]/15 h-full flex flex-col justify-between overflow-hidden">
            <div className="bg-[#102C23] text-[#F5F0E4] px-3.5 py-2 flex items-center justify-between text-[10px]">
              <span className="font-medium text-[#E5D2A0]">
                Client Onboarding Log · Sample Run
              </span>
              <span className="tabular-nums text-[#F5F0E4]/70">4 Steps</span>
            </div>
            <div className="divide-y divide-[#102C23]/10 px-3.5 my-auto text-[10.5px]">
              {[
                { t: '09:14', action: 'Inquiry validated & tagged', app: 'Website' },
                { t: '09:14', action: 'Deal card created (no duplicate)', app: 'HubSpot' },
                { t: '09:15', action: 'Acknowledgement & booking sent', app: 'Email' },
                { t: '09:15', action: 'Kickoff folder & checklist ready', app: 'Drive' },
              ].map((row) => (
                <div
                  key={row.action}
                  className="py-2 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Check className="w-3 h-3 text-[#176B4D] shrink-0" strokeWidth={2.4} />
                    <span className="text-[#102C23] truncate">{row.action}</span>
                  </div>
                  <span className="text-[9.5px] text-[#102C23]/55 shrink-0 tabular-nums">
                    {row.app} · {row.t}
                  </span>
                </div>
              ))}
            </div>
            <div className="px-3.5 py-1.5 bg-[#F5F0E4] border-t border-[#102C23]/10 text-[9px] text-[#102C23]/65 flex justify-between">
              <span>Documented SOP included</span>
              <span>Human approval checkpoints</span>
            </div>
          </div>
        </div>
      );

    case 'email-marketing':
      return (
        <div className="w-full h-full bg-[#1C2A24] p-4 sm:p-5 flex flex-col justify-center">
          <div className="bg-[#F5F0E4] text-[#102C23] border border-[#C6A45A]/50 h-full flex flex-col justify-between overflow-hidden">
            <div className="bg-[#102C23] text-[#E5D2A0] px-3.5 py-2 flex items-center justify-between text-[10px]">
              <span className="font-display text-sm">Solstice Botanicals</span>
              <span className="text-[9px] text-[#F5F0E4]/75">Welcome · Day 0</span>
            </div>
            <div className="grid grid-cols-12 gap-3 p-3.5 items-center flex-1">
              <div className="col-span-5 h-full min-h-[96px] overflow-hidden border border-[#102C23]/12">
                <img
                  src={STUDIO_IMAGES.about}
                  alt="Natural light overhead detail inside sample Klaviyo welcome email"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-7 space-y-1.5">
                <p className="text-[8.5px] text-[#176B4D] font-medium">
                  Subject: Our guide to simpler rituals
                </p>
                <p className="font-display text-base sm:text-lg leading-tight">
                  Small-batch blends with transparent notes.
                </p>
                <p className="text-[9.5px] text-[#102C23]/75 leading-snug line-clamp-2">
                  Thank you for subscribing. Here is our concise starting guide.
                </p>
                <span className="inline-block px-2.5 py-1 bg-[#102C23] text-[#E5D2A0] text-[8.5px]">
                  Explore Guide
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'youtube-strategy':
      if (variant === 'youtube-northfield') {
        return (
          <div className="relative w-full h-full bg-[#0B1F19] overflow-hidden flex flex-col justify-between p-4 sm:p-5">
            <img
              src={STUDIO_IMAGES.youtube}
              alt="Cinema camera inside moody forest green video studio for sample thumbnail framing"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081912] via-[#081912]/55 to-[#081912]/40"
            />
            <div className="relative z-10 flex items-center justify-between text-[9.5px] text-[#E5D2A0]">
              <span>Sample Episode Packaging · Ep. 01</span>
              <span className="tabular-nums bg-[#081912]/80 px-1.5 py-0.5 border border-[#C6A45A]/35">
                10:45
              </span>
            </div>
            <div className="relative z-10 my-auto max-w-[26ch]">
              <p className="font-display text-xl sm:text-2xl text-[#FFFFFF] leading-[1.12]">
                3 Quiet Workflows That{' '}
                <span className="italic text-[#F1CD6C]">Break at 10 Clients</span>
              </p>
              <p className="mt-2 text-[10px] text-[#F5F0E4]/85 italic leading-snug">
                Hook (00:00): “Most growing firms don’t hit a lead problem first—they
                hit a handoff problem.”
              </p>
            </div>
            <div className="relative z-10 flex items-center justify-between text-[9px] text-[#F5F0E4]/80 border-t border-[#C6A45A]/30 pt-2 tabular-nums">
              <span>00:00 Hook</span>
              <span>00:40 Frame</span>
              <span>02:30 3 Cases</span>
              <span>09:00 Audit</span>
            </div>
          </div>
        );
      }

      return (
        <div className="w-full h-full bg-[#091A13] p-3 sm:p-3.5 flex flex-col gap-2 overflow-hidden">
          {/* Primary Featured 16:9 YouTube Thumbnail Sample */}
          <div className="relative flex-[1.35] min-h-0 w-full rounded-[3px] overflow-hidden border border-[#C6A45A]/40 bg-[#050E0A]">
            <img
              src={YOUTUBE_VISUAL_SAMPLES[0].src}
              alt={YOUTUBE_VISUAL_SAMPLES[0].alt}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Companion Scene Direction & Script Desk Frames */}
          <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
            <div className="relative rounded-[3px] overflow-hidden border border-[#C6A45A]/28 bg-[#050E0A]">
              <img
                src={YOUTUBE_VISUAL_SAMPLES[1].src}
                alt={YOUTUBE_VISUAL_SAMPLES[1].alt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="relative rounded-[3px] overflow-hidden border border-[#C6A45A]/28 bg-[#050E0A]">
              <img
                src={YOUTUBE_VISUAL_SAMPLES[2].src}
                alt={YOUTUBE_VISUAL_SAMPLES[2].alt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      );

    case 'ghostwriting':
      if (variant === 'what-the-dark-wears') {
        return (
          <div className="w-full h-full bg-[#06140F] text-[#F5F0E4] p-4 sm:p-5 flex flex-col justify-center">
            <div className="h-full rounded-[3px] border border-[#C6A45A]/55 p-1.5 flex flex-col bg-[#081A14] shadow-md">
              <div className="h-full border border-[#C6A45A]/28 p-3.5 sm:p-4 flex flex-col justify-between text-center">
                <div className="flex items-center justify-between text-[7.5px] text-[#E5D2A0]/80 tracking-[0.06em]">
                  <span>SAMPLE CHAPTER · CH. 01</span>
                  <span className="tabular-nums">4-PAGE PDF</span>
                </div>

                <div className="my-auto px-2 space-y-1.5">
                  <p className="font-display text-lg sm:text-[1.42rem] tracking-[0.08em] uppercase text-[#FFFFFF] leading-tight">
                    What the Dark Wears
                  </p>
                  <p className="font-display italic text-[10px] sm:text-[11.5px] text-[#E5D2A0]">
                    A Novel of Survival, Love, and Things That Hide
                  </p>
                  <div className="mx-auto w-10 h-px bg-[#C6A45A]/55 my-2" />
                  <p className="font-display italic text-[9.5px] sm:text-[10.5px] text-[#F5F0E4]/80 leading-snug">
                    “They don’t hide from us. They become what we overlook.”
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#C6A45A]/22 pt-1.5 text-[7.5px] text-[#F5F0E4]/65">
                  <span className="truncate">
                    Fantasy · Horror · Thriller · Drama · Romance
                  </span>
                  <span className="shrink-0 ml-2 text-[#E5D2A0]/85">
                    The Quiet Hour
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'nonprofit-collateral') {
        return (
          <div className="w-full h-full bg-[#133328] text-[#102C23] p-4 sm:p-5 flex flex-col justify-center">
            <div className="h-full rounded-[3px] bg-[#FFFFFF] border border-[#C6A45A]/55 shadow-md p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2 border-b border-[#102C23]/12 pb-2">
                <div className="min-w-0">
                  <p className="font-display text-base sm:text-lg leading-tight font-medium text-[#102C23] truncate">
                    Nonprofit Marketing Collateral
                  </p>
                  <p className="text-[8.5px] font-medium text-[#176B4D] mt-0.5 truncate">
                    Sample copy portfolio | Nursey Foundation
                  </p>
                </div>
                <span className="text-[8px] font-semibold text-[#102C23]/60 tabular-nums shrink-0">
                  6-PAGE PDF
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 my-auto py-2">
                <div className="bg-[#EEF3F0] border-l-2 border-[#176B4D] p-2.5 space-y-1">
                  <span className="block text-[7.5px] font-semibold tracking-[0.04em] text-[#176B4D]">
                    BRAND VOICE PILLARS
                  </span>
                  <p className="text-[9px] sm:text-[9.5px] leading-snug text-[#102C23]">
                    <strong className="font-semibold">Warm</strong> · like neighbors
                    <br />
                    <strong className="font-semibold">Clear</strong> · plain language
                    <br />
                    <strong className="font-semibold">Hopeful</strong> · not pity
                    <br />
                    <strong className="font-semibold">Accountable</strong> · transparent
                  </p>
                </div>

                <div className="bg-[#F5F0E4]/85 border-l-2 border-[#C6A45A] p-2.5 flex flex-col justify-between">
                  <div>
                    <span className="block text-[7.5px] font-semibold tracking-[0.04em] text-[#176B4D]">
                      APPEAL &amp; LINKEDIN
                    </span>
                    <p className="font-display italic text-[10.5px] sm:text-[11.5px] leading-snug text-[#102C23] mt-1">
                      “One gift. One life changed.”
                    </p>
                  </div>
                  <p className="text-[8px] text-[#102C23]/72 mt-1.5 leading-snug">
                    5 sections: Messaging, Print, Events, Fundraising &amp; LinkedIn
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#102C23]/12 pt-1.5 text-[8px] text-[#102C23]/60 tabular-nums">
                <span className="truncate">www.nurseyfoundation.org · Illustrative copy</span>
                <span className="shrink-0 ml-2">
                  p. 1 / {NONPROFIT_COLLATERAL_PDF_SAMPLE.pageCount}
                </span>
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'power-taken') {
        return (
          <div className="w-full h-full bg-[#1C2A24] text-[#102C23] p-4 sm:p-5 flex flex-col justify-center">
            <div className="h-full rounded-[3px] bg-[#FAF7F0] border border-[#C6A45A]/60 shadow-md p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 border-b border-[#C6A45A]/45 pb-2">
                <span className="text-[8px] font-semibold text-[#176B4D] tracking-[0.06em]">
                  ESSAY SAMPLE · 5 PAGES
                </span>
                <span className="text-[8px] text-[#102C23]/55 tabular-nums">
                  5 Core Principles · PDF
                </span>
              </div>

              <div className="grid grid-cols-12 gap-3.5 items-center my-auto py-2">
                <div className="col-span-5 pr-2 border-r border-[#102C23]/12">
                  <p className="font-display text-lg sm:text-xl leading-[1.08] text-[#102C23] font-medium">
                    Power Is Taken
                  </p>
                  <p className="mt-1.5 font-display italic text-[10px] sm:text-[11px] text-[#176B4D] leading-snug">
                    Self-Discipline, Learning, and Ambition
                  </p>
                </div>
                <div className="col-span-7 space-y-1.5">
                  <p className="font-display text-[10.5px] sm:text-[12px] leading-[1.58] text-[#102C23]/90">
                    “Self-discipline is not given to you. It is built… Passion is
                    the fuel, but discipline is the engine.”
                  </p>
                  <p className="text-[8px] text-[#102C23]/60">
                    Direct leadership &amp; personal-growth voice
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#102C23]/12 pt-1.5 text-[8px] text-[#102C23]/60 tabular-nums">
                <span>1. Decision · 2. Learning · 3. Process · 4. Ambition · 5. Review</span>
                <span>p. 1 / {POWER_IS_TAKEN_PDF_SAMPLE.pageCount}</span>
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'hollow-sky') {
        return (
          <div className="w-full h-full bg-[#091A13] text-[#F5F0E4] p-4 sm:p-5 flex flex-col justify-center">
            <div className="grid grid-cols-2 h-full rounded-[3px] overflow-hidden border border-[#C6A45A]/45 shadow-md">
              {/* Left Atmospheric Night Cover */}
              <div className="bg-[#0F281F] p-3.5 sm:p-4 border-r border-[#C6A45A]/30 flex flex-col justify-between">
                <span className="text-[8px] text-[#E5D2A0] font-medium tracking-[0.06em]">
                  FICTION SAMPLE · 9 PAGES
                </span>
                <div>
                  <p className="font-display text-lg sm:text-[1.35rem] leading-[1.08] text-[#FFFFFF]">
                    The Hollow Sky
                  </p>
                  <p className="mt-1 font-display italic text-[10px] sm:text-[11px] text-[#E5D2A0]/88 leading-snug">
                    A fantasy horror novel
                  </p>
                  <p className="mt-2.5 text-[7.5px] sm:text-[8px] text-[#F5F0E4]/65 leading-relaxed">
                    Horror · Thriller · Fantasy · Drama · Romance
                  </p>
                </div>
                <span className="text-[8px] text-[#E5D2A0]/65 tabular-nums">
                  1 / {HOLLOW_SKY_PDF_SAMPLE.pageCount}
                </span>
              </div>

              {/* Right Parchment Opening Page */}
              <div className="bg-[#FAF7F0] text-[#102C23] p-3.5 sm:p-4 flex flex-col justify-between">
                <span className="text-[7.5px] font-semibold text-[#176B4D] tracking-[0.04em]">
                  PROLOGUE · THE QUIET BEFORE
                </span>
                <p className="font-display text-[10.5px] sm:text-[12px] leading-[1.58] text-[#102C23]/90">
                  “The first thing Mara noticed was the silence. She was parked
                  outside a laundromat on Delancey Street, finishing a cold
                  coffee between calls, when the city simply stopped making
                  noise.”
                </p>
                <div className="flex items-center justify-between border-t border-[#C6A45A]/45 pt-1.5 text-[8px] text-[#176B4D]">
                  <span>3 scene samples · Full PDF</span>
                  <span className="tabular-nums text-[#102C23]/50">p. 2</span>
                </div>
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'monograph') {
        return (
          <div className="w-full h-full bg-[#EFE8D8] text-[#102C23] p-4 sm:p-5 flex flex-col justify-center">
            <div className="grid grid-cols-2 h-full rounded-[3px] bg-[#FAF7F0] border border-[#102C23]/18 shadow-sm">
              {/* Left Verso Page */}
              <div className="p-3.5 sm:p-4 border-r border-[#102C23]/15 flex flex-col justify-between">
                <span className="text-[8.5px] text-[#176B4D] tracking-[0.06em]">
                  CHAPTER ONE
                </span>
                <div>
                  <p className="font-display italic text-base sm:text-lg leading-snug text-[#102C23]">
                    On Building Things That Outlast Urgency
                  </p>
                  <p className="mt-1.5 text-[8.5px] text-[#102C23]/55">
                    The Quiet Scale · Sample Draft
                  </p>
                </div>
                <span className="text-[8.5px] text-[#102C23]/45 tabular-nums">
                  14
                </span>
              </div>

              {/* Right Recto Page with Real Literary Prose */}
              <div className="p-3.5 sm:p-4 flex flex-col justify-between">
                <p className="font-display text-[11px] sm:text-[12.5px] leading-[1.6] text-[#102C23]/88">
                  “Urgency is easy to manufacture; clarity takes discipline. Every
                  ambitious company eventually reaches a Tuesday afternoon where the
                  habits that got it off the ground no longer keep it steady.”
                </p>
                <div className="flex items-center justify-between border-t border-[#C6A45A]/40 pt-1.5 text-[8px] text-[#176B4D]">
                  <span>Voice note: unhurried, direct</span>
                  <span className="tabular-nums text-[#102C23]/45">15</span>
                </div>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="w-full h-full bg-[#EFE8D8] text-[#102C23] p-4 sm:p-5 flex flex-col justify-center">
          <div className="grid grid-cols-2 h-full rounded-[3px] bg-[#FAF7F0] border border-[#102C23]/18 shadow-sm">
            {/* Left Cover / Title Page */}
            <div className="p-3.5 sm:p-4 border-r border-[#102C23]/15 flex flex-col justify-between">
              <span className="text-[8.5px] text-[#176B4D] font-medium tracking-[0.05em]">
                PDF SAMPLE · 27 PAGES
              </span>
              <div>
                <p className="font-display text-base sm:text-xl leading-tight text-[#102C23]">
                  Freedom Is Not Free
                </p>
                <p className="mt-1 font-display italic text-[10px] sm:text-[11px] text-[#102C23]/70 leading-snug">
                  What Freedom Really Means
                </p>
                <p className="mt-2 text-[8px] text-[#102C23]/55">
                  {GHOSTWRITING_PDF_SAMPLE.date} · {GHOSTWRITING_PDF_SAMPLE.author}
                </p>
              </div>
              <span className="text-[8px] text-[#102C23]/50 tabular-nums">
                1 / {GHOSTWRITING_PDF_SAMPLE.pageCount}
              </span>
            </div>

            {/* Right Verbatim Opening Excerpt */}
            <div className="p-3.5 sm:p-4 flex flex-col justify-between">
              <p className="font-display text-[10.5px] sm:text-[12px] leading-[1.58] text-[#102C23]/90">
                “Freedom is not the absence of responsibilities, duties or
                pressure. It is the power and ability to take charge of the
                responsibilities and pressures that come with our day-to-day
                activities.”
              </p>
              <div className="flex items-center justify-between border-t border-[#C6A45A]/45 pt-1.5 text-[8px] text-[#176B4D]">
                <span>11 chapters · Full PDF</span>
                <span className="tabular-nums text-[#102C23]/50">p. 1</span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

/**
 * Tailored, interactive human-art-directed specimens inside Portfolio ProjectModal.
 * Zero fake rectangle text bars; uses real embedded editorial photography and real prose.
 */
export function ProjectInteractiveSpecimen({
  projectId,
  initialIndex = 0,
}: {
  projectId: string;
  initialIndex?: number;
}) {
  const [viewMode, setViewMode] = useState<'a' | 'b'>('a');
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex, projectId]);

  if (projectId === 'sample-youtube-visual-reel') {
    const total = YOUTUBE_VISUAL_SAMPLES.length;
    const safeIdx = ((activeIndex % total) + total) % total;
    const current = YOUTUBE_VISUAL_SAMPLES[safeIdx];

    return (
      <div className="rounded-[4px] bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Visual Sample Gallery · {total} Widescreen Frames (16:9)
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              Select any frame below to inspect packaging, scene direction, and script drafting visuals
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
              aria-label="Previous visual sample"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#C6A45A]/35 text-[#E5D2A0] hover:bg-[#C6A45A] hover:text-[#05180D] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs tabular-nums text-[#E5D2A0]">
              0{safeIdx + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
              aria-label="Next visual sample"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#C6A45A]/35 text-[#E5D2A0] hover:bg-[#C6A45A] hover:text-[#05180D] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Full Uncropped 16:9 Stage */}
        <figure className="space-y-3">
          <div className="w-full aspect-video rounded-[4px] overflow-hidden border border-[#C6A45A]/45 bg-[#050E0A]">
            <img
              src={current.src}
              alt={current.alt}
              className="w-full h-full object-cover object-center block"
            />
          </div>
          <figcaption className="rounded-[4px] bg-[#102C23] border border-[#C6A45A]/22 p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#E5D2A0]">
                <span className="font-semibold">{current.label}</span>
                <span aria-hidden="true" className="text-[#C6A45A]">·</span>
                <span className="text-[#F5F0E4]/75">{current.role}</span>
              </div>
              <h4 className="font-display text-xl text-[#FFFFFF] leading-snug">
                {current.title}
              </h4>
              <p className="text-xs text-[#F5F0E4]/80 leading-relaxed max-w-[64ch]">
                {current.caption}
              </p>
              <p className="pt-1 text-xs italic text-[#E5D2A0]/90 leading-relaxed">
                {current.scriptCue}
              </p>
            </div>
            <a
              href={current.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium border border-[#C6A45A]/40 text-[#E5D2A0] hover:bg-[#15382D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Full Size</span>
            </a>
          </figcaption>
        </figure>

        {/* 3-Column Thumbnail Strip */}
        <div className="grid grid-cols-3 gap-3">
          {YOUTUBE_VISUAL_SAMPLES.map((sample, idx) => {
            const isSelected = safeIdx === idx;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                className={`group text-left rounded-[4px] overflow-hidden border transition-colors cursor-pointer bg-[#102C23] ${
                  isSelected
                    ? 'border-[#F1CD6C] ring-1 ring-[#F1CD6C]/50'
                    : 'border-[#C6A45A]/22 hover:border-[#C6A45A]/70 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="aspect-video w-full overflow-hidden bg-[#050E0A]">
                  <img
                    src={sample.src}
                    alt={sample.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-2.5 py-2">
                  <span className="block text-[10.5px] font-medium text-[#E5D2A0] truncate">
                    {sample.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (projectId === 'demo-web-dev-alder') {
    return (
      <div className="bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Interactive Concept Layout
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              Preview Desktop &amp; Mobile responsive framing
            </p>
          </div>
          <div className="flex items-center gap-1 bg-[#102C23] border border-[#C6A45A]/30 p-1">
            <button
              type="button"
              onClick={() => setViewMode('a')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                viewMode === 'a'
                  ? 'bg-[#C6A45A] text-[#102C23]'
                  : 'text-[#F5F0E4]/75 hover:text-[#FFFFFF]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('b')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                viewMode === 'b'
                  ? 'bg-[#C6A45A] text-[#102C23]'
                  : 'text-[#F5F0E4]/75 hover:text-[#FFFFFF]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          {viewMode === 'a' ? (
            <div className="w-full bg-[#F5F0E4] text-[#102C23] border border-[#C6A45A]/50 p-5">
              <div className="flex items-center justify-between border-b border-[#102C23]/15 pb-3 text-xs">
                <span className="font-display text-base font-medium">
                  Alder &amp; Stone
                </span>
                <div className="flex items-center gap-4 text-[11px] text-[#102C23]/70">
                  <span>Projects</span>
                  <span>Practice</span>
                  <span>Process</span>
                  <span className="px-2.5 py-1 bg-[#102C23] text-[#E5D2A0]">
                    Consultation
                  </span>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-12 gap-5 items-center">
                <div className="col-span-6 space-y-2.5">
                  <p className="text-[10px] text-[#176B4D]">
                    Residential Architecture · Concept
                  </p>
                  <p className="font-display text-2xl leading-tight">
                    Quiet timber &amp; limestone homes built for daylight.
                  </p>
                  <p className="text-[11px] text-[#102C23]/72 leading-relaxed">
                    Private residences across coastal and rural sites—from site
                    feasibility through bespoke interior detailing.
                  </p>
                  <span className="inline-block px-3 py-1.5 bg-[#102C23] text-[#E5D2A0] text-[10px] font-medium">
                    View Selected Houses
                  </span>
                </div>
                <div className="col-span-6 grid grid-cols-2 gap-2.5">
                  <figure className="overflow-hidden border border-[#102C23]/15 bg-[#FFFFFF]">
                    <img
                      src={STUDIO_IMAGES.hero}
                      alt="Courtyard house architectural interior concept"
                      referrerPolicy="no-referrer"
                      className="w-full h-28 object-cover"
                    />
                    <figcaption className="p-1.5 text-[9px] text-[#102C23]/75">
                      01 · Courtyard House
                    </figcaption>
                  </figure>
                  <figure className="overflow-hidden border border-[#102C23]/15 bg-[#FFFFFF]">
                    <img
                      src={STUDIO_IMAGES.processDiscovery}
                      alt="Meadow pavilion lounge interior concept"
                      referrerPolicy="no-referrer"
                      className="w-full h-28 object-cover"
                    />
                    <figcaption className="p-1.5 text-[9px] text-[#102C23]/75">
                      02 · Meadow Pavilion
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-60 bg-[#102C23] border-2 border-[#C6A45A]/60 p-2.5">
              <div className="bg-[#F5F0E4] text-[#102C23] p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#102C23]/15 pb-2">
                  <span className="font-display text-sm font-medium">
                    Alder &amp; Stone
                  </span>
                  <span className="text-[10px] text-[#102C23]/60">Menu</span>
                </div>
                <p className="font-display text-lg leading-tight">
                  Quiet timber &amp; limestone homes.
                </p>
                <img
                  src={STUDIO_IMAGES.hero}
                  alt="Courtyard house mobile layout preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-28 object-cover border border-[#102C23]/12"
                />
                <div className="py-1.5 text-center bg-[#102C23] text-[#E5D2A0] text-[10px] font-medium">
                  Book Consultation
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (projectId === 'demo-web-redesign-marlowe') {
    return (
      <div className="bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Before vs. Redesigned Layout Study
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              Compare the hypothetical legacy page against the editorial refresh
            </p>
          </div>
          <div className="flex items-center gap-1 bg-[#102C23] border border-[#C6A45A]/30 p-1">
            <button
              type="button"
              onClick={() => setViewMode('a')}
              className={`px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                viewMode === 'a'
                  ? 'bg-[#C6A45A] text-[#102C23]'
                  : 'text-[#F5F0E4]/75 hover:text-[#FFFFFF]'
              }`}
            >
              Before (Legacy)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('b')}
              className={`px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                viewMode === 'b'
                  ? 'bg-[#C6A45A] text-[#102C23]'
                  : 'text-[#F5F0E4]/75 hover:text-[#FFFFFF]'
              }`}
            >
              After (Redesigned)
            </button>
          </div>
        </div>

        <div className="mt-5">
          {viewMode === 'a' ? (
            <div className="bg-[#E6E5E0] text-[#3F3F3B] p-5 border border-[#102C23]/20 space-y-3 text-xs">
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] border-b border-[#999]/40 pb-2 text-[#555]">
                <span>Home</span>
                <span>About Us</span>
                <span>History</span>
                <span>Partners</span>
                <span>Advisory</span>
                <span>Tax</span>
                <span>Compliance</span>
                <span>PDF Library</span>
                <span>Press</span>
                <span>Office Map</span>
                <span>Contact</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8 space-y-2">
                  <p className="font-sans font-bold text-sm text-[#2D2D2A]">
                    Welcome to Marlowe Commercial Advisory Services Ltd.
                  </p>
                  <p className="text-[11px] leading-relaxed text-[#555]">
                    Issues identified in audit: 18 overlapping dropdown pages,
                    generic welcome headlines, walls of dense brochure prose, no
                    visible partner contact above the fold, and downloadable
                    4.2MB PDF forms that broke on mobile devices.
                  </p>
                </div>
                <div className="sm:col-span-4 bg-[#D6D5CE] p-3 text-[10px] space-y-1.5 border border-[#B8B7AF]">
                  <span className="font-semibold block text-[#2D2D2A]">
                    Legacy Downloads
                  </span>
                  <span className="block underline">Firm Brochure 2019.pdf</span>
                  <span className="block underline">Client Intake Form.docx</span>
                  <span className="block text-[#555]">Fax: +44 (0)20 7946 0000</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#F5F0E4] text-[#102C23] p-5 border border-[#C6A45A] space-y-4">
              <div className="flex items-center justify-between border-b border-[#102C23]/15 pb-2.5 text-xs">
                <span className="font-display text-base font-medium">
                  Marlowe Advisory
                </span>
                <div className="flex items-center gap-4 text-[10px]">
                  <span>Advisory</span>
                  <span>Sectors</span>
                  <span>Partners</span>
                  <span className="px-2.5 py-1 bg-[#102C23] text-[#E5D2A0]">
                    Speak With a Partner
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-7 space-y-2">
                  <p className="font-display text-2xl leading-tight">
                    Clear commercial counsel for cross-border growth.
                  </p>
                  <p className="text-[11px] text-[#102C23]/75 leading-relaxed">
                    Consolidated into 5 focused pathways with scannable
                    executive summaries and direct partner routing—no PDF
                    downloads required.
                  </p>
                </div>
                <div className="sm:col-span-5 overflow-hidden border border-[#102C23]/15">
                  <img
                    src={STUDIO_IMAGES.salesStrategy}
                    alt="Two advisors reviewing printed commercial strategy notes"
                    referrerPolicy="no-referrer"
                    className="w-full h-28 object-cover scale-[1.06]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (projectId === 'demo-automation-kestrel') {
    const stages = [
      {
        title: '01 · Form Webhook',
        tool: 'Website Intake',
        detail:
          'Validates contact fields, captures selected service, attaches UTM source tags, and passes a clean JSON payload.',
      },
      {
        title: '02 · CRM Deal',
        tool: 'HubSpot / Pipedrive',
        detail:
          'Searches existing email to avoid duplicates, creates a structured deal card, and routes ownership by project scope.',
      },
      {
        title: '03 · Instant Reply',
        tool: 'Email Dispatch',
        detail:
          'Sends a polite, branded acknowledgement including the submitted brief summary and an optional scheduling link.',
      },
      {
        title: '04 · Team Alert',
        tool: 'Slack / Teams',
        detail:
          'Posts a compact brief card to the studio channel with direct CRM link and a 24-hour response checkpoint.',
      },
      {
        title: '05 · Client Onboard',
        tool: 'Make / Zapier',
        detail:
          'On proposal approval: provisions shared folder, drafts kickoff invoice, and assigns onboarding checklist tasks.',
      },
    ];
    const current = stages[activeIndex] ?? stages[0];

    return (
      <div className="bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6">
        <p className="text-[11px] text-[#E5D2A0] font-medium mb-3">
          Interactive 5-Stage Pipeline Walkthrough — Select any step
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {stages.map((st, idx) => (
            <button
              key={st.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`p-2.5 text-left border transition-colors cursor-pointer ${
                activeIndex === idx
                  ? 'bg-[#C6A45A] text-[#102C23] border-[#E8C15D]'
                  : 'bg-[#15382D] text-[#F5F0E4] border-[#C6A45A]/30 hover:border-[#C6A45A]'
              }`}
            >
              <span className="block text-[10px] font-semibold leading-tight">
                {st.title}
              </span>
              <span
                className={`block text-[9px] mt-0.5 ${
                  activeIndex === idx ? 'text-[#102C23]/80' : 'text-[#E5D2A0]/75'
                }`}
              >
                {st.tool}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4 p-4 bg-[#102C23] border border-[#C6A45A]/25 text-xs leading-relaxed text-[#F5F0E4]/88">
          <span className="font-semibold text-[#E5D2A0]">{current.title}</span>
          <span className="mx-2 text-[#C6A45A]">·</span>
          <span>{current.detail}</span>
        </div>
      </div>
    );
  }

  if (projectId === 'demo-email-solstice') {
    const emails = [
      {
        day: 'Day 0',
        img: STUDIO_IMAGES.about,
        subject: 'Welcome to Solstice — our guide to simpler rituals',
        headline: 'Formulated slowly for calmer daily routines.',
        body: 'Thank you for joining our journal. Below is a concise introduction to our seasonal small-batch blends and how to choose your first step.',
        cta: 'Explore the Starting Trio',
      },
      {
        day: 'Day 3',
        img: STUDIO_IMAGES.whyUsCraft,
        subject: 'Why we formulate in small seasonal batches',
        headline: 'Ingredient transparency without filler.',
        body: 'Every oil and botanical hydrosol is harvested at peak season and bottled in small runs so formulas stay fresh without heavy synthetic preservatives.',
        cta: 'Read Our Sourcing Notes',
      },
      {
        day: 'Day 6',
        img: STUDIO_IMAGES.webRedesign,
        subject: 'Choosing the right balance for your skin',
        headline: 'Three calm questions to tailor your routine.',
        body: 'Tell us whether your focus is hydration, sensitivity, or evening recovery—we will adjust future notes to match only what helps you.',
        cta: 'Select Your Preference',
      },
      {
        day: 'Day 10',
        img: STUDIO_IMAGES.emailKlaviyo,
        subject: 'Ready when you are — your welcome note inside',
        headline: 'A quiet invitation for first-time guests.',
        body: 'Sent only via conditional split to subscribers who have not placed a first order yet. Never blasts recent buyers with irrelevant promos.',
        cta: 'Begin Your Ritual',
      },
    ];
    const current = emails[activeIndex] ?? emails[0];

    return (
      <div className="bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#C6A45A]/20">
          <p className="text-[11px] text-[#E5D2A0] font-medium">
            Interactive Welcome Series Preview
          </p>
          <div className="flex flex-wrap gap-1">
            {emails.map((em, idx) => (
              <button
                key={em.day}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-2.5 py-1 text-xs font-medium border cursor-pointer transition-colors tabular-nums ${
                  activeIndex === idx
                    ? 'bg-[#C6A45A] text-[#102C23] border-[#E8C15D]'
                    : 'bg-[#102C23] text-[#F5F0E4]/80 border-[#C6A45A]/30 hover:border-[#C6A45A]'
                }`}
              >
                {em.day}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 bg-[#F5F0E4] text-[#102C23] border border-[#C6A45A]/50 overflow-hidden">
          <div className="bg-[#102C23] px-4 py-2.5 flex items-center justify-between text-xs text-[#E5D2A0]">
            <span className="font-display">Solstice Botanicals</span>
            <span className="text-[10px] tabular-nums">
              Send 0{activeIndex + 1} · {current.day}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 p-5 items-center">
            <div className="sm:col-span-4 aspect-[4/3] overflow-hidden border border-[#102C23]/12">
              <img
                src={current.img}
                alt={`Editorial photograph inside ${current.day} email sample`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-8 space-y-2.5">
              <p className="text-[11px] text-[#176B4D] font-medium">
                Subject: {current.subject}
              </p>
              <p className="font-display text-2xl leading-tight">
                {current.headline}
              </p>
              <p className="text-xs text-[#102C23]/80 leading-relaxed max-w-[54ch]">
                {current.body}
              </p>
              <span className="inline-block mt-1 px-4 py-2 bg-[#102C23] text-[#E5D2A0] text-[11px] font-medium">
                {current.cta}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'demo-youtube-northfield') {
    const beats = [
      {
        time: '00:00',
        name: 'Hook',
        note: 'State the operational bottleneck in the first 12 seconds—no slow logo intro.',
      },
      {
        time: '00:40',
        name: 'Visual Frame',
        note: 'Side-by-side desk cut: manual intake spreadsheet vs connected single-source pipeline.',
      },
      {
        time: '02:30',
        name: '3 Breakdowns',
        note: 'Walk through qualification lag, scope drift, and forgotten follow-ups with open loops.',
      },
      {
        time: '09:00',
        name: 'Audit & CTA',
        note: 'Calm 5-question viewer check-in pointing naturally to a downloadable architecture brief.',
      },
    ];
    const current = beats[activeIndex] ?? beats[0];

    return (
      <div className="bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6 space-y-4">
        <p className="text-[11px] text-[#E5D2A0] font-medium">
          Sample Packaging Thumbnail &amp; Retention Beat Sheet
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          {/* Photographic Mock Thumbnail Packaging */}
          <div className="sm:col-span-5 aspect-video sm:aspect-auto bg-[#102C23] border border-[#C6A45A]/45 p-4 flex flex-col justify-between relative overflow-hidden">
            <img
              src={STUDIO_IMAGES.youtube}
              alt="Cinema camera studio framing for Episode 01 sample thumbnail"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081912] via-[#081912]/45 to-transparent"
            />
            <span className="relative z-10 text-[9px] text-[#E5D2A0]/90">
              THUMBNAIL CONCEPT A
            </span>
            <p className="relative z-10 font-display text-xl text-[#FFFFFF] leading-tight">
              3 Quiet Workflows That{' '}
              <span className="italic text-[#F1CD6C]">Break at 10 Clients</span>
            </p>
            <div className="relative z-10 flex items-center justify-between text-[9px] text-[#F5F0E4]/85">
              <span className="inline-flex items-center gap-1">
                <Play className="w-2.5 h-2.5 fill-[#E8C15D] text-[#E8C15D]" />
                <span>Episode 01</span>
              </span>
              <span className="tabular-nums">10:45</span>
            </div>
          </div>

          {/* Interactive Timeline Beat Selector */}
          <div className="sm:col-span-7 flex flex-col justify-between gap-2.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {beats.map((beat, idx) => (
                <button
                  key={beat.time}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`p-2 text-left border cursor-pointer transition-colors ${
                    activeIndex === idx
                      ? 'bg-[#C6A45A] text-[#102C23] border-[#E8C15D]'
                      : 'bg-[#15382D] text-[#F5F0E4] border-[#C6A45A]/25 hover:border-[#C6A45A]'
                  }`}
                >
                  <span className="block text-[9px] tabular-nums opacity-80">
                    {beat.time}
                  </span>
                  <span className="block text-[11px] font-semibold">
                    {beat.name}
                  </span>
                </button>
              ))}
            </div>
            <div className="p-3.5 bg-[#102C23] border border-[#C6A45A]/25 text-xs text-[#F5F0E4]/85 leading-relaxed flex-1">
              <span className="font-semibold text-[#E5D2A0] tabular-nums">
                {current.time} · {current.name}:
              </span>{' '}
              {current.note}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'sample-ghostwriting-freedom') {
    const activeChapter = FREEDOM_CHAPTERS[activeIndex] ?? FREEDOM_CHAPTERS[0];

    return (
      <div className="rounded-[4px] bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Full Manuscript Reader · {GHOSTWRITING_PDF_SAMPLE.pageCount} Pages (PDF)
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              By {GHOSTWRITING_PDF_SAMPLE.author} · {GHOSTWRITING_PDF_SAMPLE.date} ·{' '}
              {GHOSTWRITING_PDF_SAMPLE.chapterCount} structured chapters
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-[4px] bg-[#102C23] border border-[#C6A45A]/30 p-1">
              <button
                type="button"
                onClick={() => setViewMode('a')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'a'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Chapter Reader</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('b')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'b'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Full PDF</span>
              </button>
            </div>

            <a
              href={GHOSTWRITING_PDF_SAMPLE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium border border-[#C6A45A]/40 text-[#E5D2A0] hover:bg-[#15382D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>

            <a
              href={GHOSTWRITING_PDF_SAMPLE.url}
              download={GHOSTWRITING_PDF_SAMPLE.fileName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>

        {viewMode === 'a' ? (
          <div className="space-y-4">
            {/* Chapter Selector Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {FREEDOM_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#C6A45A] text-[#05180D] border-[#E8C15D]'
                      : 'bg-[#15382D] text-[#F5F0E4]/85 border-[#C6A45A]/25 hover:border-[#C6A45A]'
                  }`}
                >
                  <span className="tabular-nums opacity-75 mr-1.5">{ch.num}.</span>
                  <span>{ch.title.split(':')[0]}</span>
                </button>
              ))}
            </div>

            {/* Editorial Two-Page Spread */}
            <div className="grid grid-cols-1 md:grid-cols-12 rounded-[4px] overflow-hidden bg-[#FAF7F0] text-[#102C23] border border-[#C6A45A]/45">
              <div className="md:col-span-5 p-6 border-b md:border-b-0 md:border-r border-[#102C23]/12 flex flex-col justify-between bg-[#F4EFE3]">
                <div>
                  <span className="text-[11px] font-medium text-[#176B4D] tabular-nums">
                    Section {activeChapter.num} · {activeChapter.pages}
                  </span>
                  <h4 className="mt-2.5 font-display text-2xl leading-[1.18] text-[#102C23]">
                    {activeChapter.title}
                  </h4>
                  <p className="mt-3 text-xs leading-relaxed text-[#102C23]/72">
                    {activeChapter.secondary}
                  </p>
                </div>
                <p className="mt-6 pt-3 border-t border-[#102C23]/10 text-[10.5px] text-[#102C23]/55">
                  Freedom Is Not Free · {GHOSTWRITING_PDF_SAMPLE.author}
                </p>
              </div>
              <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <blockquote className="font-display text-[17px] sm:text-[18.5px] leading-[1.72] text-[#102C23]/92">
                  “{activeChapter.excerpt}”
                </blockquote>
                <div className="mt-6 pt-3 border-t border-[#C6A45A]/35 flex items-center justify-between text-[11px] text-[#176B4D]">
                  <span>Verbatim excerpt from uploaded PDF</span>
                  <button
                    type="button"
                    onClick={() => setViewMode('b')}
                    className="font-semibold underline underline-offset-4 hover:text-[#102C23] cursor-pointer"
                  >
                    View all 27 pages →
                  </button>
                </div>
              </div>
            </div>

            {/* Compact 11-Chapter Table of Contents */}
            <div className="rounded-[4px] bg-[#102C23] border border-[#C6A45A]/22 p-4">
              <p className="text-[11px] font-semibold text-[#E5D2A0] mb-2.5">
                Complete Table of Contents ({GHOSTWRITING_PDF_SAMPLE.pageCount} Pages)
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#F5F0E4]/82">
                {FREEDOM_TOC.map((entry, idx) => (
                  <li
                    key={entry.label}
                    className="flex items-baseline justify-between gap-2 py-0.5 border-b border-[#C6A45A]/10"
                  >
                    <span className="truncate">
                      <span className="text-[#C6A45A] tabular-nums mr-1.5">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {entry.label}
                    </span>
                    <span className="text-[11px] text-[#E5D2A0]/70 tabular-nums shrink-0">
                      {entry.page}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-full h-[500px] sm:h-[580px] rounded-[4px] overflow-hidden border border-[#C6A45A]/35 bg-[#FFFFFF]">
              <iframe
                src={`${GHOSTWRITING_PDF_SAMPLE.url}#view=FitH`}
                title="Freedom Is Not Free — 27-page Ghostwriting Sample PDF"
                className="w-full h-full border-0"
              />
            </div>
            <p className="text-[11px] text-[#F5F0E4]/68 flex flex-wrap items-center justify-between gap-2">
              <span>
                If your browser does not display embedded PDFs inline, use Open
                PDF or Download above.
              </span>
              <span className="tabular-nums text-[#E5D2A0]/80">
                27 pages · PDF Document
              </span>
            </p>
          </div>
        )}
      </div>
    );
  }

  if (projectId === 'sample-ghostwriting-hollow-sky') {
    const activeScene = HOLLOW_SKY_SCENES[activeIndex] ?? HOLLOW_SKY_SCENES[0];

    return (
      <div className="rounded-[4px] bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Fiction Portfolio Samples · {HOLLOW_SKY_PDF_SAMPLE.pageCount} Pages (PDF)
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              Fantasy horror novel · Horror, thriller, fantasy, drama &amp; romance
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-[4px] bg-[#102C23] border border-[#C6A45A]/30 p-1">
              <button
                type="button"
                onClick={() => setViewMode('a')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'a'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Scene Reader</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('b')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'b'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Full PDF</span>
              </button>
            </div>

            <a
              href={HOLLOW_SKY_PDF_SAMPLE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium border border-[#C6A45A]/40 text-[#E5D2A0] hover:bg-[#15382D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>

            <a
              href={HOLLOW_SKY_PDF_SAMPLE.url}
              download={HOLLOW_SKY_PDF_SAMPLE.fileName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>

        {viewMode === 'a' ? (
          <div className="space-y-4">
            {/* Scene Selector Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {HOLLOW_SKY_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#C6A45A] text-[#05180D] border-[#E8C15D]'
                      : 'bg-[#15382D] text-[#F5F0E4]/85 border-[#C6A45A]/25 hover:border-[#C6A45A]'
                  }`}
                >
                  <span>{scene.tab}</span>
                  <span
                    className={`ml-1.5 text-[10.5px] ${
                      activeIndex === idx ? 'text-[#05180D]/75' : 'text-[#E5D2A0]/70'
                    }`}
                  >
                    ({scene.genre})
                  </span>
                </button>
              ))}
            </div>

            {/* Atmospheric Fiction Two-Page Spread */}
            <div className="grid grid-cols-1 md:grid-cols-12 rounded-[4px] overflow-hidden border border-[#C6A45A]/45">
              <div className="md:col-span-5 p-6 bg-[#102C23] text-[#F5F0E4] border-b md:border-b-0 md:border-r border-[#C6A45A]/25 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-[#E5D2A0] tabular-nums">
                    {activeScene.label} · {activeScene.pages}
                  </span>
                  <h4 className="mt-2 font-display italic text-2xl sm:text-[1.7rem] leading-[1.16] text-[#FFFFFF]">
                    {activeScene.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#C6A45A]">
                    Genre focus: {activeScene.genre}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-[#F5F0E4]/78">
                    {activeScene.craftNote}
                  </p>
                </div>
                <p className="mt-6 pt-3 border-t border-[#C6A45A]/20 text-[10.5px] text-[#E5D2A0]/70">
                  The Hollow Sky · Fantasy Horror Novel
                </p>
              </div>

              <div className="md:col-span-7 p-6 sm:p-7 bg-[#FAF7F0] text-[#102C23] flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <blockquote className="font-display text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#102C23]/92">
                    “{activeScene.opening}”
                  </blockquote>
                  <div className="border-t border-[#102C23]/10 pt-3.5">
                    <span className="block text-[10px] font-semibold text-[#176B4D] mb-1.5">
                      Turning Beat
                    </span>
                    <blockquote className="font-display italic text-[15px] leading-[1.68] text-[#102C23]/88">
                      “{activeScene.turn}”
                    </blockquote>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#C6A45A]/35 flex items-center justify-between text-[11px] text-[#176B4D]">
                  <span>Verbatim from uploaded PDF</span>
                  <button
                    type="button"
                    onClick={() => setViewMode('b')}
                    className="font-semibold underline underline-offset-4 hover:text-[#102C23] cursor-pointer"
                  >
                    Read all 9 pages →
                  </button>
                </div>
              </div>
            </div>

            {/* Ensemble Cast Strip */}
            <div className="rounded-[4px] bg-[#102C23] border border-[#C6A45A]/22 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                <p className="text-[11px] font-semibold text-[#E5D2A0]">
                  Ensemble Cast (from Page 1 Synopsis)
                </p>
                <span className="text-[10.5px] text-[#F5F0E4]/60 italic">
                  Full chapters, synopsis &amp; character guide available on request
                </span>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2 text-xs">
                {HOLLOW_SKY_CAST.map((member) => (
                  <div key={member.name} className="border-t border-[#C6A45A]/12 pt-1.5">
                    <dt className="font-semibold text-[#FFFFFF]">{member.name}</dt>
                    <dd className="text-[#F5F0E4]/72 leading-snug mt-0.5">
                      {member.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-full h-[500px] sm:h-[580px] rounded-[4px] overflow-hidden border border-[#C6A45A]/35 bg-[#FFFFFF]">
              <iframe
                src={`${HOLLOW_SKY_PDF_SAMPLE.url}#view=FitH`}
                title="The Hollow Sky — 9-page Fantasy Horror Novel Portfolio Samples PDF"
                className="w-full h-full border-0"
              />
            </div>
            <p className="text-[11px] text-[#F5F0E4]/68 flex flex-wrap items-center justify-between gap-2">
              <span>
                If your browser does not display embedded PDFs inline, use Open
                PDF or Download above.
              </span>
              <span className="tabular-nums text-[#E5D2A0]/80">
                9 pages · PDF Document
              </span>
            </p>
          </div>
        )}
      </div>
    );
  }

  if (projectId === 'sample-ghostwriting-power-taken') {
    const activeSection =
      POWER_IS_TAKEN_SECTIONS[activeIndex] ?? POWER_IS_TAKEN_SECTIONS[0];

    return (
      <div className="rounded-[4px] bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Personal Growth Essay · {POWER_IS_TAKEN_PDF_SAMPLE.pageCount} Pages (PDF)
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              Self-discipline, humility in learning, rising ambition &amp; self-evaluation
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-[4px] bg-[#102C23] border border-[#C6A45A]/30 p-1">
              <button
                type="button"
                onClick={() => setViewMode('a')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'a'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Essay Reader</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('b')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'b'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Full PDF</span>
              </button>
            </div>

            <a
              href={POWER_IS_TAKEN_PDF_SAMPLE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium border border-[#C6A45A]/40 text-[#E5D2A0] hover:bg-[#15382D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>

            <a
              href={POWER_IS_TAKEN_PDF_SAMPLE.url}
              download={POWER_IS_TAKEN_PDF_SAMPLE.fileName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>

        {viewMode === 'a' ? (
          <div className="space-y-4">
            {/* Principle Selector Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {POWER_IS_TAKEN_SECTIONS.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#C6A45A] text-[#05180D] border-[#E8C15D]'
                      : 'bg-[#15382D] text-[#F5F0E4]/85 border-[#C6A45A]/25 hover:border-[#C6A45A]'
                  }`}
                >
                  {sec.tab}
                </button>
              ))}
            </div>

            {/* Cream Editorial Manifesto Folio */}
            <div className="grid grid-cols-1 md:grid-cols-12 rounded-[4px] overflow-hidden bg-[#FAF7F0] text-[#102C23] border border-[#C6A45A]/50">
              <div className="md:col-span-5 p-6 bg-[#EFE8D8] border-b md:border-b-0 md:border-r border-[#102C23]/12 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-[#176B4D] tabular-nums">
                    Power Is Taken · {activeSection.pages}
                  </span>
                  <h4 className="mt-2.5 font-display text-2xl leading-[1.18] text-[#102C23]">
                    {activeSection.heading}
                  </h4>
                  <p className="mt-4 pt-3 border-t border-[#C6A45A]/45 font-display italic text-sm leading-relaxed text-[#102C23]/85">
                    “{activeSection.highlight}”
                  </p>
                </div>
                <p className="mt-6 text-[10.5px] text-[#102C23]/55">
                  5-Page Nonfiction Essay Sample
                </p>
              </div>

              <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <blockquote className="font-display text-[17px] sm:text-[18px] leading-[1.72] text-[#102C23]/92">
                  “{activeSection.quote}”
                </blockquote>
                <div className="mt-6 pt-3 border-t border-[#C6A45A]/35 flex items-center justify-between text-[11px] text-[#176B4D]">
                  <span>Verbatim excerpt from uploaded PDF</span>
                  <button
                    type="button"
                    onClick={() => setViewMode('b')}
                    className="font-semibold underline underline-offset-4 hover:text-[#102C23] cursor-pointer"
                  >
                    Read all 5 pages →
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-full h-[500px] sm:h-[580px] rounded-[4px] overflow-hidden border border-[#C6A45A]/35 bg-[#FFFFFF]">
              <iframe
                src={`${POWER_IS_TAKEN_PDF_SAMPLE.url}#view=FitH`}
                title="Power Is Taken — 5-page Ghostwriting Essay Sample PDF"
                className="w-full h-full border-0"
              />
            </div>
            <p className="text-[11px] text-[#F5F0E4]/68 flex flex-wrap items-center justify-between gap-2">
              <span>
                If your browser does not display embedded PDFs inline, use Open
                PDF or Download above.
              </span>
              <span className="tabular-nums text-[#E5D2A0]/80">
                5 pages · PDF Document
              </span>
            </p>
          </div>
        )}
      </div>
    );
  }

  if (projectId === 'sample-ghostwriting-nonprofit-collateral') {
    const activeSection =
      NONPROFIT_COLLATERAL_SECTIONS[activeIndex] ??
      NONPROFIT_COLLATERAL_SECTIONS[0];

    return (
      <div className="rounded-[4px] bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Sample Copy Portfolio · Nursey Foundation ·{' '}
              {NONPROFIT_COLLATERAL_PDF_SAMPLE.pageCount} Pages (PDF)
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              Brand messaging, print collateral, event campaigns, fundraising appeals &amp; LinkedIn content
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-[4px] bg-[#102C23] border border-[#C6A45A]/30 p-1">
              <button
                type="button"
                onClick={() => setViewMode('a')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'a'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Copy Reader</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('b')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'b'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Full PDF</span>
              </button>
            </div>

            <a
              href={NONPROFIT_COLLATERAL_PDF_SAMPLE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium border border-[#C6A45A]/40 text-[#E5D2A0] hover:bg-[#15382D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>

            <a
              href={NONPROFIT_COLLATERAL_PDF_SAMPLE.url}
              download={NONPROFIT_COLLATERAL_PDF_SAMPLE.fileName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>

        {viewMode === 'a' ? (
          <div className="space-y-4">
            {/* Section Selector Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {NONPROFIT_COLLATERAL_SECTIONS.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#C6A45A] text-[#05180D] border-[#E8C15D]'
                      : 'bg-[#15382D] text-[#F5F0E4]/85 border-[#C6A45A]/25 hover:border-[#C6A45A]'
                  }`}
                >
                  {sec.tab}
                </button>
              ))}
            </div>

            {/* Crisp Editorial Copy Sheet mirroring left-ruled blocks */}
            <div className="rounded-[4px] overflow-hidden bg-[#FFFFFF] text-[#102C23] border border-[#C6A45A]/50 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#102C23]/12">
                <div>
                  <h4 className="font-display text-2xl leading-tight text-[#102C23]">
                    {activeSection.heading}
                  </h4>
                  <p className="mt-1 text-xs text-[#102C23]/70">
                    {activeSection.summary}
                  </p>
                </div>
                <span className="text-[11px] font-medium text-[#176B4D] tabular-nums shrink-0">
                  {activeSection.pages} of {NONPROFIT_COLLATERAL_PDF_SAMPLE.pageCount}
                </span>
              </div>

              <div className="space-y-3">
                {activeSection.blocks.map((block) => (
                  <div
                    key={block.label}
                    className="bg-[#EEF3F0]/80 border-l-[3px] border-[#176B4D] px-4 py-3 space-y-1"
                  >
                    <span className="block text-[10px] font-semibold tracking-[0.05em] text-[#176B4D]">
                      {block.label}
                    </span>
                    <p className="font-display text-base sm:text-lg font-medium text-[#102C23] leading-snug">
                      {block.title}
                    </p>
                    <p className="text-xs sm:text-[13px] leading-[1.68] text-[#102C23]/88">
                      {block.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#102C23]/12 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#102C23]/68">
                <span className="italic">{activeSection.footnote}</span>
                <button
                  type="button"
                  onClick={() => setViewMode('b')}
                  className="font-semibold text-[#176B4D] underline underline-offset-4 hover:text-[#102C23] whitespace-nowrap cursor-pointer"
                >
                  View all 6 pages →
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-full h-[500px] sm:h-[580px] rounded-[4px] overflow-hidden border border-[#C6A45A]/35 bg-[#FFFFFF]">
              <iframe
                src={`${NONPROFIT_COLLATERAL_PDF_SAMPLE.url}#view=FitH`}
                title="Nonprofit Marketing Collateral — 6-page Sample Copy Portfolio PDF"
                className="w-full h-full border-0"
              />
            </div>
            <p className="text-[11px] text-[#F5F0E4]/68 flex flex-wrap items-center justify-between gap-2">
              <span>
                If your browser does not display embedded PDFs inline, use Open
                PDF or Download above.
              </span>
              <span className="tabular-nums text-[#E5D2A0]/80">
                6 pages · PDF Document
              </span>
            </p>
          </div>
        )}
      </div>
    );
  }

  if (projectId === 'sample-ghostwriting-what-the-dark-wears') {
    const activeBeat =
      WHAT_THE_DARK_WEARS_BEATS[activeIndex] ?? WHAT_THE_DARK_WEARS_BEATS[0];

    return (
      <div className="rounded-[4px] bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
          <div>
            <p className="text-[11px] text-[#E5D2A0] font-medium">
              Fiction Sample Chapter · {WHAT_THE_DARK_WEARS_PDF_SAMPLE.pageCount} Pages (PDF)
            </p>
            <p className="text-xs text-[#F5F0E4]/70">
              Chapter One: “The Quiet Hour” · Fantasy, horror, thriller, drama &amp; romance
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-[4px] bg-[#102C23] border border-[#C6A45A]/30 p-1">
              <button
                type="button"
                onClick={() => setViewMode('a')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'a'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Chapter Reader</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('b')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'b'
                    ? 'bg-[#C6A45A] text-[#05180D]'
                    : 'text-[#F5F0E4]/80 hover:text-[#FFFFFF]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Full PDF</span>
              </button>
            </div>

            <a
              href={WHAT_THE_DARK_WEARS_PDF_SAMPLE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium border border-[#C6A45A]/40 text-[#E5D2A0] hover:bg-[#15382D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>

            <a
              href={WHAT_THE_DARK_WEARS_PDF_SAMPLE.url}
              download={WHAT_THE_DARK_WEARS_PDF_SAMPLE.fileName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>

        {viewMode === 'a' ? (
          <div className="space-y-4">
            {/* Story Beat Selector Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {WHAT_THE_DARK_WEARS_BEATS.map((beat, idx) => (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#C6A45A] text-[#05180D] border-[#E8C15D]'
                      : 'bg-[#15382D] text-[#F5F0E4]/85 border-[#C6A45A]/25 hover:border-[#C6A45A]'
                  }`}
                >
                  {beat.tab}
                </button>
              ))}
            </div>

            {/* Candlelit Cover + Parchment Chapter Spread */}
            <div className="grid grid-cols-1 md:grid-cols-12 rounded-[4px] overflow-hidden border border-[#C6A45A]/45">
              <div className="md:col-span-5 p-6 bg-[#06140F] text-[#F5F0E4] border-b md:border-b-0 md:border-r border-[#C6A45A]/28 flex flex-col justify-between">
                <div>
                  <span className="text-[10.5px] font-medium text-[#E5D2A0] tabular-nums">
                    {activeBeat.pages}
                  </span>
                  <h4 className="mt-2 font-display text-2xl sm:text-[1.7rem] leading-[1.16] text-[#FFFFFF]">
                    {activeBeat.heading}
                  </h4>
                  <p className="mt-1 font-display italic text-sm text-[#E5D2A0]/88">
                    {activeBeat.subhead}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#C6A45A]/20 text-xs leading-relaxed text-[#F5F0E4]/78">
                    {activeBeat.craftNote}
                  </p>
                </div>
                <p className="mt-6 text-[10.5px] text-[#C6A45A]/80">
                  {activeBeat.label}
                </p>
              </div>

              <div className="md:col-span-7 p-6 sm:p-7 bg-[#FAF7F0] text-[#102C23] flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <blockquote className="font-display text-[16px] sm:text-[17px] leading-[1.72] text-[#102C23]/92">
                    “{activeBeat.quote}”
                  </blockquote>
                  <div className="border-t border-[#102C23]/12 pt-3.5">
                    <p className="font-display italic text-[14.5px] leading-[1.68] text-[#102C23]/84">
                      {activeBeat.secondary}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#C6A45A]/35 flex items-center justify-between text-[11px] text-[#176B4D]">
                  <span>Verbatim excerpt · Chapter Two continues…</span>
                  <button
                    type="button"
                    onClick={() => setViewMode('b')}
                    className="font-semibold underline underline-offset-4 hover:text-[#102C23] cursor-pointer"
                  >
                    Read all 4 pages →
                  </button>
                </div>
              </div>
            </div>

            {/* Five-Character Cabin Ensemble */}
            <div className="rounded-[4px] bg-[#102C23] border border-[#C6A45A]/22 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                <p className="text-[11px] font-semibold text-[#E5D2A0]">
                  Chapter One Ensemble (Halloran Cabin)
                </p>
                <span className="text-[10.5px] text-[#F5F0E4]/60 italic">
                  Sample chapter for ghostwriting review
                </span>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2 text-xs">
                {WHAT_THE_DARK_WEARS_CAST.map((member) => (
                  <div key={member.name} className="border-t border-[#C6A45A]/12 pt-1.5">
                    <dt className="font-semibold text-[#FFFFFF]">{member.name}</dt>
                    <dd className="text-[#F5F0E4]/72 leading-snug mt-0.5">
                      {member.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-full h-[500px] sm:h-[580px] rounded-[4px] overflow-hidden border border-[#C6A45A]/35 bg-[#FFFFFF]">
              <iframe
                src={`${WHAT_THE_DARK_WEARS_PDF_SAMPLE.url}#view=FitH`}
                title="What the Dark Wears — 4-page Sample Chapter PDF"
                className="w-full h-full border-0"
              />
            </div>
            <p className="text-[11px] text-[#F5F0E4]/68 flex flex-wrap items-center justify-between gap-2">
              <span>
                If your browser does not display embedded PDFs inline, use Open
                PDF or Download above.
              </span>
              <span className="tabular-nums text-[#E5D2A0]/80">
                4 pages · PDF Document
              </span>
            </p>
          </div>
        )}
      </div>
    );
  }

  // Ghostwriting demonstration specimen: Book Spread vs Executive Essay
  return (
    <div className="rounded-[4px] bg-[#0B1F19] text-[#F5F0E4] border border-[#C6A45A]/35 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6A45A]/20">
        <p className="text-[11px] text-[#E5D2A0] font-medium">
          Multi-Format Voice Specimen (One Interview → Two Formats)
        </p>
        <div className="flex items-center gap-1 bg-[#102C23] border border-[#C6A45A]/30 p-1">
          <button
            type="button"
            onClick={() => setViewMode('a')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
              viewMode === 'a'
                ? 'bg-[#C6A45A] text-[#102C23]'
                : 'text-[#F5F0E4]/75 hover:text-[#FFFFFF]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Book Spread</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('b')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
              viewMode === 'b'
                ? 'bg-[#C6A45A] text-[#102C23]'
                : 'text-[#F5F0E4]/75 hover:text-[#FFFFFF]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Executive Essay</span>
          </button>
        </div>
      </div>

      <div className="mt-4">
        {viewMode === 'a' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 bg-[#FAF7F0] text-[#102C23] border border-[#C6A45A]/50">
            <div className="p-5 sm:border-r border-b sm:border-b-0 border-[#102C23]/15 flex flex-col justify-between">
              <span className="text-[10px] text-[#176B4D]">
                Chapter One · p. 14
              </span>
              <p className="font-display text-2xl italic leading-snug my-3">
                On Building Things That Outlast Urgency
              </p>
              <span className="text-[10px] text-[#102C23]/55">
                The Quiet Scale · Demonstration Manuscript
              </span>
            </div>
            <div className="p-5 leading-[1.78] text-[#102C23]/84 font-display text-[15px]">
              “Urgency is easy to manufacture; clarity takes discipline. Every
              ambitious company eventually reaches a Tuesday afternoon where the
              habits that got it off the ground no longer keep it steady.”
            </div>
          </div>
        ) : (
          <div className="bg-[#FFFFFF] text-[#102C23] border border-[#102C23]/15 p-5 space-y-2.5 text-xs leading-[1.72]">
            <p className="text-[10px] font-semibold text-[#176B4D]">
              Executive LinkedIn Dispatch · Sample Adaptation
            </p>
            <p className="font-semibold text-sm text-[#102C23]">
              Most leaders add tools when they should subtract noise.
            </p>
            <p className="text-[#102C23]/80">
              After a certain stage of growth, another dashboard rarely fixes a
              stalled team. Durable progress usually starts with one plain list:
              what are we still doing purely out of habit?
            </p>
            <p className="text-[#102C23]/60 text-[11px]">
              Adapted from Chapter One · Annotated for executive review
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
