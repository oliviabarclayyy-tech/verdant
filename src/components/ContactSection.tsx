import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SERVICES,
  TIMELINE_OPTIONS,
  type ServiceId,
} from '../data/studioData';
import {
  SITE_CONFIG,
  STUDIO_IMAGES,
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
  sanitizePhoneDigits,
} from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

const SERVICE_THUMBS: Record<ServiceId | 'multiple', { src: string; note: string }> = {
  'sales-strategy': {
    src: STUDIO_IMAGES.salesStrategy,
    note: 'Offer architecture · Lead generation playbooks · CRM pipeline',
  },
  'web-development': {
    src: STUDIO_IMAGES.webDev,
    note: 'Custom responsive build · Structural redesign · On-page SEO',
  },
  'business-automation': {
    src: STUDIO_IMAGES.automationHub,
    note: 'Client onboarding pipelines · Make & Zapier integrations · SOPs',
  },
  'email-marketing': {
    src: STUDIO_IMAGES.emailKlaviyo,
    note: 'Welcome & recovery flows · Segmentation · Campaign copywriting',
  },
  'youtube-strategy': {
    src: STUDIO_IMAGES.youtube,
    note: 'Topic & packaging briefs · Word-for-word scripts · Funnel setup',
  },
  ghostwriting: {
    src: STUDIO_IMAGES.ghostwriting,
    note: 'Executive LinkedIn & essays · Articles · Book outlines & drafts',
  },
  multiple: {
    src: STUDIO_IMAGES.hero,
    note: 'Integrated multi-discipline roadmap combining strategy, build & growth',
  },
};

interface ContactSectionProps {
  selectedService: ServiceId | 'multiple';
  onChangeSelectedService: (value: ServiceId | 'multiple') => void;
  prefilledReference: string | null;
  whatsappNumber: string;
  onUpdateWhatsAppNumber: (digits: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  company: string;
  budget: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  selectedService,
  onChangeSelectedService,
  prefilledReference,
  whatsappNumber,
  onUpdateWhatsAppNumber,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    company: '',
    budget: BUDGET_OPTIONS[5],
    timeline: TIMELINE_OPTIONS[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    email: string;
    company: string;
    serviceLabel: string;
    budget: string;
    timeline: string;
    message: string;
    timestamp: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [editingWhatsApp, setEditingWhatsApp] = useState(false);
  const [whatsappDraft, setWhatsappDraft] = useState(whatsappNumber);
  const [whatsappSavedNotice, setWhatsappSavedNotice] = useState(false);

  useEffect(() => {
    setWhatsappDraft(whatsappNumber);
  }, [whatsappNumber]);

  useEffect(() => {
    if (prefilledReference) {
      setSubmittedRecord(null);
      setForm((prev) => {
        if (prev.message.includes(prefilledReference)) return prev;
        const prefix = `I am interested in a project similar to "${prefilledReference}".\n\n`;
        return {
          ...prev,
          message: prefix + prev.message,
        };
      });
    }
  }, [prefilledReference]);

  const currentServiceLabel =
    selectedService === 'multiple'
      ? 'Multiple Services / Full Growth Retainer'
      : SERVICES.find((s) => s.id === selectedService)?.title ??
        'Sales Strategy & Business Growth';

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (form.message.trim().length < 20) {
      nextErrors.message =
        'Please share at least a brief sentence (20+ characters) about your goals.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Client-side submission confirmation with instant handoff options (WhatsApp & Email)
    window.setTimeout(() => {
      setSubmittedRecord({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        serviceLabel: currentServiceLabel,
        budget: form.budget,
        timeline: form.timeline,
        message: form.message.trim(),
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
      setIsSubmitting(false);
    }, 320);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setForm({
      fullName: '',
      email: '',
      company: '',
      budget: BUDGET_OPTIONS[5],
      timeline: TIMELINE_OPTIONS[1],
      message: '',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSaveWhatsApp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = sanitizePhoneDigits(whatsappDraft);
    if (cleaned.length < 8) return;
    onUpdateWhatsAppNumber(cleaned);
    setEditingWhatsApp(false);
    setWhatsappSavedNotice(true);
    window.setTimeout(() => setWhatsappSavedNotice(false), 2500);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    whatsappNumber,
    `${SITE_CONFIG.defaultWhatsAppGreeting} Service of interest: ${currentServiceLabel}.`
  );

  const submittedWhatsAppUrl = submittedRecord
    ? buildWhatsAppUrl(
        whatsappNumber,
        [
          'Hello Verdant Studio,',
          '',
          `Name: ${submittedRecord.fullName}`,
          submittedRecord.company ? `Company: ${submittedRecord.company}` : null,
          `Email: ${submittedRecord.email}`,
          `Service: ${submittedRecord.serviceLabel}`,
          `Budget: ${submittedRecord.budget}`,
          `Timeline: ${submittedRecord.timeline}`,
          '',
          'Project Brief:',
          submittedRecord.message,
        ]
          .filter(Boolean)
          .join('\n')
      )
    : directWhatsAppUrl;

  const submittedMailtoUrl = submittedRecord
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
        `Project Inquiry: ${submittedRecord.serviceLabel} — ${submittedRecord.fullName}`
      )}&body=${encodeURIComponent(
        [
          `Name: ${submittedRecord.fullName}`,
          submittedRecord.company ? `Company: ${submittedRecord.company}` : null,
          `Email: ${submittedRecord.email}`,
          `Service: ${submittedRecord.serviceLabel}`,
          `Estimated Budget: ${submittedRecord.budget}`,
          `Target Timeline: ${submittedRecord.timeline}`,
          '',
          'Project Brief:',
          submittedRecord.message,
        ]
          .filter(Boolean)
          .join('\n')
      )}`
    : `mailto:${SITE_CONFIG.contactEmail}`;

  return (
    <section
      id="contact"
      className="bg-[#102C23] text-[#F5F0E4] py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Contact & WhatsApp Integration */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#E5D2A0] tracking-[0.02em] mb-3">
                Contact Us
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#FFFFFF] leading-[1.08] tracking-[-0.015em]">
                Ready to turn your next idea into measurable growth?
              </h2>
              <p className="mt-5 text-[15px] leading-[1.72] text-[#F5F0E4]/82 max-w-[44ch]">
                Share a brief outline of your goals, current bottlenecks, and
                timeline. We reply within one business day with honest feedback
                and clear next steps.
              </p>
            </div>

            {/* Direct WhatsApp Card */}
            <div className="rounded-[6px] bg-[#15382D] border border-[#C6A45A]/35 p-6 sm:p-7 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#E5D2A0]">
                    Direct Messaging
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#FFFFFF]">
                    Chat on WhatsApp
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-[4px] flex items-center justify-center bg-[#176B4D] border border-[#C6A45A]/30 text-[#F5F0E4] shrink-0">
                  <MessageCircle className="w-5 h-5" strokeWidth={1.7} />
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#F5F0E4]/80">
                Prefer a faster conversation? Open a pre-addressed WhatsApp chat
                with our studio team directly.
              </p>

              {/* Demonstrative Live Message Preview */}
              <div className="rounded-[4px] bg-[#0B1F19] border border-[#C6A45A]/22 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[10px] text-[#E5D2A0]/75">
                  <span>Pre-filled message preview</span>
                  <span className="tabular-nums">
                    {formatWhatsAppDisplay(whatsappNumber)}
                  </span>
                </div>
                <div className="rounded-[3px] bg-[#176B4D]/45 border border-[#C6A45A]/22 px-3 py-2 text-xs text-[#F5F0E4]/92 leading-relaxed">
                  “{SITE_CONFIG.defaultWhatsAppGreeting} Service of interest:{' '}
                  <span className="text-[#F8D97B] font-medium">
                    {currentServiceLabel}
                  </span>
                  .”
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] text-sm font-semibold bg-gradient-to-b from-[#F8D97B] to-[#DFB247] text-[#05180D] hover:from-[#FCE49A] hover:to-[#EBC25B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setEditingWhatsApp((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D2A0]/85 hover:text-[#FFFFFF] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>
                    {editingWhatsApp ? 'Cancel' : 'Configure number'}
                  </span>
                </button>
              </div>

              {whatsappSavedNotice && (
                <p className="flex items-center gap-1.5 text-xs text-[#E5D2A0]">
                  <Check className="w-3.5 h-3.5" />
                  <span>WhatsApp number updated for this browser.</span>
                </p>
              )}

              {editingWhatsApp && (
                <form
                  onSubmit={handleSaveWhatsApp}
                  className="pt-4 mt-2 border-t border-[#C6A45A]/25 space-y-2.5"
                >
                  <label
                    htmlFor="whatsapp-number-config"
                    className="block text-xs text-[#F5F0E4]/85"
                  >
                    Business WhatsApp number (international digits, e.g.{' '}
                    <span className="tabular-nums">442079460192</span>)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="whatsapp-number-config"
                      type="tel"
                      value={whatsappDraft}
                      onChange={(e) => setWhatsappDraft(e.target.value)}
                      placeholder="14155550198"
                      className="flex-1 min-w-0 px-3 py-2 rounded-[4px] text-sm bg-[#0B1F19] border border-[#C6A45A]/35 text-[#FFFFFF] placeholder:text-[#F5F0E4]/40 tabular-nums"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-[4px] text-xs font-semibold bg-[#E5D2A0] text-[#102C23] hover:bg-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                    >
                      Save
                    </button>
                  </div>
                  <p className="text-[11px] text-[#F5F0E4]/60 leading-relaxed">
                    For production builds, set{' '}
                    <code className="text-[#E5D2A0]">VITE_WHATSAPP_NUMBER</code>{' '}
                    in your environment variables.
                  </p>
                </form>
              )}
            </div>

            {/* Quiet Hairline Studio Details */}
            <div className="divide-y divide-[#C6A45A]/20 border-y border-[#C6A45A]/20 text-sm">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#C6A45A] shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="text-[#FFFFFF] hover:text-[#E5D2A0] transition-colors truncate"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy studio email address"
                  className="inline-flex items-center gap-1.5 text-xs text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center gap-3 text-[#F5F0E4]/82">
                <Clock className="w-4 h-4 text-[#C6A45A] shrink-0" />
                <span>
                  {SITE_CONFIG.studioHours} · {SITE_CONFIG.responseCommitment}
                </span>
              </div>

              <div className="py-4 flex items-center gap-3 text-[#F5F0E4]/82">
                <Globe className="w-4 h-4 text-[#C6A45A] shrink-0" />
                <span>{SITE_CONFIG.locationLabel}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="lg:col-span-7 rounded-[6px] bg-[#F5F0E4] text-[#102C23] border border-[#C6A45A]/45 p-7 sm:p-10">
            {submittedRecord ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-[4px] flex items-center justify-center bg-[#176B4D] text-[#FFFFFF] shrink-0">
                    <CheckCircle2 className="w-6 h-6" strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#176B4D]">
                      Inquiry Prepared · {submittedRecord.timestamp}
                    </p>
                    <h3 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#102C23]">
                      Thank you, {submittedRecord.fullName}.
                    </h3>
                    <p className="mt-2 text-sm leading-[1.68] text-[#102C23]/80">
                      Your project brief is ready. For immediate delivery to our
                      team, forward this summary directly via WhatsApp or your
                      email client below.
                    </p>
                  </div>
                </div>

                {/* Submitted Summary Table */}
                <dl className="divide-y divide-[#102C23]/12 border-y border-[#102C23]/15 text-sm">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#102C23]/65">Service</dt>
                    <dd className="sm:col-span-2 font-medium text-[#102C23]">
                      {submittedRecord.serviceLabel}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#102C23]/65">Email</dt>
                    <dd className="sm:col-span-2 text-[#102C23]">
                      {submittedRecord.email}
                    </dd>
                  </div>
                  {submittedRecord.company && (
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-[#102C23]/65">Company / Brand</dt>
                      <dd className="sm:col-span-2 text-[#102C23]">
                        {submittedRecord.company}
                      </dd>
                    </div>
                  )}
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#102C23]/65">Budget &amp; Timeline</dt>
                    <dd className="sm:col-span-2 text-[#102C23]">
                      {submittedRecord.budget} · {submittedRecord.timeline}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#102C23]/65">Project Brief</dt>
                    <dd className="sm:col-span-2 text-[#102C23]/85 whitespace-pre-line leading-relaxed">
                      {submittedRecord.message}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={submittedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] text-sm font-semibold bg-[#102C23] text-[#E5D2A0] hover:bg-[#176B4D] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Summary on WhatsApp</span>
                  </a>

                  <a
                    href={submittedMailtoUrl}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] text-sm font-medium text-[#102C23] border border-[#102C23]/25 hover:border-[#102C23] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="ml-auto text-xs font-medium text-[#102C23]/70 hover:text-[#102C23] underline underline-offset-4 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-5 border-b border-[#102C23]/15">
                  <h3 className="font-display text-3xl font-medium text-[#102C23]">
                    Start a Project Inquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#102C23]/70">
                    Fields marked with * are required.
                  </p>
                </div>

                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#102C23] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }));
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'contact-name-error' : undefined
                      }
                      className={`w-full px-4 py-3 rounded-[4px] text-sm bg-[#FFFFFF] text-[#102C23] placeholder:text-[#102C23]/40 border transition-colors ${
                        errors.fullName
                          ? 'border-[#8B2635]'
                          : 'border-[#102C23]/18 focus:border-[#102C23]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B2635] font-medium"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#102C23] mb-2"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className={`w-full px-4 py-3 rounded-[4px] text-sm bg-[#FFFFFF] text-[#102C23] placeholder:text-[#102C23]/40 border transition-colors ${
                        errors.email
                          ? 'border-[#8B2635]'
                          : 'border-[#102C23]/18 focus:border-[#102C23]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B2635] font-medium"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Company & Primary Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#102C23] mb-2"
                    >
                      Company or Website (optional)
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder="Company name or URL"
                      className="w-full px-4 py-3 rounded-[4px] text-sm bg-[#FFFFFF] text-[#102C23] placeholder:text-[#102C23]/40 border border-[#102C23]/18 focus:border-[#102C23] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-[#102C23] mb-2"
                    >
                      Service Interested In *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={selectedService}
                      onChange={(e) =>
                        onChangeSelectedService(
                          e.target.value as ServiceId | 'multiple'
                        )
                      }
                      className="w-full px-4 py-3 rounded-[4px] text-sm bg-[#FFFFFF] text-[#102C23] border border-[#102C23]/18 focus:border-[#102C23] transition-colors"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                      <option value="multiple">
                        Multiple Services / Full Growth Retainer
                      </option>
                    </select>
                  </div>
                </div>

                {/* Live Selected Service Visual Preview */}
                <div className="flex items-center gap-3.5 rounded-[4px] bg-[#FFFFFF] border border-[#102C23]/12 p-2.5">
                  <div className="w-16 h-11 shrink-0 rounded-[3px] overflow-hidden bg-[#102C23] border border-[#C6A45A]/25">
                    <ResilientImage
                      src={SERVICE_THUMBS[selectedService].src}
                      alt={`Visual preview for ${currentServiceLabel}`}
                      fallbackTitle="Preview"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#102C23] truncate">
                      {currentServiceLabel}
                    </p>
                    <p className="text-[11px] text-[#102C23]/65 truncate">
                      {SERVICE_THUMBS[selectedService].note}
                    </p>
                  </div>
                </div>

                {/* Row 3: Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold text-[#102C23] mb-2"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={form.budget}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, budget: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-[4px] text-sm bg-[#FFFFFF] text-[#102C23] border border-[#102C23]/18 focus:border-[#102C23] transition-colors"
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-xs font-semibold text-[#102C23] mb-2"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="contact-timeline"
                      name="timeline"
                      value={form.timeline}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          timeline: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 rounded-[4px] text-sm bg-[#FFFFFF] text-[#102C23] border border-[#102C23]/18 focus:border-[#102C23] transition-colors"
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 4: Project Brief */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#102C23] mb-2"
                  >
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Briefly describe your business, what you want to build or improve, and any key deadlines..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`w-full px-4 py-3 rounded-[4px] text-sm bg-[#FFFFFF] text-[#102C23] placeholder:text-[#102C23]/40 border transition-colors resize-y ${
                      errors.message
                        ? 'border-[#8B2635]'
                        : 'border-[#102C23]/18 focus:border-[#102C23]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B2635] font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#102C23]/65 leading-relaxed max-w-[34ch]">
                    No obligation or automated spam. We review every inquiry
                    personally.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[6px] text-sm font-semibold bg-[#102C23] text-[#E5D2A0] hover:bg-[#176B4D] hover:text-[#FFFFFF] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting ? 'Preparing Brief...' : 'Send Project Inquiry'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
