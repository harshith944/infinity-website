import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BRAND,
  BUDGET_OPTIONS,
  SERVICE_FORM_OPTIONS,
  SOCIAL_LINKS,
} from '../data/siteData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  generateEnquiryReference,
  validateEnquiryForm,
  type EnquiryFormErrors,
  type EnquiryFormValues,
} from '../utils/agencyLogic';

interface ContactSectionProps {
  preselectedService: string;
}

const INITIAL_FORM: EnquiryFormValues = {
  name: '',
  email: '',
  phone: '',
  service: SERVICE_FORM_OPTIONS[0],
  budget: BUDGET_OPTIONS[0],
  projectDetails: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [form, setForm] = useState<EnquiryFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<EnquiryFormValues | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        service: preselectedService,
      }));
      setSubmittedRef(null);
    }
  }, [preselectedService]);

  const serviceOptions = useMemo(() => {
    if (preselectedService && !SERVICE_FORM_OPTIONS.includes(preselectedService)) {
      return [preselectedService, ...SERVICE_FORM_OPTIONS];
    }
    return SERVICE_FORM_OPTIONS;
  }, [preselectedService]);

  const activePayload = submittedSnapshot ?? form;

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(BRAND.whatsappNumber, activePayload),
    [activePayload]
  );

  const mailtoUrl = useMemo(
    () => buildMailtoUrl(BRAND.email, activePayload),
    [activePayload]
  );

  const handleFieldChange = (field: keyof EnquiryFormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateEnquiryForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedRef(null);
      return;
    }

    const refId = generateEnquiryReference();
    setErrors({});
    setSubmittedSnapshot({ ...form });
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmittedSnapshot(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const inputBaseClass =
    'w-full rounded-xl bg-[#070D21] border px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/70';

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Contact & Social Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-cyan-300">Start Your Project</p>
              <h2
                className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-white leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s Discuss Your Goals &amp; Build Something Great
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Share your requirements for a free consultation and custom quote, or reach out
                directly on WhatsApp or email.
              </p>
            </div>

            <div className="space-y-3.5 pt-1">
              <div className="glass-panel rounded-2xl p-4 sm:p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/12 border border-blue-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${BRAND.phoneHref}`}
                    className="mt-0.5 block font-mono font-semibold text-lg text-white hover:text-cyan-300 transition-colors tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-4 sm:p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/12 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-0.5 block text-sm sm:text-base font-medium text-white hover:text-cyan-300 transition-colors break-all"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-4 sm:p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-violet-500/12 border border-violet-400/25 flex items-center justify-center text-violet-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Location</p>
                  <p className="mt-0.5 font-display font-semibold text-base text-white">
                    {BRAND.location}
                  </p>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-4 sm:p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/12 border border-amber-400/25 flex items-center justify-center text-amber-300 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Consultation Hours</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">
                    {BRAND.workingHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1 space-y-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-semibold text-white rounded-xl bg-[#0D7A48] hover:bg-[#0F8E54] border border-emerald-400/35 shadow-[0_12px_28px_rgba(16,185,129,0.22)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp ({BRAND.phoneDisplay})</span>
              </a>

              {/* Social Links */}
              <div className="pt-2">
                <p className="text-xs font-medium text-slate-400 mb-2.5">Connect With Us</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 rounded-lg border border-white/12 bg-white/[0.03] hover:border-cyan-400/45 hover:text-cyan-200 transition-colors"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-9">
              {submittedRef && submittedSnapshot ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6 py-3"
                  data-testid="enquiry-confirmation"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-cyan-300 tabular-nums">
                        Reference {submittedRef}
                      </p>
                      <h3 className="mt-1 font-display font-bold text-2xl text-white">
                        Project Inquiry Ready to Send
                      </h3>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        Thank you, <span className="text-white font-semibold">{submittedSnapshot.name}</span>.
                        Your inquiry for <span className="text-cyan-300">{submittedSnapshot.service}</span> ({submittedSnapshot.budget}) has been validated.
                      </p>
                    </div>
                  </div>

                  {/* Honest disclosure: no fake backend claim */}
                  <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 flex items-start gap-3">
                    <Info className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                      Automated server email submission is not yet connected on this site. To
                      deliver your validated inquiry right now, send it directly via WhatsApp or
                      open it in your email app using the prefilled buttons below.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white rounded-xl bg-[#0D7A48] hover:bg-[#0F8E54] border border-emerald-400/35 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white rounded-xl border border-cyan-400/40 bg-cyan-500/12 hover:bg-cyan-500/20 transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-3 text-sm font-medium text-slate-300 rounded-xl border border-slate-700 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                    >
                      Edit or Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enquiry-name" className="block text-sm font-medium text-slate-200 mb-1.5">
                        Name <span className="text-amber-300">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.name ? 'border-rose-400/80' : 'border-slate-700/85 hover:border-slate-600'
                        }`}
                      />
                      {errors.name && (
                        <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-email" className="block text-sm font-medium text-slate-200 mb-1.5">
                        Email <span className="text-amber-300">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-rose-400/80' : 'border-slate-700/85 hover:border-slate-600'
                        }`}
                      />
                      {errors.email && (
                        <p id="enquiry-email-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enquiry-phone" className="block text-sm font-medium text-slate-200 mb-1.5">
                        Phone / WhatsApp <span className="text-amber-300">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="e.g. 9347772851"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-rose-400/80' : 'border-slate-700/85 hover:border-slate-600'
                        }`}
                      />
                      {errors.phone && (
                        <p id="enquiry-phone-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-service" className="block text-sm font-medium text-slate-200 mb-1.5">
                        Service interested in <span className="text-amber-300">*</span>
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={form.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'enquiry-service-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.service ? 'border-rose-400/80' : 'border-slate-700/85 hover:border-slate-600'
                        }`}
                      >
                        {serviceOptions.map((option) => (
                          <option key={option} value={option} className="bg-[#070D21] text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="enquiry-service-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-budget" className="block text-sm font-medium text-slate-200 mb-1.5">
                      Project budget <span className="text-amber-300">*</span>
                    </label>
                    <select
                      id="enquiry-budget"
                      name="budget"
                      value={form.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      aria-invalid={Boolean(errors.budget)}
                      aria-describedby={errors.budget ? 'enquiry-budget-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.budget ? 'border-rose-400/80' : 'border-slate-700/85 hover:border-slate-600'
                      }`}
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#070D21] text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.budget && (
                      <p id="enquiry-budget-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.budget}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-details" className="block text-sm font-medium text-slate-200 mb-1.5">
                      Project details <span className="text-amber-300">*</span>
                    </label>
                    <textarea
                      id="enquiry-details"
                      name="projectDetails"
                      rows={4}
                      value={form.projectDetails}
                      onChange={(e) => handleFieldChange('projectDetails', e.target.value)}
                      placeholder="Tell us about your website, branding, marketing, or AI automation goals..."
                      aria-invalid={Boolean(errors.projectDetails)}
                      aria-describedby={errors.projectDetails ? 'enquiry-details-error' : undefined}
                      className={`${inputBaseClass} resize-y ${
                        errors.projectDetails
                          ? 'border-rose-400/80'
                          : 'border-slate-700/85 hover:border-slate-600'
                      }`}
                    />
                    {errors.projectDetails && (
                      <p id="enquiry-details-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 shadow-[0_12px_28px_rgba(245,158,11,0.28)] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Project Inquiry</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-emerald-200 rounded-xl border border-emerald-400/40 bg-emerald-500/12 hover:bg-emerald-500/20 hover:text-white transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Note: Direct server email delivery is not configured yet — submitting validates
                    your brief and prepares instant WhatsApp and email handoff links.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
