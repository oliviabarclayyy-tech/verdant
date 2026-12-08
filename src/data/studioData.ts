import { STUDIO_IMAGES } from '../config/siteConfig';

export type ServiceId =
  | 'sales-strategy'
  | 'web-development'
  | 'business-automation'
  | 'email-marketing'
  | 'youtube-strategy'
  | 'ghostwriting';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  ctaLabel: string;
  featured?: boolean;
}

export type PortfolioCategory =
  | 'All'
  | 'Website Development'
  | 'Website Redesign'
  | 'Sales & Marketing Automation'
  | 'Email Campaigns'
  | 'YouTube Content'
  | 'Ghostwriting';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Website Development',
  'Website Redesign',
  'Sales & Marketing Automation',
  'Email Campaigns',
  'YouTube Content',
  'Ghostwriting',
];

export type ProjectVisualType =
  | 'image'
  | 'automation-blueprint'
  | 'email-lifecycle';

export interface PdfAttachment {
  url: string;
  fileName: string;
  pageCount: number;
  author?: string;
  date?: string;
  chapterCount: number;
  unitLabel: string;
  availabilityNote?: string;
}

export const GHOSTWRITING_PDF_SAMPLE: PdfAttachment = {
  url: '/assets/aistudio/Freedom_Is_Not_Free__1__96806e91.pdf',
  fileName: 'Freedom_Is_Not_Free.pdf',
  pageCount: 27,
  author: 'Oluwaseun',
  date: 'Dec 8, 2026',
  chapterCount: 11,
  unitLabel: '11 chapters',
};

export const HOLLOW_SKY_PDF_SAMPLE: PdfAttachment = {
  url: '/assets/aistudio/The_Hollow_Sky_Portfolio_Samples_dfbfee25.pdf',
  fileName: 'The_Hollow_Sky_Portfolio_Samples.pdf',
  pageCount: 9,
  chapterCount: 3,
  unitLabel: '3 sample scenes',
  availabilityNote:
    'Full chapters, a synopsis, and a character guide are available on request.',
};

export const POWER_IS_TAKEN_PDF_SAMPLE: PdfAttachment = {
  url: '/assets/aistudio/Power_Is_Taken_4907cdce.pdf',
  fileName: 'Power_Is_Taken.pdf',
  pageCount: 5,
  chapterCount: 5,
  unitLabel: '5 core principles',
};

export const NONPROFIT_COLLATERAL_PDF_SAMPLE: PdfAttachment = {
  url: '/assets/aistudio/Nonprofit_Marketing_Collateral_Samples__1__eaed975b.pdf',
  fileName: 'Nonprofit_Marketing_Collateral_Samples.pdf',
  pageCount: 6,
  chapterCount: 5,
  unitLabel: '5 copy sections',
  availabilityNote:
    'Note from PDF: The samples inside are illustrative writing samples with bracketed placeholders [like this] to swap for real names, dates, and figures.',
};

export const WHAT_THE_DARK_WEARS_PDF_SAMPLE: PdfAttachment = {
  url: '/assets/aistudio/What_the_Dark_Wears_Sample_Chapter_d8ad1498.pdf',
  fileName: 'What_the_Dark_Wears_Sample_Chapter.pdf',
  pageCount: 4,
  chapterCount: 1,
  unitLabel: 'Chapter One sample',
  availabilityNote:
    'Sample chapter for ghostwriting review — Chapter Two continues on request.',
};

export interface VisualSampleItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  role: string;
  title: string;
  caption: string;
  scriptCue: string;
}

export const YOUTUBE_VISUAL_SAMPLES: VisualSampleItem[] = [
  {
    id: 'yt-thumbnail-lost-it-all',
    src: '/assets/aistudio/VeniceAI_b0z_F-nhffzCoI_3_8ba6e8b2.png',
    alt: 'YouTube thumbnail sample featuring a moody desk lamp, candlestick stock chart on a laptop, flying dollar bills, and bold text reading I LOST IT ALL',
    label: '01 · Thumbnail Packaging',
    role: 'High-Contrast Hook Frame',
    title: '“I LOST IT ALL” — Finance & Storytime Thumbnail',
    caption:
      'High-stakes visual packaging built around one focal emotion, strong tungsten-and-shadow contrast, and bold four-word mobile legibility.',
    scriptCue:
      '00:00 Cold Open: “I closed the laptop at 2:14 a.m. staring at a red chart that used to be three years of savings.”',
  },
  {
    id: 'yt-scene-rainy-diner',
    src: '/assets/aistudio/VeniceAI_s4Bhks-B55BDvj_0_a82c517d.png',
    alt: 'Cinematic late-night diner seen through a rain-streaked window with pink neon glow and two people seated across from each other in a booth',
    label: '02 · Visual Direction',
    role: 'Documentary & Essay Scene Frame',
    title: 'Late-Night Diner — Narrative B-Roll Direction',
    caption:
      'Moody wide framing used in visual script briefs to establish setting, slow the emotional pace, and hold viewer attention during key voiceover turns.',
    scriptCue:
      '01:15 Story Beat: Hold wide exterior rain shot; layer room tone underneath quiet reflective narration before cutting closer.',
  },
  {
    id: 'yt-desk-script-sheet',
    src: '/assets/aistudio/VeniceAI_s4Bhks-B55BDvj_1_48345840.png',
    alt: 'Overhead wooden desk view with open printed script book, red editing pen, black coffee mug, loose beat-sheet pages, and vintage film reel in window light',
    label: '03 · Script & Beat Sheet',
    role: 'Pre-Production Drafting',
    title: 'Open Script Draft & Revision Desk',
    caption:
      'Every video begins on paper: tight spoken-word drafts, red-pen retention cuts, and structured scene sheets mapped before a camera rolls.',
    scriptCue:
      'Editorial Pass: Trim throat-clearing intros, sharpen open loops between chapters, and verify every 45 seconds earns the next.',
  },
];

export interface PortfolioProject {
  id: string;
  title: string;
  brandConcept: string;
  category: Exclude<PortfolioCategory, 'All'>;
  serviceId: ServiceId;
  year: string;
  scopeLabel: string;
  visualType: ProjectVisualType;
  image?: string;
  imageAlt: string;
  summary: string;
  scenario: string;
  approach: string[];
  deliverables: string[];
  designFocus: string;
  featuredSpan?: boolean;
  isOriginalSample?: boolean;
  pdfAttachment?: PdfAttachment;
  visualSamples?: VisualSampleItem[];
  samplePreview?: {
    heading: string;
    type: 'script' | 'excerpt' | 'checklist' | 'email' | 'workflow';
    items: Array<{ label: string; detail: string; meta?: string }>;
  };
}

export interface ProcessStep {
  number: string;
  title: string;
  cadence: string;
  description: string;
  outputs: string[];
}

export interface WhyChoosePillar {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'sales-strategy',
    number: '01.',
    title: 'Sales Strategy & Business Growth',
    shortTitle: 'Sales Strategy',
    summary:
      'Structured revenue plans, clear offer positioning, and repeatable acquisition pipelines designed to turn steady attention into qualified conversations and long-term clients.',
    deliverables: [
      'Offer architecture & pricing tiers',
      'Lead generation & outreach playbooks',
      'CRM pipeline design & sales scripts',
    ],
    idealFor: 'Service firms, consultants, and B2B teams seeking predictable deal flow',
    ctaLabel: 'Plan Your Growth Strategy',
    featured: true,
  },
  {
    id: 'web-development',
    number: '02.',
    title: 'Website Development & Website Redesign',
    shortTitle: 'Web Development',
    summary:
      'Fast, responsive, conversion-focused websites built from the ground up or rebuilt from dated layouts. Every page balances refined brand design with clear visitor pathways and clean technical SEO.',
    deliverables: [
      'Custom responsive web design & build',
      'Full site audits & structural redesigns',
      'On-page SEO, speed & analytics setup',
    ],
    idealFor: 'Growing brands whose current site under-represents the quality of their work',
    ctaLabel: 'Discuss a Website Build',
    featured: true,
  },
  {
    id: 'business-automation',
    number: '03.',
    title: 'Business Automation & Workflow Integration',
    shortTitle: 'Business Automation',
    summary:
      'Eliminate repetitive manual admin by connecting your forms, CRM, invoicing, scheduling, and internal workspace tools into dependable, documented workflows your team can trust.',
    deliverables: [
      'End-to-end client onboarding pipelines',
      'Make, Zapier & API tool integrations',
      'Automated reporting & task handoffs',
    ],
    idealFor: 'Founders and operations teams losing hours each week to manual data entry',
    ctaLabel: 'Automate Your Workflows',
  },
  {
    id: 'email-marketing',
    number: '04.',
    title: 'Email Marketing & Klaviyo Automation',
    shortTitle: 'Email & Klaviyo',
    summary:
      'Lifecycle email systems and campaign calendars crafted for retention and repeat revenue. We map segmentation, design readable templates, write plain-spoken copy, and configure automated Klaviyo flows.',
    deliverables: [
      'Welcome, abandoned cart & win-back flows',
      'Audience segmentation & deliverability setup',
      'Monthly campaign strategy & copywriting',
    ],
    idealFor: 'E-commerce stores and digital brands ready to own their customer relationships',
    ctaLabel: 'Build Your Email System',
  },
  {
    id: 'youtube-strategy',
    number: '05.',
    title: 'YouTube Content Strategy & Scriptwriting',
    shortTitle: 'YouTube Strategy',
    summary:
      'Research-led channel positioning, packaging angles, and retention-focused scripts that help founders and educators publish authoritative videos without spending their weekends staring at a blank page.',
    deliverables: [
      'Topic research, title & thumbnail briefs',
      'Full word-for-word scripts & hook options',
      'Publishing cadence & conversion funnels',
    ],
    idealFor: 'Executive brands, B2B educators, and creators building inbound authority',
    ctaLabel: 'Shape Your Channel Strategy',
  },
  {
    id: 'ghostwriting',
    number: '06.',
    title: 'Professional Ghostwriting',
    shortTitle: 'Ghostwriting',
    summary:
      'Thought leadership articles, executive LinkedIn series, newsletters, books, and brand manifestos written closely in your own voice—preserving your ideas, nuance, and credibility.',
    deliverables: [
      'Executive LinkedIn & newsletter writing',
      'Long-form articles, white papers & essays',
      'Fiction & nonfiction books, outlines & manuscripts',
    ],
    idealFor: 'Busy founders, specialists, and leaders with strong ideas and limited writing time',
    ctaLabel: 'Start a Writing Project',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'demo-web-dev-alder',
    title: 'Alder & Stone Architecture',
    brandConcept: 'Concept Demonstration · Bespoke Residential Practice',
    category: 'Website Development',
    serviceId: 'web-development',
    year: '2026 Concept',
    scopeLabel: 'Full Website Build · Information Architecture · SEO',
    visualType: 'image',
    image: STUDIO_IMAGES.webDev,
    imageAlt:
      'Web designer typing at a lived-in walnut desk beside an olive plant, spiral paper wireframes, and ceramic tea cup in natural window light',
    summary:
      'A ground-up website concept illustrating how a boutique architectural practice can pair calm editorial photography with direct consultation booking and fast page load performance.',
    scenario:
      'Hypothetical brief: A newly independent studio needed an authoritative digital flagship capable of attracting high-value residential commissions without visual clutter.',
    approach: [
      'Structured navigation around three clear visitor intents: viewing work, understanding studio process, and requesting a site consultation.',
      'Paired restrained serif typography with full-bleed project galleries and concise specification tables.',
      'Engineered semantic HTML landmarks, clean metadata, responsive image sizing, and an inline project inquiry flow.',
    ],
    deliverables: [
      'Responsive multi-section React architecture',
      'Modular case-study gallery & inquiry form',
      'Technical SEO schema & accessibility audit',
      'Brand typography & colour token documentation',
    ],
    designFocus:
      'Demonstrates spatial discipline, restrained green-and-ivory editorial framing, and friction-free lead capture.',
    featuredSpan: true,
    samplePreview: {
      heading: 'Demonstration Architecture Breakdown',
      type: 'checklist',
      items: [
        {
          label: 'Primary Navigation',
          detail: 'Single-row 3-zone header leading directly to Projects, Practice, Process, and Consultation.',
          meta: 'UX Structure',
        },
        {
          label: 'Performance Target',
          detail: 'Lightweight component bundle, lazy-loaded media assets, and system-safe motion preferences.',
          meta: 'Engineering',
        },
        {
          label: 'Conversion Flow',
          detail: 'Contextual consultation prompts placed after project specs with budget and site-location fields.',
          meta: 'Lead Capture',
        },
      ],
    },
  },
  {
    id: 'demo-web-redesign-marlowe',
    title: 'Marlowe Advisory Group',
    brandConcept: 'Concept Demonstration · Private Commercial Consultancy',
    category: 'Website Redesign',
    serviceId: 'web-development',
    year: '2026 Concept',
    scopeLabel: 'Brand Refresh · UX Overhaul · Responsive Rebuild',
    visualType: 'image',
    image: STUDIO_IMAGES.webRedesign,
    imageAlt:
      'Senior designer arranging warm ivory cotton paper swatches, deep emerald linen fabric, and brushed brass chip across a walnut table',
    summary:
      'A desktop-and-tablet redesign study showing how a legacy advisory firm can transition from dense, text-heavy brochures into a crisp, trustworthy digital presence.',
    scenario:
      'Hypothetical brief: An established consultancy had outgrown its six-year-old template site—prospects struggled to scan service lines or navigate comfortably on tablets and phones.',
    approach: [
      'Reorganized 18 fragmented pages into 6 focused service pathways with clear audience positioning.',
      'Introduced high-contrast editorial typography and scannable summary cards for time-pressed decision makers.',
      'Rebuilt the mobile navigation and booking touchpoints to eliminate multi-step PDF downloads.',
    ],
    deliverables: [
      'Before/after UX architecture & sitemap audit',
      'Desktop, tablet & mobile component system',
      'Rewritten service positioning & headline copy',
      'Redirect plan to preserve existing search rankings',
    ],
    designFocus:
      'Demonstrates multi-device consistency, editorial hierarchy, and clarity for complex B2B offerings.',
    featuredSpan: true,
    samplePreview: {
      heading: 'Key Structural Shifts (Before → Redesigned)',
      type: 'checklist',
      items: [
        {
          label: 'Navigation Depth',
          detail: 'Reduced nested dropdown clutter from 18 scattered pages to 5 top-level pathways.',
          meta: 'Clarity',
        },
        {
          label: 'Reading Hierarchy',
          detail: 'Replaced dense 10-line paragraphs with executive summaries and expandable capability briefs.',
          meta: 'Editorial UX',
        },
        {
          label: 'Inquiry Routing',
          detail: 'Added service-aware inquiry forms that pre-route leads to the right advisory partner.',
          meta: 'Operations',
        },
      ],
    },
  },
  {
    id: 'demo-automation-kestrel',
    title: 'Kestrel Client Onboarding System',
    brandConcept: 'Concept Demonstration · B2B Service Pipeline',
    category: 'Sales & Marketing Automation',
    serviceId: 'business-automation',
    year: '2026 Concept',
    scopeLabel: 'CRM Integration · Automated Handoff · Documentation',
    visualType: 'automation-blueprint',
    image: STUDIO_IMAGES.automationHub,
    imageAlt:
      'Operations strategist writing workflow notes in a leather journal beside a laptop, brass lamp, and bookshelves in a dark green room',
    summary:
      'An end-to-end sales and onboarding blueprint connecting inbound website inquiries directly to CRM records, calendar booking, proposal templates, and Slack/workspace notifications.',
    scenario:
      'Hypothetical brief: A 10-person consultancy manually copied form entries into spreadsheets, drafted repetitive follow-up emails, and created client folders by hand after every signed proposal.',
    approach: [
      'Mapped every touchpoint from initial website inquiry to first kickoff call to isolate manual bottlenecks.',
      'Designed conditional routing rules so qualified leads receive immediate tailored responses while complex briefs flag a senior strategist.',
      'Included human-in-the-loop approval checkpoints and error notifications so nothing sends blindly.',
    ],
    deliverables: [
      'Visual workflow blueprint & edge-case map',
      'Connected form → CRM → calendar → folder automation',
      'Standardized follow-up & kickoff email templates',
      'Plain-English SOP manual for internal team handover',
    ],
    designFocus:
      'Demonstrates reliable automation logic with error logging, clear ownership, and zero brittle shortcuts.',
    samplePreview: {
      heading: '5-Stage Automated Pipeline Sample',
      type: 'workflow',
      items: [
        {
          label: '01. Trigger — Inquiry Submitted',
          detail: 'Form validates contact details, captures service selection, and applies UTM source tags.',
          meta: 'Webhook',
        },
        {
          label: '02. Enrich & Route — CRM Deal Created',
          detail: 'Creates or updates contact record, avoids duplicates, and assigns pipeline stage by scope.',
          meta: 'HubSpot / Pipedrive',
        },
        {
          label: '03. Respond — Tailored Acknowledgement',
          detail: 'Sends branded summary email with relevant preparation guide and calendar link.',
          meta: 'Under 2 min',
        },
        {
          label: '04. Alert — Team Notification',
          detail: 'Posts concise brief card to internal channel with one-click CRM link and SLA reminder.',
          meta: 'Slack / Teams',
        },
        {
          label: '05. Onboard — Proposal Signed',
          detail: 'Generates invoice draft, shared client drive folder, kickoff checklist, and welcome note.',
          meta: 'Make / Zapier',
        },
      ],
    },
  },
  {
    id: 'demo-email-solstice',
    title: 'Solstice Botanicals Lifecycle Flows',
    brandConcept: 'Concept Demonstration · Direct-to-Consumer Skincare',
    category: 'Email Campaigns',
    serviceId: 'email-marketing',
    year: '2026 Concept',
    scopeLabel: 'Klaviyo Architecture · Copywriting · Template Design',
    visualType: 'email-lifecycle',
    image: STUDIO_IMAGES.emailKlaviyo,
    imageAlt:
      'Woman in an oatmeal knit sweater seated in a sunlit linen armchair holding a ceramic espresso cup while reading on her smartphone',
    summary:
      'A modular Klaviyo email system illustrating welcome onboarding, cart recovery, and post-purchase education designed for calm brand tone and high readability on mobile.',
    scenario:
      'Hypothetical brief: An online botanical goods brand relied solely on occasional discount blasts, leaving first-time subscribers and repeat buyers without structured communication.',
    approach: [
      'Replaced heavy image-only flyers with fast-loading hybrid HTML templates that stay legible even with dark mode or blocked images.',
      'Sequenced educational value—ingredient sourcing, routine guides, and founder notes—ahead of promotional nudges.',
      'Built clean conditional splits distinguishing first-time visitors from returning customers.',
    ],
    deliverables: [
      '4-part Welcome Series architecture & copy',
      '3-part Abandoned Checkout recovery sequence',
      'Post-purchase care & replenishment reminders',
      'Reusable Klaviyo design block library',
    ],
    designFocus:
      'Demonstrates lifecycle sequencing, accessible contrast, and restraint over noisy discount templates.',
    samplePreview: {
      heading: 'Welcome Series Sequence Outline',
      type: 'email',
      items: [
        {
          label: 'Email 01 · Immediate — The Quiet Welcome',
          detail: 'Subject: "Welcome to Solstice — our guide to simpler rituals." Brand promise, curated starting trio, clean CTA.',
          meta: 'Day 0',
        },
        {
          label: 'Email 02 · Brand Craft & Sourcing',
          detail: 'Subject: "Why we formulate in small seasonal batches." Ingredient transparency and origin story.',
          meta: 'Day 3',
        },
        {
          label: 'Email 03 · Routine Guidance',
          detail: 'Subject: "Choosing the right balance for your skin." Short quiz/selector links to segment future sends.',
          meta: 'Day 6',
        },
        {
          label: 'Email 04 · First-Order Invitation',
          detail: 'Subject: "Ready when you are — your welcome note inside." Polite reminder for non-buyers only (conditional split).',
          meta: 'Day 10',
        },
      ],
    },
  },
  {
    id: 'sample-youtube-visual-reel',
    title: 'YouTube Scriptwriting & Thumbnail Visuals',
    brandConcept: 'Original Visual Samples · Packaging, Scene Direction & Drafting',
    category: 'YouTube Content',
    serviceId: 'youtube-strategy',
    year: 'Visual Samples',
    scopeLabel: '3 Visual Frames · Thumbnail Packaging · B-Roll & Script Direction',
    visualType: 'image',
    image: YOUTUBE_VISUAL_SAMPLES[2].src,
    imageAlt: YOUTUBE_VISUAL_SAMPLES[2].alt,
    summary:
      'Three visual direction samples for YouTube scriptwriting—spanning a high-contrast “I LOST IT ALL” thumbnail concept, a cinematic rain-streaked diner narrative frame, and a printed script-revision desk study.',
    scenario:
      'Strong YouTube episodes align three elements before filming begins: a click-worthy thumbnail hook, deliberate visual scene cues baked into the script, and tight spoken-word drafting engineered for viewer retention.',
    approach: [
      'Thumbnail Packaging (“I LOST IT ALL”): Pairs warm tungsten light, flying banknotes, and a red candlestick chart with stark 4-word typography built to stay legible at mobile feed size.',
      'Narrative Scene Direction (Rainy Diner): Shows how documentary and video-essay scripts pair atmospheric widescreen framing with calm pacing during pivotal voiceover beats.',
      'Pre-Production Script Drafting (Open Script Desk): Represents our line-editing workflow—cutting redundant openings, marking visual cues, and checking rhythm before production.',
    ],
    deliverables: [
      'High-contrast YouTube thumbnail visual concept (16:9)',
      'Atmospheric documentary B-roll & scene frame references',
      'Annotated spoken-word script & beat-sheet structure',
      'Aligned title, hook & retention pacing cues',
    ],
    designFocus:
      'Demonstrates cohesive visual storytelling across click packaging, atmospheric scene direction, and editorial script craft.',
    isOriginalSample: true,
    visualSamples: YOUTUBE_VISUAL_SAMPLES,
    samplePreview: {
      heading: 'Matching Script & Packaging Notes (3 Frames)',
      type: 'script',
      items: [
        {
          label: 'Frame 01 · Thumbnail Packaging — “I LOST IT ALL”',
          detail:
            'High-contrast focal bar + clear tension cues (falling currency, red market chart, late-night desk lamp) designed to communicate the entire story hook in under a second.',
          meta: '16:9 Thumbnail',
        },
        {
          label: 'Frame 02 · Scene Direction — Late-Night Diner in Rain',
          detail:
            'Widescreen establishing shot behind rain-streaked glass with neon contrast—ideal for reflective storytelling turns, interviews, and documentary transitions.',
          meta: 'Narrative B-Roll',
        },
        {
          label: 'Frame 03 · Script Drafting — Open Manuscript & Beat Sheets',
          detail:
            'Structured opening hook, chapter beats, and red-pen revision pass so every minute flows naturally when read aloud on camera or in voiceover.',
          meta: 'Pre-Production',
        },
      ],
    },
  },
  {
    id: 'demo-youtube-northfield',
    title: 'Founder Authority Channel Blueprint',
    brandConcept: 'Concept Demonstration · B2B Strategy & Operations Series',
    category: 'YouTube Content',
    serviceId: 'youtube-strategy',
    year: '2026 Concept',
    scopeLabel: 'Channel Positioning · Packaging · Retention Script',
    visualType: 'image',
    image: STUDIO_IMAGES.youtube,
    imageAlt:
      'Modern executive YouTube studio with cinema camera, fluted forest green acoustic paneling, warm tungsten lighting, and brass desk lamp',
    summary:
      'A complete YouTube launch framework and sample episode script showing how a founder-led B2B channel converts thoughtful educational videos into qualified inbound discovery calls.',
    scenario:
      'Hypothetical brief: A business operations advisor wanted to turn years of client insights into a bi-weekly YouTube library without chasing viral gimmicks.',
    approach: [
      'Balanced search-driven evergreen topics (problem-aware buyers) with perspective essays (authority building).',
      'Crafted tight 45-second openings that state the stakes, show the roadmap, and remove rambling channel intros.',
      'Structured natural mid-video and end-screen callouts leading to a practical checklist download rather than hard sells.',
    ],
    deliverables: [
      '3-pillar quarterly content calendar (12 topics)',
      'Title & thumbnail brief variations per episode',
      'Full spoken-word scripts with B-roll & visual cues',
      'Repurposing outline for LinkedIn & email newsletters',
    ],
    designFocus:
      'Demonstrates pacing, clear spoken cadence, and strategic alignment between video topics and paid services.',
    samplePreview: {
      heading: 'Sample Script Architecture — Episode 01 (11 min)',
      type: 'script',
      items: [
        {
          label: '00:00 – 00:40 · Opening Hook',
          detail: '"Most growing agencies don’t hit a lead problem first—they hit a handoff problem. Here are the three quiet workflows that break right around ten clients."',
          meta: 'Direct Stakes',
        },
        {
          label: '00:40 – 02:30 · The Context Frame',
          detail: 'Visual whiteboard comparing a manual spreadsheet intake with a single-source CRM flow. Plain examples, zero jargon.',
          meta: 'Visual Cue',
        },
        {
          label: '02:30 – 09:00 · Three Core Breakdowns',
          detail: 'Structured segments with open-loop transitions: (1) Qualification lag, (2) Scope drift after sign-off, (3) Forgotten follow-ups.',
          meta: 'Retention',
        },
        {
          label: '09:00 – 10:45 · Practical Audit & Next Step',
          detail: 'Viewer self-check across 5 questions + calm invitation to explore the companion architecture guide.',
          meta: 'Soft CTA',
        },
      ],
    },
  },
  {
    id: 'sample-ghostwriting-freedom',
    title: 'Freedom Is Not Free',
    brandConcept: 'Original Writing Sample · Long-Form Essay & Book Manuscript',
    category: 'Ghostwriting',
    serviceId: 'ghostwriting',
    year: 'Dec 2026',
    scopeLabel: '27-Page PDF · 11 Chapters · Full Manuscript Sample',
    visualType: 'image',
    image: STUDIO_IMAGES.ghostwriting,
    imageAlt:
      'Forest green linen hardcover book beside ivory deckle-edge manuscript pages and brass pen representing the Freedom Is Not Free writing sample',
    summary:
      'A complete 27-page long-form nonfiction manuscript exploring how real freedom—financial, temporal, and mental—is earned, kept, and enjoyed through steady personal responsibility.',
    scenario:
      'Authored by Oluwaseun (Dec 8, 2026) as a complete long-form nonfiction work spanning 11 structured sections—from foundational philosophy and comparative tables to a 12-step practical guide, a first-week checklist, and six illustrative life-stage portraits.',
    approach: [
      'Anchored the entire 27-page arc around one memorable thesis: freedom is not the absence of pressure, but the strength to take charge of what matters.',
      'Balanced reflective prose with scannable reader tools—including a "Wish vs. Clearer Aim" table, a 5-level freedom ladder, a one-page plan, and an actionable checklist.',
      'Closed with six grounded character portraits (student, apprentice, business owner, parents, someone rebuilding, and a worker nearing retirement) to keep abstract principles human and empathetic.',
    ],
    deliverables: [
      'Complete 27-page formatted PDF manuscript',
      '11 cohesive chapters with subheadings & pacing',
      '12-step practical guide & one-page action table',
      '6 relatable life-stage narrative portraits',
      'Plain-spoken, compassionate editorial voice',
    ],
    designFocus:
      'Demonstrates sustained long-form structure, moral restraint, warm clarity, and reader-friendly pacing across a complete downloadable manuscript.',
    isOriginalSample: true,
    pdfAttachment: GHOSTWRITING_PDF_SAMPLE,
    samplePreview: {
      heading: 'Verbatim Excerpts from Freedom Is Not Free',
      type: 'excerpt',
      items: [
        {
          label: 'Introduction · What Freedom Really Means (p. 1)',
          detail:
            '“Freedom is not the absence of responsibilities, duties or pressure. It is the power and ability to take charge of the responsibilities and pressures that come with our day-to-day activities. This simple idea changes how we think about almost everything: work, money, time, relationships and the future.”',
          meta: 'Page 1 of 27',
        },
        {
          label: 'Freedom and Responsibility (p. 3)',
          detail:
            '“Freedom and responsibility are not enemies; they are partners. The more freedom a person has to decide, the more that person has to answer for the decision. A passenger may complain about the route, but the driver must watch the road.”',
          meta: 'Page 3 of 27',
        },
        {
          label: 'Conclusion · Paying the Price in Steps (p. 27)',
          detail:
            '“Freedom is not free. But its price can often be paid in steps: one honest record, one saved portion, one protected hour, one useful skill and one courageous decision at a time.”',
          meta: 'Page 27 of 27',
        },
      ],
    },
  },
  {
    id: 'sample-ghostwriting-hollow-sky',
    title: 'The Hollow Sky — Novel Samples',
    brandConcept: 'Original Fiction Sample · Fantasy Horror Novel',
    category: 'Ghostwriting',
    serviceId: 'ghostwriting',
    year: 'Portfolio Sample',
    scopeLabel: '9-Page PDF · 3 Scenes · Horror, Thriller, Fantasy, Drama & Romance',
    visualType: 'image',
    image: STUDIO_IMAGES.ghostwriting,
    imageAlt:
      'Editorial manuscript book and brass pen representing The Hollow Sky fantasy horror novel portfolio samples',
    summary:
      'Three curated fiction excerpts from a fantasy horror novel following five survivors after pale lights appear over the world’s cities and people begin losing their shadows.',
    scenario:
      'On an ordinary October night, seven pale lights hang silently above the city. Those who lose their shadows keep walking and smiling—emptied of everything they were. Across three full scenes, these samples demonstrate range across atmospheric horror, quiet character drama and romance, and a high-stakes fantasy thriller reveal.',
    approach: [
      'Sample 1 (Prologue — "The Quiet Before", pp. 2–3): Builds dread through sensory stillness, clipped emergency radio dialogue, and an eerie visual turn as shadows detach from their owners.',
      'Sample 2 (Chapter Three — "Seven Chairs", pp. 4–5): Slows the pacing to establish emotional stakes—grief, survivor guilt, and understated romantic tension between Mara and Imani inside a shuttered print shop.',
      'Sample 3 (Chapter Nine — "What the Lanterns Remember", pp. 6–8): Shifts into high-tension thriller territory, uniting folklore research with a mythic bridge standoff and a chilling cliffhanger.',
    ],
    deliverables: [
      '9-page formatted fiction sample packet (PDF)',
      'Novel premise & 5-character ensemble introduction',
      'Sample 1: Prologue — atmospheric horror (pp. 2–3)',
      'Sample 2: Chapter Three — drama & romance (pp. 4–5)',
      'Sample 3: Chapter Nine — thriller & fantasy reveal (pp. 6–8)',
    ],
    designFocus:
      'Demonstrates multi-genre fiction ghostwriting: atmospheric tension, sharp dialogue, emotional restraint, ensemble characterization, and page-turning scene endings.',
    isOriginalSample: true,
    pdfAttachment: HOLLOW_SKY_PDF_SAMPLE,
    samplePreview: {
      heading: 'Verbatim Scene Excerpts from The Hollow Sky',
      type: 'excerpt',
      items: [
        {
          label: 'Sample 1 · Prologue (Horror) — The Quiet Before (p. 2)',
          detail:
            '“The first thing Mara noticed was the silence. She was parked outside a laundromat on Delancey Street, finishing a cold coffee between calls, when the city simply stopped making noise. No sirens. No late buses sighing at the curb.”',
          meta: 'Pages 2–3 of 9',
        },
        {
          label: 'Sample 2 · Chapter Three (Drama & Romance) — Seven Chairs (p. 5)',
          detail:
            '“‘When this is over,’ Imani said softly, ‘if it ever is, I’d like to take you somewhere with no sirens and no lights. Somewhere with good coffee and a window.’ ‘That sounds like a lie people tell each other at the end of the world.’ ‘Maybe,’ Imani said. ‘But I’d rather tell it than not.’”',
          meta: 'Pages 4–5 of 9',
        },
        {
          label: 'Sample 3 · Chapter Nine (Thriller & Fantasy) — What the Lanterns Remember (p. 7)',
          detail:
            '“It rose from the candle in a column of pure white fire, towering over the truck, over the bridge, over the pale and patient lights. It made no heat. It made no smoke. But everywhere it touched, the air filled with voices: laughter, lullabies, wedding toasts, a thousand half-forgotten names spoken softly, lovingly, all at once.”',
          meta: 'Pages 6–8 of 9',
        },
      ],
    },
  },
  {
    id: 'sample-ghostwriting-power-taken',
    title: 'Power Is Taken: Self-Discipline, Learning, and Ambition',
    brandConcept: 'Original Writing Sample · Personal Growth & Leadership Essay',
    category: 'Ghostwriting',
    serviceId: 'ghostwriting',
    year: 'Essay Sample',
    scopeLabel: '5-Page PDF · 5 Principles · Direct Motivational Prose',
    visualType: 'image',
    image: STUDIO_IMAGES.ghostwriting,
    imageAlt:
      'Editorial manuscript and brass pen representing the Power Is Taken personal development essay sample',
    summary:
      'A crisp 5-page nonfiction essay arguing that personal authority is built rather than granted—grounded in self-discipline, humility in learning, upgrading ambition, and regular self-evaluation.',
    scenario:
      'Written as a concise, high-impact personal development essay (ideal for keynote companion booklets, executive newsletters, or short-form digital monographs). Clear, plain-spoken prose designed for busy readers who want conviction without filler.',
    approach: [
      'Opens immediately with an arresting thesis distinguishing discipline from motivation ("Passion is the fuel, but discipline is the engine").',
      'Structures the central argument into five memorable, sequential principles: ownership, humility in learning, active processing, rising ambition, and honest self-evaluation.',
      'Balances firm challenge with grounded compassion—rejecting self-punishment while urging readers to stop waiting for permission.',
    ],
    deliverables: [
      'Complete 5-page formatted PDF essay',
      'Opening thesis on self-discipline & identity',
      '5 structured personal-mastery principles',
      'Direct, keynote-ready closing call to action',
    ],
    designFocus:
      'Demonstrates tight pacing, quotable aphorisms, and authoritative yet accessible thought-leadership voice.',
    isOriginalSample: true,
    pdfAttachment: POWER_IS_TAKEN_PDF_SAMPLE,
    samplePreview: {
      heading: 'Verbatim Excerpts from Power Is Taken',
      type: 'excerpt',
      items: [
        {
          label: 'Self-Discipline: The Power You Build (p. 1)',
          detail:
            '“Self-discipline is not given to you. It is built. It does not arrive with a birthday, a diploma, or a lucky break, and nobody can hand it to you the way they might hand you a gift. It is something you construct yourself, slowly, one decision at a time, until it becomes part of who you are.”',
          meta: 'Page 1 of 5',
        },
        {
          label: 'Power Is Not Given, It Is Taken (p. 2)',
          detail:
            '“Nobody can grant you control over your own life. If someone could give it to you, someone else could just as easily take it away. Real power is the kind you claim for yourself and then protect through your own effort.”',
          meta: 'Page 2 of 5',
        },
        {
          label: 'Conclusion: Be Ready to Take the Power (p. 5)',
          detail:
            '“Power is not given. It is taken. Be ready to take the power, and be ready to be in charge.”',
          meta: 'Page 5 of 5',
        },
      ],
    },
  },
  {
    id: 'sample-ghostwriting-nonprofit-collateral',
    title: 'Nonprofit Marketing Collateral — Nursey Foundation',
    brandConcept: 'Original Copy Portfolio · Brand Messaging & Nonprofit Campaigns',
    category: 'Ghostwriting',
    serviceId: 'ghostwriting',
    year: 'Copy Sample',
    scopeLabel: '6-Page PDF · 5 Copy Sections · Messaging, Print, Events & LinkedIn',
    visualType: 'image',
    image: STUDIO_IMAGES.ghostwriting,
    imageAlt:
      'Editorial manuscript and brass pen representing the Nonprofit Marketing Collateral sample copy portfolio for Nursey Foundation',
    summary:
      'A 6-page sample copy portfolio prepared for Nursey Foundation covering brand messaging, print collateral, event campaign copy, fundraising appeals, and LinkedIn content—complete with ready-to-adapt placeholders.',
    scenario:
      'From the portfolio overview: a close collaboration with Nursey Foundation (www.nurseyfoundation.org) to strengthen brand messaging, visual identity, and printed materials across general marketing, event campaigns, fundraising appeals, and LinkedIn growth (from 140 to over 1,400 followers). The pages include illustrative writing samples with bracketed placeholders ready for customization.',
    approach: [
      'Anchored the organization’s tone around four practical Brand Voice Pillars: Warm (like neighbors, not institutions), Clear (plain language, no jargon), Hopeful (possibility, not pity), and Accountable (showing donors where each gift goes).',
      'Built modular copy blocks across print brochures, giving-tier rack cards ($25 / $50 / $100), event invitations, sponsorship asks, donor appeal letters, A/B-ready email subject lines, and thank-you notes.',
      'Mapped four recurring LinkedIn post formats—milestone updates, impact spotlights, volunteer calls, and thought-leadership lessons—paired with a consistent weekly publishing cadence.',
    ],
    deliverables: [
      '6-page formatted PDF copy portfolio (5 copy sections)',
      'Brand taglines, boilerplate & 4 voice pillars (p. 2)',
      'Brochure spread & giving-tier rack card copy (p. 2)',
      'Event save-the-date, invite, sponsorship & social copy (p. 4)',
      'Donor appeal letter, A/B subject lines & Giving Tuesday post (p. 5)',
      '4 LinkedIn content formats & growth approach (p. 6)',
    ],
    designFocus:
      'Demonstrates warm, jargon-free nonprofit ghostwriting and multi-channel brand copy tailored for donor trust, events, and executive LinkedIn presence.',
    isOriginalSample: true,
    pdfAttachment: NONPROFIT_COLLATERAL_PDF_SAMPLE,
    samplePreview: {
      heading: 'Verbatim Excerpts from Nonprofit Marketing Collateral',
      type: 'excerpt',
      items: [
        {
          label: '01 · Brand Messaging — Voice Pillars (p. 2)',
          detail:
            '“Warm – we speak like neighbors, not institutions. Clear – plain language, no jargon. Hopeful – we lead with possibility, not pity. Accountable – we show donors exactly where their gift goes.”',
          meta: 'Page 2 of 6',
        },
        {
          label: '04 · Fundraising — Appeal Letter Opening (p. 5)',
          detail:
            '“One gift. One life changed. Stories like this happen only because people choose to care. But [number] more people are still waiting for help, and we cannot reach them without you.”',
          meta: 'Page 5 of 6',
        },
        {
          label: '05 · LinkedIn Content — Thought-Leadership Post (p. 6)',
          detail:
            '“Great nonprofit marketing is not about asking for more. It is about showing people what their giving already makes possible. Three lessons from the past year: 1) Lead with a person, not a statistic. 2) Show the outcome of a gift. 3) Say thank you loudly and often.”',
          meta: 'Page 6 of 6',
        },
      ],
    },
  },
  {
    id: 'sample-ghostwriting-what-the-dark-wears',
    title: 'What the Dark Wears — Chapter One',
    brandConcept: 'Original Fiction Sample · Survival, Love & Things That Hide',
    category: 'Ghostwriting',
    serviceId: 'ghostwriting',
    year: 'Sample Chapter',
    scopeLabel: '4-Page PDF · Chapter One · Fantasy, Horror, Thriller, Drama & Romance',
    visualType: 'image',
    image: STUDIO_IMAGES.ghostwriting,
    imageAlt:
      'Editorial manuscript book and brass pen representing the What the Dark Wears sample chapter',
    summary:
      'A complete opening chapter (“The Quiet Hour”) from a genre-blending novel of survival, slow-burn romance, and uncanny cabin horror: “They don’t hide from us. They become what we overlook.”',
    scenario:
      'Prepared as a 4-page sample chapter for ghostwriting review (title page plus three manuscript pages). Five friends at the Halloran lake cabin notice the July crickets go silent—hours before the power fails at 9:42 and the knotty-pine walls begin to breathe.',
    approach: [
      'Opens with tactile, atmospheric restraint—chipped teacup, yellow lamplight, the sudden absence of July crickets—before dropping an uncanny visual glitch along the birch treeline.',
      'Weaves slow-burn romantic tension between Mara Voss and Eli (“Almost had become a language between them”) directly into the escalating threat so the climax lands emotionally as well as viscerally.',
      'Uses sharp, lived-in group banter (Jonah’s Scream 2 joke, Dez lunging for the poker, Priya’s failing phone battery) to heighten the sudden body-horror turn when the pine grain peels away from the wall.',
    ],
    deliverables: [
      '4-page formatted PDF sample chapter (cover + 3 manuscript pages)',
      'Title page with genre positioning & cover epigraph',
      'Complete Chapter One: “The Quiet Hour”',
      'Five-character ensemble voice & dialogue showcase',
      'Cliffhanger chapter ending (“Chapter Two continues…”)',
    ],
    designFocus:
      'Demonstrates pacing from quiet intimacy to claustrophobic suspense, crisp dialogue, vivid sensory imagery, and seamless blending of romance with supernatural horror.',
    isOriginalSample: true,
    pdfAttachment: WHAT_THE_DARK_WEARS_PDF_SAMPLE,
    samplePreview: {
      heading: 'Verbatim Excerpts from What the Dark Wears (Chapter One)',
      type: 'excerpt',
      items: [
        {
          label: 'Opening Line · The Halloran Cabin Porch (p. 2)',
          detail:
            '“The first thing Mara Voss noticed was that the crickets had stopped. She was on the porch of the Halloran cabin with a chipped mug of tea going cold between her palms, watching the lake give back the last of the light, and the silence arrived the way a held breath does: all at once, and with intent.”',
          meta: 'Manuscript p. 1',
        },
        {
          label: 'The Turn · 9:42 PM Blackout (p. 3)',
          detail:
            '“Then the wall moved. It was not a large movement. A slow swell against her spine, so gentle that at first she thought it was her own pulse… But the boards were warm. Warmer than the room. Warm the way a sleeping animal is warm.”',
          meta: 'Manuscript p. 2',
        },
        {
          label: 'Climax · Twin Points of Gold (p. 4)',
          detail:
            '“Two eyes. Wet, black, and enormous, set in the wall a foot above Jonah’s head, reflecting the flame in twin points of gold. They had been watching all night. They blinked. And all around the room, the walls began to open their eyes.”',
          meta: 'Manuscript p. 3',
        },
      ],
    },
  },
  {
    id: 'demo-ghostwriting-monograph',
    title: 'The Quiet Scale — Executive Manuscript',
    brandConcept: 'Concept Demonstration · Leadership Book & Essay Series',
    category: 'Ghostwriting',
    serviceId: 'ghostwriting',
    year: '2026 Concept',
    scopeLabel: 'Voice Capture · Book Outline · Editorial Series',
    visualType: 'image',
    image: STUDIO_IMAGES.ghostwriting,
    imageAlt:
      'Forest green linen hardcover book with minimalist blind-debossed gold frame beside ivory deckle-edge manuscript pages and a brass pen',
    summary:
      'An editorial ghostwriting sample demonstrating how interview transcripts and rough executive notes are shaped into a poised book chapter and matching LinkedIn thought-leadership essays.',
    scenario:
      'Hypothetical brief: A founder preparing to transition into advisory board roles wanted a cohesive book manuscript and weekly executive articles reflecting twenty years of operational experience.',
    approach: [
      'Conducted structured discovery questions to capture authentic cadence, vocabulary, and real opinions—never generic corporate prose.',
      'Organized recurring themes into a 10-chapter book arc supported by bite-sized standalone essays.',
      'Delivered clean annotated drafts with clear editorial rationale during each review round.',
    ],
    deliverables: [
      'Voice & tone calibration guide',
      'Detailed 10-chapter manuscript blueprint',
      'Sample opening chapter & annotated revisions',
      'Companion LinkedIn & newsletter essay excerpts',
    ],
    designFocus:
      'Demonstrates literary polish, restraint, and faithful preservation of an executive’s distinct voice.',
    samplePreview: {
      heading: 'Sample Opening Excerpt (Demonstration Prose)',
      type: 'excerpt',
      items: [
        {
          label: 'Chapter One · On Building Things That Last',
          detail:
            '“Urgency is easy to manufacture; clarity takes discipline. Every ambitious company eventually reaches a Tuesday afternoon where the work that got it off the ground is no longer the work that keeps it steady. The temptation in that moment is to add more noise—another channel, another tool, another layer of dashboards. More often, durable growth begins when leadership subtracts what no longer serves the customer.”',
          meta: 'Sample Voice',
        },
        {
          label: 'Editorial Note · Companion Essay',
          detail:
            'Each chapter unpacks cleanly into 3–4 executive LinkedIn posts and one long-form newsletter dispatch so the manuscript builds audience equity months before publication.',
          meta: 'Distribution',
        },
      ],
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Discovery & Audit',
    cadence: 'Phase 1 · Initial Week',
    description:
      'We begin by listening closely to your commercial goals, reviewing your current website, content, sales pipeline, or workflows, and identifying the highest-leverage priorities.',
    outputs: [
      'Stakeholder discovery conversation',
      'Audit of existing digital touchpoints',
      'Clear problem & priority statement',
    ],
  },
  {
    number: '02.',
    title: 'Strategy & Blueprint',
    cadence: 'Phase 2 · Alignment',
    description:
      'Before writing a line of production code or copy, we share a plain-English roadmap covering scope, structure, timeline, tool stack, and milestones—so there are no surprises.',
    outputs: [
      'Written project scope & milestone schedule',
      'Wireframes, workflow map, or editorial outline',
      'Agreed deliverables & review checkpoints',
    ],
  },
  {
    number: '03.',
    title: 'Design, Build & Automation',
    cadence: 'Phase 3 · Execution',
    description:
      'We execute across design, development, automation, or writing in focused sprints—sharing tangible progress links regularly so feedback stays sharp and constructive.',
    outputs: [
      'Production-grade assets & responsive build',
      'Tested automations & integrated email flows',
      'Structured review & refinement rounds',
    ],
  },
  {
    number: '04.',
    title: 'Launch, Handover & Growth',
    cadence: 'Phase 4 · Continuity',
    description:
      'Every project concludes with thorough QA testing, clean documentation, and walkthrough guidance so your team owns what we built—with optional ongoing support as you expand.',
    outputs: [
      'Pre-launch technical & copy QA checklist',
      'Plain-English documentation & ownership transfer',
      'Optional monthly optimization & content retainer',
    ],
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    number: '01.',
    title: 'Integrated Strategy & Execution',
    description:
      'Your website, email marketing, automation, sales strategy, and content reinforce one another under one roof—eliminating the friction of managing disconnected contractors.',
  },
  {
    number: '02.',
    title: 'Plain-Spoken Communication',
    description:
      'You work directly with the people planning and building your deliverables. Expect structured updates, honest timelines, and straightforward language without agency jargon.',
  },
  {
    number: '03.',
    title: 'Craft Built for Longevity',
    description:
      'We favour clean code, documented automations, and timeless editorial design over short-lived gimmicks—so your digital presence remains credible and maintainable years from now.',
  },
  {
    number: '04.',
    title: 'Transparent Standards',
    description:
      'We never inflate projections or fabricate past results. Every scope outlines realistic expectations, clear revision checkpoints, and full client ownership of accounts and assets.',
  },
];

export const COMPARISON_ROWS = [
  {
    dimension: 'Cross-Discipline Alignment',
    verdant: 'One cohesive studio connecting web, automation, email & content',
    typical: 'Fragmented freelancers working in silos with mismatched tone',
  },
  {
    dimension: 'Communication & Access',
    verdant: 'Direct collaboration with senior strategist & builder',
    typical: 'Layered account managers passing diluted messages along',
  },
  {
    dimension: 'Systems & Documentation',
    verdant: 'Full ownership transfer with clean SOP walkthroughs',
    typical: 'Black-box setups that break the moment a contract ends',
  },
  {
    dimension: 'Design & Editorial Taste',
    verdant: 'Bespoke green-room editorial standards tailored to your brand',
    typical: 'Recycled templates and generic stock copywriting',
  },
] as const;

export const FAQS: FaqItem[] = [
  {
    question: 'Are the portfolio entries client case studies or demonstration concepts?',
    answer:
      'Each portfolio entry is transparently labelled—featuring original uploaded samples (including "Freedom Is Not Free" [27p PDF], "The Hollow Sky" [9p fiction PDF], "Power Is Taken" [5p essay PDF], "Nonprofit Marketing Collateral" [6p copy PDF], and "What the Dark Wears" [4p sample chapter PDF] under Ghostwriting, plus three YouTube scriptwriting & thumbnail visual samples) alongside self-initiated Concept Demonstrations illustrating our web, automation, and email craft. We never fabricate client testimonials or unverified metrics.',
  },
  {
    question: 'Can we hire Verdant Studio for a single service, or only full packages?',
    answer:
      'Both options are available. Many clients begin with a focused engagement—such as a website redesign, a Klaviyo welcome-and-recovery setup, or a single workflow automation—and later expand into ongoing content, YouTube scripting, or sales strategy once we have built trust together.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Timelines depend on scope and feedback cadence. Focused automation setups, email flows, or strategy blueprints typically run 2 to 3 weeks. Custom websites and full redesigns generally span 4 to 6 weeks from kickoff to launch. Exact dates are agreed in writing before work begins.',
  },
  {
    question: 'Will we own our website code, Klaviyo account, and automations?',
    answer:
      'Yes, completely. Everything is built inside accounts you own and control. Upon completion, you receive full administrative access, source files, and plain-English documentation.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Use the project inquiry form below or message us directly on WhatsApp with a short summary of what you are looking to build. We reply within one business day to suggest next steps or schedule an introductory discovery conversation.',
  },
];

export const BUDGET_OPTIONS = [
  'Under $1,500',
  '$1,500 – $3,500',
  '$3,500 – $7,500',
  '$7,500 – $15,000',
  '$15,000+',
  'Not sure yet — let’s discuss',
] as const;

export const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 2–4 weeks',
  'Within 1–2 months',
  'Next quarter / Flexible',
] as const;
